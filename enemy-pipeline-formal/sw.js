// Enemy Pipeline FORMAL PWA service worker（正式版専用キャッシュ。デモ版とは分離）
const CACHE = "enemy-pipeline-formal-v33";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./assets/7544.jpg",
  "./assets/title_bg.webp",
  "./js/cards.js",
  "./js/relics.js",
  "./js/enemies.js",
  "./js/rewards.js",
  "./js/events.js",
  "./js/battle.js",
  "./js/map.js",
  "./js/audio.js",
  "./js/anim-pres.js",
  "./js/firebase-config.js",
  "./js/net.js",
  "./js/main.js",
  "./js/ending-data.js",
  "./js/depth-clear.js",
  "./assets/room_server.jpg",
  "./assets/room_corridor.jpg",
  "./assets/room_hangar.jpg",
  "./assets/room_gate.jpg",
  "./assets/cctv_enemy_sentry.png",
  "./assets/cctv_enemy_elite.png",
  "./assets/cctv_enemy_mech.png",
  "./assets/cctv_enemy_ghost.png",
  "./assets/cctv_enemy_gatekeeper.png",
  "./assets/cctv_enemy_archivist.png",
  "./assets/cctv_enemy_echo.png",
  "./assets/cctv_vessel_cover.png",
  "./assets/cctv_vessel_expose.png",
  "./assets/cctv_vessel07_cover.webp",
  "./assets/cctv_vessel09_cover.webp",
  "./assets/cctv_vessel13_cover.webp",
  "./assets/cctv_vessel00_cover.webp",
  "./assets/vessel04_goliath.webp",
  "./assets/vessel09_ghosttape.webp",
  "./assets/vessel13_weaver.webp",
  "./assets/vessel00_reactor.webp",
  "./assets/vessel_hangar_bg.webp",
  "./assets/audio/amb_fan.wav",
  "./assets/audio/bgm_intro.mp3",
  "./assets/audio/bgm_battle.mp3",
  "./assets/audio/bgm_battle_l2.mp3",
  "./assets/audio/bgm_battle_l3.mp3",
  "./assets/audio/bgm_battle_lowhp.mp3",
  "./assets/audio/bgm_boss_final.mp3",
  "./assets/audio/bgm_gameover.mp3",
  "./assets/audio/bgm_ending.mp3",
  "./assets/audio/bgm_safehouse.mp3",
  "./assets/audio/bgm_map.mp3",
  "./assets/audio/bgm_reward.mp3",
  "./assets/audio/bgm_title.mp3",
  "./assets/audio/se_alarm.wav",
  "./assets/audio/se_heartbeat.wav",
  "./assets/audio/se_card_drag.wav",
  "./assets/audio/se_card_hover.wav",
  "./assets/audio/se_crt_on.wav",
  "./assets/audio/se_glitch.wav",
  "./assets/audio/se_heavy_glitch.wav",
  "./assets/audio/se_hit_analog.wav",
  "./assets/audio/se_machine_insert.wav",
  "./assets/audio/se_printer_type.wav",
  "./assets/audio/se_radio_noise.wav",
  "./assets/audio/se_switch.wav",
  "./assets/audio/se_zippo_click.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && !url.pathname.endsWith(".mp4")) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        // Large videos: cache the full file in the background on first play
        if (url.pathname.endsWith(".mp4")) {
          event.waitUntil(
            caches.open(CACHE).then((cache) =>
              cache.match(url.pathname).then((already) => {
                if (!already) return cache.add(url.pathname);
              })
            ).catch(() => {})
          );
        }
        return res;
      }).catch(() => {
        if (req.mode === "navigate") return caches.match("./index.html");
        throw new Error("offline and not cached");
      });
    })
  );
});
