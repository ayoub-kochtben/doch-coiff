// API de réservation Doch Coiff (Express) : créneaux, comptes clients, demandes, admin, notifications.
// En ligne : fonction Vercel (api/index.js). En local : node server/local.js (port 3000).
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import webpush from 'web-push';
import { Redis } from '@upstash/redis';

const __dirname = path.dirname(fileURLToPath(import.meta.url));


// ───────────── RÈGLES MÉTIER (modifiables ici) ─────────────
const OPEN_HOUR = 9;          // premier créneau : 9h
const CLOSE_HOUR = 22;        // fermeture : 22h (dernier créneau 21h-22h)
const DAYS_AHEAD = 2;         // aujourd'hui + 2 jours max
const CLOSED_WEEKDAYS = [1];  // 0=dimanche, 1=lundi ...
const HISTORY_DAYS = 3;       // les demandes sont supprimées automatiquement après 3 jours
// ───────────────────────────────────────────────────────────

const TZ = process.env.TIMEZONE || 'Africa/Lagos';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme';
const SECRET = process.env.SECRET || crypto.createHash('sha256').update('s:' + ADMIN_PASSWORD).digest('hex');
const DEFAULT_CC = (process.env.DEFAULT_COUNTRY_CODE || '').replace(/\D/g, '');
const PUBLIC_URL = process.env.PUBLIC_URL || '';
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || (/^https:\/\//.test(PUBLIC_URL) ? PUBLIC_URL : 'mailto:rdv@example.com');

// ───────────── Stockage : Upstash Redis (Vercel) ou fichier local ─────────────
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
let redis = null;
if (REDIS_URL && REDIS_TOKEN) {
  redis = new Redis({ url: REDIS_URL, token: REDIS_TOKEN });
}
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'data.json');
const KEY = 'rdv:data';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const parseJson = x => (typeof x === 'string' ? JSON.parse(x) : x);

// Une demande reste visible HISTORY_DAYS jours après sa création, puis disparaît.
const fresh = r => Date.now() - Date.parse(r.createdAt) < HISTORY_DAYS * 86400e3;

// Redis : les demandes + blocages dans KEY (qui expire tout seul si plus rien ne bouge pendant HISTORY_DAYS jours),
// les abonnements push de l'admin dans une clé séparée sans expiration.
const SUBS_KEY = 'rdv:adminsubs';
const ACCOUNTS_KEY = 'rdv:accounts'; // comptes clients (sans expiration)
async function load() {
  let d = null, subs = null, accounts = null;
  if (redis) {
    [d, subs, accounts] = await Promise.all([redis.get(KEY), redis.get(SUBS_KEY), redis.get(ACCOUNTS_KEY)]);
    d = parseJson(d); subs = parseJson(subs); accounts = parseJson(accounts);
  }
  else { try { d = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (_) {} }
  d = d || {};
  const today = nowParts().date;
  const all = d.requests || [], blocks = d.blocks || [];
  const db = {
    requests: all.filter(fresh),
    blocks: blocks.filter(b => b.date >= today),
    adminSubs: subs || d.adminSubs || [],
    accounts: accounts || d.accounts || {}
  };
  // Il y a des données périmées à effacer réellement du stockage ?
  Object.defineProperty(db, 'dirty', { value: db.requests.length !== all.length || db.blocks.length !== blocks.length || (redis && !subs && !!d.adminSubs) });
  return db;
}
async function persist(d) {
  const data = { requests: d.requests, blocks: d.blocks };
  if (redis) {
    await redis.set(KEY, JSON.stringify(data), { ex: HISTORY_DAYS * 86400 });
    await redis.set(SUBS_KEY, JSON.stringify(d.adminSubs || []));
    await redis.set(ACCOUNTS_KEY, JSON.stringify(d.accounts || {}));
  } else fs.writeFileSync(DB_FILE, JSON.stringify({ ...data, adminSubs: d.adminSubs || [], accounts: d.accounts || {} }, null, 2));
}
// Lecture simple ; si des demandes ont plus de HISTORY_DAYS jours, elles sont effacées du stockage tout de suite.
async function read() {
  const db = await load();
  if (db.dirty) { try { await tx(() => {}); } catch (_) {} }
  return db;
}
async function lock() {
  if (!redis) return async () => {};
  const id = crypto.randomUUID();
  for (let i = 0; i < 25; i++) {
    if (await redis.set('rdv:lock', id, { nx: true, ex: 10 })) {
      return async () => { try { if ((await redis.get('rdv:lock')) === id) await redis.del('rdv:lock'); } catch (_) {} };
    }
    await sleep(150);
  }
  throw { status: 503, msg: 'Serveur occupé, réessaie dans un instant.' };
}
// Lecture + modification + sauvegarde, de façon sûre. fn peut lancer {status,msg} pour annuler.
async function tx(fn) {
  const unlock = await lock();
  try { const d = await load(); const out = fn(d); await persist(d); return out; }
  finally { await unlock(); }
}

// ───────────── Dates (dans le fuseau configuré) ─────────────
function nowParts() {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false });
  const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: parseInt(p.hour, 10) % 24 };
}
function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
const weekday = ds => new Date(ds + 'T00:00:00Z').getUTCDay();
const labelFr = ds => new Date(ds + 'T00:00:00Z').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const windowDays = () => { const t = nowParts().date; return Array.from({ length: DAYS_AHEAD + 1 }, (_, i) => addDays(t, i)); };
const hours = () => Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i);
const isPast = (date, hour) => { const n = nowParts(); return date < n.date || (date === n.date && hour <= n.hour); };
const ACTIVE = ['pending', 'accepted'];

