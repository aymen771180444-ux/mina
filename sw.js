// Makes the app open without a connection. tool/build_web.sh fills in the list.
const VERSION = "7ad73004fb3efe8c", FILES = ["assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/brand/icon.png", "assets/assets/brand/tooth.png", "assets/assets/clinical/exam_templates.json", "assets/assets/clinical/report_templates.json", "assets/assets/clinical/terms.json", "assets/assets/clinical/texts.json", "assets/assets/fonts/IBMPlexSansArabic_400Regular.ttf", "assets/assets/fonts/IBMPlexSansArabic_500Medium.ttf", "assets/assets/fonts/IBMPlexSansArabic_600SemiBold.ttf", "assets/assets/fonts/IBMPlexSansArabic_700Bold.ttf", "assets/assets/fonts/Inter_400Regular.ttf", "assets/assets/fonts/Inter_500Medium.ttf", "assets/assets/fonts/Inter_600SemiBold.ttf", "assets/assets/fonts/Inter_700Bold.ttf", "assets/assets/guide.json", "assets/assets/recovery_words.txt", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter.js.map", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "index.html", "main.dart.js", "manifest.json", "sqlite3mc.wasm"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const root = e.request.mode === "navigate";
  // One version at a time: everything comes from the same cache.
  e.respondWith(caches.open(VERSION).then(async (c) => (await c.match(root ? "index.html" : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
