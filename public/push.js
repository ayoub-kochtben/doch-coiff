// Aide commune (page client + admin) pour les notifications à l'écran.
const Push = (() => {
  const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const b64 = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
  let reg = null;
  async function registration() {
    if (!('serviceWorker' in navigator)) return null;
    if (!reg) { await navigator.serviceWorker.register('/sw.js'); reg = await navigator.serviceWorker.ready; }
    return reg;
  }
  // ask=true : demande la permission (à appeler directement depuis un clic).
  async function subscribe(ask) {
    if (!supported() || Notification.permission === 'denied') return null;
    if (Notification.permission === 'default') {
      if (!ask) return null;
      if ((await Notification.requestPermission()) !== 'granted') return null;
    }
    const r = await registration();
    let sub = await r.pushManager.getSubscription();
    if (!sub) {
      const { key } = await (await fetch('/api/push-key')).json();
      if (!key) return null;
      sub = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(key) });
    }
    return sub.toJSON();
  }
  // Notification locale (quand la page est ouverte) ; même « tag » que le push pour éviter les doublons.
  async function show(title, body, tag, url) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const r = await registration();
      if (r) await r.showNotification(title, { body, tag, renotify: !!tag, silent: false, vibrate: [200, 100, 200], icon: '/icon-192.png', badge: '/icon-192.png', data: { url: url || location.pathname } });
    } catch (_) {}
  }
  const hasSubscription = async () => { try { const r = await registration(); return !!(r && await r.pushManager.getSubscription()); } catch (_) { return false; } };
  const state = () => !supported() ? (isIOS() && !standalone() ? 'ios-install' : 'unsupported') : Notification.permission;
  if ('serviceWorker' in navigator) registration().catch(() => {});
  return { subscribe, show, state, hasSubscription };
})();
