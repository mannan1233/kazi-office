// ইন্টারনেট থেকে নতুন ফাইল আনে; না পেলে জমা রাখা ফাইল দেখায়
const CACHE = "kazi-v1";
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if(r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