// ───────────── Disponibilités ─────────────
function slotState(db, date, hour) {
  if (CLOSED_WEEKDAYS.includes(weekday(date))) return 'closed';
  if (db.blocks.some(b => b.date === date && (b.hour === null || b.hour === hour))) return 'blocked';
  if (isPast(date, hour)) return 'past';
  if (db.requests.some(r => r.date === date && r.hour === hour && ACTIVE.includes(r.status))) return 'taken';
  return 'free';
}
const daysView = db => windowDays().map(date => ({
  date, label: labelFr(date),
  closed: CLOSED_WEEKDAYS.includes(weekday(date)),
  dayBlocked: db.blocks.some(b => b.date === date && b.hour === null),
  slots: hours().map(h => ({ hour: h, state: slotState(db, date, h) }))
}));
// Vue admin : distingue « en attente » / « accepté » et donne le nom du client.
const adminDaysView = db => daysView(db).map(d => ({
  ...d,
  slots: d.slots.map(s => {
    if (s.state !== 'taken') return s;
    const at = st => db.requests.find(r => r.date === d.date && r.hour === s.hour && r.status === st);
    const r = at('accepted') || at('pending');
    return { hour: s.hour, state: r.status, who: r.name };
  })
}));

// ───────────── Notifications ─────────────
let transporter = null;
if (nodemailer && process.env.SMTP_HOST) {
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST, port, secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
}
async function sendMail(to, subject, text) {
  if (!transporter || !to) return false;
  try { await transporter.sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to, subject, text }); return true; }
  catch (e) { console.error('Email error:', e.message); return false; }
}

// Web Push (gratuit). Les clés VAPID sont générées une seule fois et gardées dans Redis (ou vapid.json en local).
let vapidKeys = null;
async function vapid() {
  if (!webpush) return null;
  if (vapidKeys) return vapidKeys;
  let v = process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY
    ? { publicKey: process.env.VAPID_PUBLIC_KEY, privateKey: process.env.VAPID_PRIVATE_KEY } : null;
  if (!v && redis) {
    v = parseJson(await redis.get('rdv:vapid'));
    if (!v) {
      await redis.set('rdv:vapid', JSON.stringify(webpush.generateVAPIDKeys()), { nx: true });
      v = parseJson(await redis.get('rdv:vapid'));
    }
  } else if (!v) {
    const f = path.join(path.dirname(DB_FILE), 'vapid.json');
    try { v = JSON.parse(fs.readFileSync(f, 'utf8')); }
    catch (_) { v = webpush.generateVAPIDKeys(); fs.writeFileSync(f, JSON.stringify(v)); }
  }
  webpush.setVapidDetails(VAPID_SUBJECT, v.publicKey, v.privateKey);
  return (vapidKeys = v);
}
// N'accepte que les abonnements des vrais services de push des navigateurs.
const PUSH_HOST = /^https:\/\/([a-z0-9-]+\.)*(googleapis\.com|mozilla\.com|mozaws\.net|push\.apple\.com|notify\.windows\.com)(:\d+)?\//i;
function cleanSub(s) {
  if (!s || typeof s.endpoint !== 'string' || s.endpoint.length > 1000 || !PUSH_HOST.test(s.endpoint)) return null;
  if (!s.keys || typeof s.keys.p256dh !== 'string' || typeof s.keys.auth !== 'string') return null;
  return { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh.slice(0, 200), auth: s.keys.auth.slice(0, 100) } };
}
async function push(sub, payload) {
  if (!sub || !(await vapid())) return false;
  try { await webpush.sendNotification(sub, JSON.stringify(payload), { TTL: 3 * 86400, urgency: 'high' }); return true; }
  catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) return 'gone';
    console.error('Push error:', e.statusCode || e.message); return false;
  }
}

