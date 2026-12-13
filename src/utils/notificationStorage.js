const KEY = "civicpulseNotifications";
const EVENT_NAME = "civicpulse:notifications-updated";

function readAll() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch { return {}; }
}
function writeAll(value) {
  localStorage.setItem(KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}
export function getNotifications(userId) {
  if (!userId) return [];
  const all = readAll();
  return Array.isArray(all[userId]) ? all[userId] : [];
}
export function addNotification(userId, notification) {
  if (!userId) return null;
  const all = readAll();
  const item = {
    id: globalThis.crypto?.randomUUID?.() || `notification-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    read: false,
    ...notification,
  };
  all[userId] = [item, ...(Array.isArray(all[userId]) ? all[userId] : [])].slice(0, 60);
  writeAll(all);
  return item;
}
export function markNotificationRead(userId, notificationId) {
  const all = readAll();
  all[userId] = (all[userId] || []).map(item => item.id === notificationId ? { ...item, read: true } : item);
  writeAll(all);
}
export function markAllNotificationsRead(userId) {
  const all = readAll();
  all[userId] = (all[userId] || []).map(item => ({ ...item, read: true }));
  writeAll(all);
}
export function clearNotifications(userId) {
  const all = readAll();
  all[userId] = [];
  writeAll(all);
}
export function subscribeNotifications(callback) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}
