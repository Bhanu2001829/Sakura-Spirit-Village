# 🌸 Sakura Spirit Village

A cute Japanese-style Three.js exploration game. You play Kiko, a fox
spirit, waking 5 sleeping spirits to make the village's Sakura Tree bloom.

## ▶️ How to run it (Python + browser, no npm needed)

1. Open a terminal in this folder.
2. Start a local server with Python:

   ```bash
   python -m http.server 8000
   ```

   (If `python` isn't found, try `python3 -m http.server 8000`.)

3. Open your browser to:

   ```
   http://localhost:8000
   ```

That's it. Three.js itself loads from a CDN via the `<script type="importmap">`
in `index.html` — your Python server is only serving your own HTML/CSS/JS
files, so you need an internet connection the first time (the CDN files get
cached by the browser after that).

**Why a server at all, and not just double-clicking index.html?**
Browsers block ES module imports (`import ... from`) when a page is opened
directly via `file://` — you'll get a CORS error. Any local server fixes
this; `python -m http.server` is the simplest one that's pre-installed on
most systems.

## 🎮 Controls

- **WASD** or **Arrow keys** — move
- Walk into a glowing spirit to collect it
- Collect all 5 to trigger the tree-blooming moment

## 📁 Project structure

```
sakura-spirit-village/
├── index.html              # entry point, import map, UI overlay markup
├── style.css                # UI, loading screen, bloom message styling
├── README.md
└── src/
    ├── main.js               # scene/camera/renderer setup + game loop
    ├── world/
    │   └── Village.js         # ground, path, torii gate, lanterns, tree
    ├── player/
    │   ├── Fox.js              # fox mesh built from primitives
    │   └── Controls.js         # WASD movement + camera follow
    ├── effects/
    │   ├── SakuraParticles.js  # falling petals (THREE.Points)
    │   └── Fireflies.js        # glowing drifting fireflies
    ├── spirits/
    │   └── Spirits.js          # collectible spirit creatures
    └── systems/
        └── QuestSystem.js      # collection tracking + bloom trigger
```

This mirrors the structure from your original plan, just flattened slightly
since there's no bundler — everything loads as native ES modules straight
in the browser.

## 🧩 What's implemented today (Phase 1–3 lite)

- ✅ Scene, lighting (moonlight + ambient + hemisphere), fog, shadows
- ✅ Village ground, stone path, torii gate, 6 glowing lanterns, sakura tree
- ✅ Fox character (primitive-built, kawaii proportions) with walk animation
- ✅ WASD movement, smooth third-person camera follow
- ✅ Falling sakura petals + fireflies
- ✅ 5 collectible spirits with a quest counter UI
- ✅ "Tree blooms" transformation: petals burst, lanterns flare, message appears

## 🗺️ Roadmap for the rest of the week

**Day 1 (today) — done above:** core scene, movement, camera, village, petals,
fireflies, spirit collection loop.

**Day 2 — Model swap:**
- Replace the primitive fox with a rigged `.glb` (Mixamo has free rigs +
  walk cycles you can retarget; or block one out in Blender)
- Swap spirit spheres for bunny/bird/cat low-poly models
- Load models with `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`

**Day 3 — Polish movement & camera:**
- Add acceleration/deceleration instead of instant velocity
- Add a jump or "spirit sense" ability (E key — nearby objects glow, per
  your original doc) using an outline or emissive pulse shader
- Orbit-style camera you can nudge with mouse drag (OrbitControls, clamped)

**Day 4 — Second area (Forgotten Shrine):**
- New zone behind the torii gate: stone statues, moss, denser fog
- Simple loading trigger when fox crosses a threshold (swap fog density,
  ambient color, spawn new spirits)

**Day 5 — Audio + UI pass:**
- Ambient loop (calm koto/lofi track) + footstep sfx + collection chime
- Better UI: fade-in quest toasts, settings for volume
- Mobile on-screen joystick (simple touch delta → same `Controls` input)

**Day 6 — Bloom effect + visual polish:**
- Add `UnrealBloomPass` via `EffectComposer` for glowing lanterns/tree
- Tune colors/materials, add a day→night cycle or fixed "magic hour" lighting

**Day 7 — Deploy:**
- `python -m http.server` was just for local dev — for hosting, any static
  host works since there's no build step (GitHub Pages, Netlify, Vercel
  static, or even a simple `gh-pages` branch). Just push the folder as-is.

## Notes

- Performance: 400 petals + 25 fireflies run comfortably at 60fps on
  integrated graphics. If you add heavier models later and see frame drops,
  reduce `SakuraParticles(scene, 400)` count first.
- The fox and spirits are intentionally simple primitive shapes right now —
  functional and cute enough to test the full gameplay loop, but Day 2's
  model swap is where the "Ghibli" look really comes in.