function waLink(phone, text) {
  let d = String(phone || '').replace(/[^\d+]/g, '');
  if (d.startsWith('+')) d = d.slice(1);
  else if (d.startsWith('00')) d = d.slice(2);
  else if (DEFAULT_CC) d = DEFAULT_CC + d.replace(/^0+/, '');
  d = d.replace(/\D/g, '');
  return d ? `https://wa.me/${d}?text=${encodeURIComponent(text)}` : null;
}
function messageFor(r) {
  const when = `${labelFr(r.date)} à ${r.hour}h`;
  if (r.status === 'accepted') return `Bonjour ${r.name}, votre demande de rendez-vous du ${when} est ACCEPTÉE ✅.${r.adminMsg ? ' Message : ' + r.adminMsg : ''} À très bientôt !`;
  return `Bonjour ${r.name}, votre demande de rendez-vous du ${when} est malheureusement REFUSÉE ❌.${r.reason ? ' Motif : ' + r.reason + '.' : ''}${PUBLIC_URL ? ' Vous pouvez choisir un autre créneau : ' + PUBLIC_URL : ''}`;
}
// Notifie le client (push sur son écran) et prépare le lien WhatsApp pour l'admin.
// Tous les appareils du client : ceux de son compte + celui enregistré avec la demande.
async function clientSubs(r) {
  const db = await load(), a = r.account && db.accounts[r.account];
  const all = [...((a && a.subs) || []), ...(a && a.push ? [a.push] : []), ...(r.push ? [r.push] : [])];
  return all.filter((s, i) => all.findIndex(x => x.endpoint === s.endpoint) === i);
}
async function notifyClient(r) {
  const text = messageFor(r);
  const payload = {
    title: r.status === 'accepted' ? (r.wasRejected ? 'Bonne nouvelle : rendez-vous accepté ✅' : 'Rendez-vous accepté ✅')
      : (r.wasAccepted ? 'Rendez-vous annulé par le responsable ❌' : 'Rendez-vous refusé ❌'),
    body: text, tag: 'rdv-' + r.id, url: '/'
  };
  const subs = await clientSubs(r), gone = [];
  let pushed = false;
  for (const s of subs) { const out = await push(s, payload); if (out === true) pushed = true; else if (out === 'gone') gone.push(s.endpoint); }
  // Appareils désinscrits : on les retire du compte
  if (gone.length && r.account) await tx(db => {
    const a = db.accounts[r.account]; if (!a) return;
    a.subs = (a.subs || []).filter(s => !gone.includes(s.endpoint));
    if (a.push && gone.includes(a.push.endpoint)) a.push = null;
  }).catch(() => {});
  return { id: r.id, name: r.name, status: r.status, reason: r.reason, message: r.adminMsg || '', pushed, whatsapp: waLink(r.phone, text) };
}
// Notifie l'admin (push sur ses appareils + email si SMTP configuré).
async function notifyAdmin(title, body) {
  const db = await load();
  const gone = [];
  for (const s of db.adminSubs) if ((await push(s, { title, body, tag: 'admin-' + Date.now(), url: '/dochadmin' })) === 'gone') gone.push(s.endpoint);
  if (gone.length) await tx(d => { d.adminSubs = d.adminSubs.filter(s => !gone.includes(s.endpoint)); });
  await sendMail(process.env.ADMIN_EMAIL, title, body);
}

// ───────────── Auth admin ─────────────
const sign = () => crypto.createHmac('sha256', SECRET).update('admin').digest('hex');
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(a => a[0]).map(([k, ...v]) => [k, v.join('=')]));
const ownsRequest = (r, token) => !!r && (r.token ? safeEq(r.token, token) : true);
const safeEq = (a, b) => { a = String(a || ''); b = String(b || ''); return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b)); };
const isAdmin = req => safeEq(cookies(req).admin, sign());
const requireAdmin = (req, res, next) => isAdmin(req) ? next() : res.status(401).json({ error: 'Non autorisé' });
const attempts = new Map();

