
export async function registerServiceWorker() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    throw new Error('Service worker not available. Install via “Add to Home Screen”.');
  }
  const reg = await navigator.serviceWorker.register('/sw.js');
  await navigator.serviceWorker.ready;
  return reg;
}
export function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}
export async function subscribePush(vapidPublicKey: string) {
  const reg = await registerServiceWorker();
  if (typeof window === 'undefined' || !('Notification' in window)) {
    throw new Error('Notifications not supported. On iPhone, open the Home‑Screen app (iOS 16.4+).');
  }
  const perm = await window.Notification.requestPermission();
  if (perm !== 'granted') throw new Error('Notification permission not granted');
  const sub = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
  });
  const res = await fetch('/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sub),
  });
  if (!res.ok) throw new Error('Failed to register subscription');
  return sub;
}
