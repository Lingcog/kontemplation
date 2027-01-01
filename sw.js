const CACHE_NAME = "ooow-chants-v45";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data/chants.js",
  "./data/lyrics.js",
  "./data/logia-cards.js",
  "./data/bibliography.js",
  "./data/biblio-cards.js",
  "./data/alchemical-canvas.js",
  "./data/philip-mandala.js",
  "./assets/biblio/monk-of-the-west-non-dualism.jpg",
  "./assets/logo-gold.png",
  "./assets/app-icon-180.png",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",
  "./assets/favicon.ico",
  "./assets/icons/01-meister-eckhart.jpg",
  "./assets/icons/02-kristus-pantokrator.jpg",
  "./assets/icons/03-den-hellige-treenighed.jpg",
  "./assets/icons/04-kosmisk-beroering.jpg",
  "./assets/studies/logion-2-watercolor.jpg",
  "./assets/studies/logion-3-watercolor.jpg",
  "./assets/studies/logion-2-3-original-skitse.jpg",
  "./assets/studies/logion-6-watercolor.jpg",
  "./assets/studies/logion-7-watercolor.jpg",
  "./assets/studies/logion-6-7-original-skitse.jpg",
  "./assets/studies/logion-8-watercolor.jpg",
  "./assets/studies/logion-9-watercolor.jpg",
  "./assets/studies/logion-8-9-original-skitse.jpg",
  "./assets/studies/logion-10-watercolor.jpg",
  "./assets/studies/logion-11-watercolor.jpg",
  "./assets/studies/logion-10-11-original-skitse.jpg",
  "./assets/studies/logion-12-watercolor.jpg",
  "./assets/studies/logion-13-watercolor.jpg",
  "./assets/studies/logion-12-13-original-skitse.jpg",
  "./assets/studies/logion-14-watercolor.jpg",
  "./assets/studies/logion-15-watercolor.jpg",
  "./assets/studies/logion-14-15-original-skitse.jpg",
  "./assets/studies/logion-16-watercolor.jpg",
  "./assets/studies/logion-17-watercolor.jpg",
  "./assets/studies/logion-16-17-original-skitse.jpg",
  "./assets/studies/logion-18-watercolor.jpg",
  "./assets/studies/logion-19-watercolor.jpg",
  "./assets/studies/logion-18-19-original-skitse.jpg",
  "./assets/studies/logion-20-watercolor.jpg",
  "./assets/studies/logion-21-watercolor.jpg",
  "./assets/studies/logion-20-21-original-skitse.jpg",
  "./assets/studies/logion-24-watercolor.jpg",
  "./assets/studies/logion-25-27-watercolor.jpg",
  "./assets/studies/logion-24-27-original-skitse.jpg",
  "./assets/studies/logion-28-watercolor.jpg",
  "./assets/studies/logion-29-watercolor.jpg",
  "./assets/studies/logion-30-watercolor.jpg",
  "./assets/studies/logion-28-30-original-skitse.jpg",
  "./assets/studies/logion-31-32-watercolor.jpg",
  "./assets/studies/logion-33-34-watercolor.jpg",
  "./assets/studies/logion-31-34-original-skitse.jpg",
  "./assets/studies/logion-35-watercolor.jpg",
  "./assets/studies/logion-36-watercolor.jpg",
  "./assets/studies/logion-37-watercolor.jpg",
  "./assets/studies/logion-38-watercolor.jpg",
  "./assets/studies/logion-39-watercolor.jpg",
  "./assets/studies/logion-40-watercolor.jpg",
  "./assets/studies/logion-35-40-original-skitse.jpg",
  "./assets/studies/logion-41-42-watercolor.jpg",
  "./assets/studies/logion-44-watercolor.jpg",
  "./assets/studies/logion-41-44-original-skitse.jpg",
  "./assets/studies/logion-45-watercolor.jpg",
  "./assets/studies/logion-46-diagram.svg",
  "./assets/studies/logion-47-watercolor.jpg",
  "./assets/studies/logion-45-47-original-skitse.jpg",
  "./assets/studies/logion-48-diagram.svg",
  "./assets/studies/logion-49-diagram.svg",
  "./assets/studies/logion-50-diagram.svg",
  "./assets/studies/logion-48-50-original-skitse.jpg",
  "./assets/studies/logion-51-53-diagram.svg",
  "./assets/studies/logion-54-diagram.svg",
  "./assets/studies/logion-55-56-diagram.svg",
  "./assets/studies/logion-51-56-original-skitse.jpg",
  "./assets/studies/logion-57-diagram.svg",
  "./assets/studies/logion-58-diagram.svg",
  "./assets/studies/logion-59-diagram.svg",
  "./assets/studies/logion-60-61-diagram.svg",
  "./assets/studies/logion-57-61-original-skitse.jpg",
  "./manifest.webmanifest",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first: hent altid nyeste version fra serveren først, brug kun cache offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