// ───────────── Comptes clients : téléphone (identifiant) + code PIN ─────────────
// Le numéro est normalisé au format international sans « + » (ex. 21622123456) : c'est l'identifiant du compte.
function normPhone(p) {
  let d = String(p || '').replace(/[^\d+]/g, '');
  if (d.startsWith('+')) d = d.slice(1);
  else if (d.startsWith('00')) d = d.slice(2);
  else if (DEFAULT_CC) d = DEFAULT_CC + d.replace(/^0+/, '');
  d = d.replace(/\D/g, '');
  return d.length >= 8 && d.length <= 15 ? d : null;
}
const PIN_RE = /^\d{4,6}$/;
const MAX_ACTIVE_PER_ACCOUNT = 3;       // demandes en cours maximum par client
const PIN_MAX_FAILS = 5, PIN_LOCK_MS = 15 * 60e3;
const hashPin = (pin, salt) => crypto.scryptSync(String(pin), salt, 32).toString('hex');
// Jeton de session : téléphone + signature. Changer le PIN (v) invalide les anciennes sessions.
const acctToken = a => a.phone + '.' + crypto.createHmac('sha256', SECRET).update(`acct:${a.phone}:${a.v || 0}`).digest('hex');
function accountFrom(req, db) {
  const m = /^Bearer\s+(\d{8,15})\.[a-f0-9]{64}$/.exec(req.headers.authorization || '');
  const a = m && db.accounts[m[1]];
  return a && safeEq(acctToken(a), (req.headers.authorization || '').replace(/^Bearer\s+/, '')) ? a : null;
}
const publicAccount = a => ({ phone: '+' + a.phone, name: a.name });
const clientView = r => ({
  id: r.id, date: r.date, label: labelFr(r.date), hour: r.hour, status: r.status, reason: r.reason,
  adminMsg: r.status === 'accepted' ? r.adminMsg || '' : '', clientMsg: r.clientMsg || '',
  createdAt: r.createdAt, cancellable: ACTIVE.includes(r.status) && !isPast(r.date, r.hour)
});
const NEED_LOGIN = { status: 401, msg: 'Session expirée : reconnectez-vous.' };

// ───────────── App ─────────────
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

const clean = s => String(s || '').replace(/[<>]/g, '').trim();
const h = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => {
  if (e && e.status) return res.status(e.status).json({ error: e.msg });
  console.error(e); res.status(500).json({ error: 'Erreur serveur' });
});

app.get('/api/days', h(async (req, res) => { res.set('Cache-Control', 'no-store'); res.json({ days: daysView(await read()), tz: TZ }); }));
app.get('/api/push-key', h(async (req, res) => { const v = await vapid(); res.json({ key: v ? v.publicKey : null }); }));

// Nouvelle demande client
app.post('/api/requests', h(async (req, res) => {
  const note = clean(req.body.note).slice(0, 300);
  const { date, hour } = req.body;
  if (!windowDays().includes(date) || !Number.isInteger(hour) || hour < OPEN_HOUR || hour >= CLOSE_HOUR) throw { status: 400, msg: 'Jour ou heure non autorisé.' };
  const sub = cleanSub(req.body.push);
  const r = await tx(db => {
    const a = accountFrom(req, db);
    if (!a) throw NEED_LOGIN;
    if (db.requests.filter(x => x.account === a.phone && ACTIVE.includes(x.status) && !isPast(x.date, x.hour)).length >= MAX_ACTIVE_PER_ACCOUNT)
      throw { status: 409, msg: `Vous avez déjà ${MAX_ACTIVE_PER_ACCOUNT} demandes en cours.` };
    const name = a.name, phone = '+' + a.phone;
    const st = slotState(db, date, hour);
    if (st !== 'free') throw { status: 409, msg: st === 'closed' ? 'Fermé ce jour-là.' : "Ce créneau n'est plus disponible." };
    const r = { id: crypto.randomBytes(6).toString('hex'), token: crypto.randomBytes(16).toString('hex'), account: a.phone, name, phone, note, date, hour,
      status: 'pending', reason: '', createdAt: new Date().toISOString(), decidedAt: null, push: sub || a.push || null };
    db.requests.push(r);
    return r;
  });
  await notifyAdmin('Nouvelle demande de rendez-vous', `${r.name} (${r.phone}) – ${labelFr(date)} à ${hour}h${note ? '\nNote : ' + note : ''}`);
  res.json({ ok: true, id: r.id, token: r.token });
}));

