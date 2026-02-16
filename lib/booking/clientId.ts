const KEY = "cc_client_id_v0";

export function getOrCreateClientId() {
  if (typeof window === "undefined") return "server";
  const existing = window.localStorage.getItem(KEY);
  if (existing) return existing;
  const id = Math.random().toString(16).slice(2) + Date.now().toString(16);
  window.localStorage.setItem(KEY, id);
  return id;
}