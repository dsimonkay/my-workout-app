const CACHE = "heti-edzes-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./data/exercises.json",
  "./sounds/countdown_5_HU.mp3", "./sounds/countdown_4_HU.mp3", "./sounds/countdown_3_HU.mp3",
  "./sounds/countdown_2_HU.mp3", "./sounds/countdown_1_HU.mp3", "./sounds/countdown_0_HU.mp3",
  "./sounds/countdown_5_EN.mp3", "./sounds/countdown_4_EN.mp3", "./sounds/countdown_3_EN.mp3",
  "./sounds/countdown_2_EN.mp3", "./sounds/countdown_1_EN.mp3", "./sounds/countdown_0_EN.mp3",
  "./sounds/rest_start_HU.mp3", "./sounds/rest_start_EN.mp3",
  "./sounds/workout_done_HU.mp3", "./sounds/workout_done_EN.mp3"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