// Connexion ou création de compte en une seule étape (téléphone + PIN, + nom la première fois)
app.post('/api/account/auth', h(async (req, res) => {
  const phone = normPhone(req.body.phone), pin = String(req.body.pin || ''), name = clean(req.body.name).slice(0, 60);
  if (!phone) throw { status: 400, msg: 'Numéro de téléphone invalide.' };
  if (!PIN_RE.test(pin)) throw { status: 400, msg: 'Le code PIN doit contenir 4 à 6 chiffres.' };
  const out = await tx(db => {
    let a = db.accounts[phone];
    if (!a) {
      if (!name) throw { status: 404, msg: 'Nouveau client : indiquez votre nom pour créer votre compte.' };
      const salt = crypto.randomBytes(16).toString('hex');
      a = db.accounts[phone] = { phone, name, salt, pinHash: hashPin(pin, salt), v: 0, fails: 0, lockUntil: 0, push: null, createdAt: new Date().toISOString() };
      return { a: { ...a }, created: true };
    }
    if ((a.lockUntil || 0) > Date.now()) throw { status: 429, msg: "Trop d'essais. Réessayez dans 15 minutes ou contactez le salon." };
    if (!safeEq(hashPin(pin, a.salt), a.pinHash)) {
      a.fails = (a.fails || 0) + 1;
      if (a.fails >= PIN_MAX_FAILS) { a.fails = 0; a.lockUntil = Date.now() + PIN_LOCK_MS; }
      return { bad: true }; // on enregistre l'échec avant de répondre
    }
    a.fails = 0; a.lockUntil = 0; a.pinRequestedAt = null;
    return { a: { ...a }, created: false };
  });
  if (out.bad) throw { status: 401, msg: 'Code PIN incorrect.' };
  res.json({ token: acctToken(out.a), account: publicAccount(out.a), created: out.created });
}));

// PIN oublié : prévient l'admin, qui envoie un nouveau code par WhatsApp (onglet Clients).
// Réponse identique que le compte existe ou non ; une seule alerte par 10 minutes et par compte.
app.post('/api/account/forgot', h(async (req, res) => {
  const phone = normPhone(req.body.phone);
  if (!phone) throw { status: 400, msg: 'Numéro de téléphone invalide.' };
  const a = await tx(db => {
    const a = db.accounts[phone];
    if (!a || (a.pinRequestedAt && Date.now() - Date.parse(a.pinRequestedAt) < 10 * 60e3)) return null;
    a.pinRequestedAt = new Date().toISOString();
    return { ...a };
  });
  if (a) await notifyAdmin('Code PIN oublié 🔑', `${a.name} (+${a.phone}) demande un nouveau code PIN. Admin → onglet Clients → « Nouveau PIN ».`);
  res.json({ ok: true });
}));

// Le compte connecté et ses demandes
app.get('/api/account/me', h(async (req, res) => {
  const db = await read(), a = accountFrom(req, db);
  if (!a) throw NEED_LOGIN;
  res.set('Cache-Control', 'no-store');
  res.json({ account: publicAccount(a), requests: db.requests.filter(r => r.account === a.phone).map(clientView) });
}));

// Le client active les notifications : pour son compte et ses demandes en cours
app.post('/api/account/push', h(async (req, res) => {
  const sub = cleanSub(req.body.push);
  if (!sub) throw { status: 400, msg: 'Abonnement invalide.' };
  await tx(db => {
    const a = accountFrom(req, db);
    if (!a) throw NEED_LOGIN;
    // Jusqu'à 5 appareils par compte (téléphone, PC…) : tous reçoivent les notifications.
    a.subs = [sub, ...(a.subs || []).filter(s => s.endpoint !== sub.endpoint)].slice(0, 5);
    a.push = sub;
  });
  res.json({ ok: true });
}));

// Le client retire sa demande (en attente ou acceptée)
app.post('/api/requests/:id/cancel', h(async (req, res) => {
  const r = await tx(db => {
    const r = db.requests.find(x => x.id === req.params.id), a = accountFrom(req, db);
    if (!r || !(a ? r.account === a.phone : r.token && ownsRequest(r, req.body.token))) throw { status: 404, msg: 'Demande introuvable.' };
    if (!ACTIVE.includes(r.status)) throw { status: 409, msg: 'Cette demande ne peut plus être retirée.' };
    if (isPast(r.date, r.hour)) throw { status: 409, msg: 'Le rendez-vous est déjà passé.' };
    r.wasAccepted = r.status === 'accepted';
    r.clientMsg = clean(req.body.message).slice(0, 300);
    r.status = 'cancelled'; r.decidedAt = new Date().toISOString();
    return { ...r };
  });
  await notifyAdmin('Demande retirée par le client', `${r.name} (${r.phone}) a retiré sa demande${r.wasAccepted ? ' ACCEPTÉE' : ''} du ${labelFr(r.date)} à ${r.hour}h.${r.clientMsg ? ' Message : ' + r.clientMsg : ''}`);
  res.json({ ok: true, status: 'cancelled', label: labelFr(r.date), hour: r.hour });
}));

// ───────────── Admin ─────────────
app.post('/api/admin/login', h(async (req, res) => {
  const ip = req.ip, a = attempts.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - a.t > 15 * 60e3) { a.n = 0; a.t = Date.now(); }
  if (a.n >= 8) throw { status: 429, msg: "Trop d'essais, réessaie plus tard." };
  if (req.body.password !== ADMIN_PASSWORD) { a.n++; attempts.set(ip, a); throw { status: 401, msg: 'Mot de passe incorrect.' }; }
  res.setHeader('Set-Cookie', `admin=${sign()}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${7 * 86400}${req.secure ? '; Secure' : ''}`);
  res.json({ ok: true });
}));
app.post('/api/admin/logout', (req, res) => { res.setHeader('Set-Cookie', 'admin=; HttpOnly; Path=/; Max-Age=0'); res.json({ ok: true }); });

app.get('/api/admin/state', requireAdmin, h(async (req, res) => {
  const db = await read();
  res.set('Cache-Control', 'no-store');
  res.json({
    days: adminDaysView(db), historyDays: HISTORY_DAYS, clientUrl: PUBLIC_URL,
    accounts: Object.values(db.accounts)
      .sort((a, b) => (!!b.pinRequestedAt - !!a.pinRequestedAt) || b.createdAt.localeCompare(a.createdAt)).map(a => ({
      pinRequested: !!a.pinRequestedAt, pinRequestedAt: a.pinRequestedAt || null,
      phone: '+' + a.phone, id: a.phone, name: a.name, createdAt: a.createdAt, locked: (a.lockUntil || 0) > Date.now(), hasPush: !!(a.push || (a.subs || []).length), devices: (a.subs || []).length || (a.push ? 1 : 0),
      active: db.requests.filter(r => r.account === a.phone && ACTIVE.includes(r.status)).length
    })),
    requests: [...db.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(r => ({
      id: r.id, name: r.name, phone: r.phone, note: r.note, date: r.date, hour: r.hour, status: r.status, reason: r.reason,
      createdAt: r.createdAt, decidedAt: r.decidedAt, label: labelFr(r.date), hasPush: !!r.push, adminMsg: r.adminMsg || '', clientMsg: r.clientMsg || '', past: isPast(r.date, r.hour)
    }))
  });
}));

// Nouveau code PIN (client qui l'a oublié) : l'admin le transmet par WhatsApp.
app.post('/api/admin/accounts/:phone/reset', requireAdmin, h(async (req, res) => {
  const pin = String(crypto.randomInt(0, 10000)).padStart(4, '0');
  const a = await tx(db => {
    const a = db.accounts[req.params.phone];
    if (!a) throw { status: 404, msg: 'Compte introuvable.' };
    a.salt = crypto.randomBytes(16).toString('hex'); a.pinHash = hashPin(pin, a.salt);
    a.v = (a.v || 0) + 1; a.fails = 0; a.lockUntil = 0; a.pinRequestedAt = null; // déconnecte les anciennes sessions
    return { ...a };
  });
  const text = `Bonjour ${a.name}, votre nouveau code PIN pour réserver chez nous : ${pin}${PUBLIC_URL ? ' — ' + PUBLIC_URL : ''}`;
  res.json({ ok: true, name: a.name, pin, whatsapp: waLink('+' + a.phone, text) });
}));
app.post('/api/admin/accounts/:phone/delete', requireAdmin, h(async (req, res) => {
  await tx(db => { if (!db.accounts[req.params.phone]) throw { status: 404, msg: 'Compte introuvable.' }; delete db.accounts[req.params.phone]; });
  res.json({ ok: true });
}));

app.post('/api/admin/push', requireAdmin, h(async (req, res) => {
  const sub = cleanSub(req.body.push);
  if (!sub) throw { status: 400, msg: 'Abonnement invalide.' };
  await tx(db => { db.adminSubs = [sub, ...db.adminSubs.filter(s => s.endpoint !== sub.endpoint)].slice(0, 10); });
  res.json({ ok: true });
}));

app.post('/api/admin/requests/:id/:action', requireAdmin, h(async (req, res) => {
  const { id, action } = req.params;
  if (!['accept', 'reject', 'delete'].includes(action)) throw { status: 404, msg: 'Introuvable' };
  if (action === 'delete') {
    await tx(db => {
      const i = db.requests.findIndex(x => x.id === id);
      if (i < 0) throw { status: 404, msg: 'Introuvable' };
      db.requests.splice(i, 1);
    });
    return res.json({ ok: true });
  }
  const { r, others } = await tx(db => {
    const r = db.requests.find(x => x.id === id);
    if (!r) throw { status: 404, msg: 'Introuvable' };
    if (r.status === 'cancelled') throw { status: 409, msg: 'Le client a retiré cette demande.' };
    if (action === 'accept' && db.requests.some(o => o.id !== r.id && o.date === r.date && o.hour === r.hour && o.status === 'accepted'))
      throw { status: 409, msg: "Ce créneau est déjà accepté pour quelqu'un d'autre." };
    if (action === 'accept' && r.status === 'rejected' && slotState(db, r.date, r.hour) !== 'free')
      throw { status: 409, msg: 'Créneau plus disponible.' };
    const prev = r.status;
    r.status = action === 'accept' ? 'accepted' : 'rejected';
    r.reason = action === 'reject' ? clean(req.body.reason).slice(0, 200) : '';
    r.adminMsg = action === 'accept' ? clean(req.body.message).slice(0, 300) : '';
    r.decidedAt = new Date().toISOString();
    const others = [];
    if (action === 'accept') db.requests.filter(o => o.id !== r.id && o.date === r.date && o.hour === r.hour && o.status === 'pending')
      .forEach(o => { o.status = 'rejected'; o.reason = 'Créneau déjà attribué'; o.decidedAt = r.decidedAt; others.push({ ...o }); });
    return { r: { ...r, wasAccepted: prev === 'accepted', wasRejected: prev === 'rejected' }, others };
  });
  const notifs = [await notifyClient(r)];
  for (const o of others) notifs.push(await notifyClient(o));
  res.json({ ok: true, notifs });
}));

// Bloquer / débloquer un jour (hour = null) ou une heure.
// Bloquer refuse automatiquement les demandes en attente ET acceptées sur ce créneau (clients notifiés).
app.post('/api/admin/block', requireAdmin, h(async (req, res) => {
  const { date, blocked } = req.body;
  const hour = req.body.hour === null || req.body.hour === undefined ? null : Number(req.body.hour);
  if (!windowDays().includes(date)) throw { status: 400, msg: 'Date hors période.' };
  if (hour !== null && (!Number.isInteger(hour) || hour < OPEN_HOUR || hour >= CLOSE_HOUR)) throw { status: 400, msg: 'Heure invalide.' };
  const reason = clean(req.body.reason).slice(0, 200) || 'Créneau indisponible';
  const affected = await tx(db => {
    const idx = db.blocks.findIndex(b => b.date === date && b.hour === hour);
    const out = [];
    if (blocked) {
      const now = new Date().toISOString();
      db.requests.filter(r => r.date === date && (hour === null || r.hour === hour) && ACTIVE.includes(r.status))
        .forEach(r => { const wasAccepted = r.status === 'accepted'; r.status = 'rejected'; r.reason = reason; r.decidedAt = now; out.push({ ...r, wasAccepted }); });
      if (idx < 0) db.blocks.push({ date, hour });
    } else if (idx >= 0) db.blocks.splice(idx, 1);
    return out;
  });
  const notifs = [];
  for (const r of affected) notifs.push(await notifyClient(r));
  res.json({ ok: true, notifs });
}));

export default app;
