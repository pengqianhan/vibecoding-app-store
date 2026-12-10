# Render Pipeline, Audio & QA Contract

Technical contract for deterministic 2D frame capture, procedural audio synthesis, Three.js shaders, MP4 export, and verification.

## 1. Virtual-Clock 2D HTML/CSS Twin

- **Pure frame clock**: expose `window.setTwinFrame(frameIndex)` and compute every DOM state (active page, scroll offset, modal opacity, rotor angle, button press, badge transition, canvas tick) directly from `frameIndex`, `shot.startFrame`, and `shot.uiState.events`. Omit `Date.now()`, `setInterval`, and CSS time-based transitions.
- **Quantized mechanical cursor**: advance the vector cursor strictly on `cursorTicks` frames with a 2–3 frame `easeOutQuart` micro-settle, hold dead-still between ticks, and emit a 6–7 frame concentric ring plus tactile target depression when `click: true`.
- **Offline font & asset hygiene**:
  - Vendor Latin/mono `.woff2` fonts locally and pair them with OS CJK fallbacks (`"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif`) so headless Chromium renders zero tofu boxes or FOUT.
  - Render deterministic monogram/badge avatars for external items instead of fetching remote avatar URLs during capture.
  - Embed deterministic showcase fixtures inside `storyboard.json` whenever a repo JSON file is empty on disk (e.g. live API-hydrated boards).
  - Audit CSS contrast in every active theme (`light` and `dark`) across all sections; keep intentional hardware recesses (OLED bays, terminal wells) crisp while ensuring surface cards, pills, and finale typography maintain high contrast.
- **Capture output**: render `frame_0000.png` .. `frame_NNNN.png` at `2400 x 1500` (`1440 x 900` logical viewport @ `1.6667x` scale) over a local HTTP server rooted at the repository, and emit `manifest.json` (`version`, `fps`, `totalFrames`, `width`, `height`, keyframe list).

## 2. Frame-Locked Procedural Soundtrack

- Synthesize `soundtrack.wav` (`48000 Hz`, 16-bit signed PCM stereo, exact sample count `Math.round(totalFrames / fps * 48000)`) and `cues.json` via pure Python (`numpy`/`scipy`/`wave`).
- **Stereo & foley palette**:
  - Pan escapement `tick` transients (`1–4 ms`) by cursor X: `pan = clamp((x - 0.5) * 1.3, -0.85, 0.85)`.
  - Differentiate directional `theme_relay` cues: `to-dark` pairs a `540 Hz` hardware latch with a `65 Hz` anodized sub-drop; `to-light` uses a bright `720 Hz` ceramic return-latch and airy harmonic lift.
  - Structure the musical bed into distinct harmonic movements aligned with section changes so long films (`30–60 s`) maintain forward momentum, resolving cleanly on the finale chime.
- **Mastering bounds**: target integrated RMS around `-17 dBFS`, true peak `-1.5 dBFS`, `0` clipped samples, `0` NaNs, and exact `[0.0, 0.0]` zero-amplitude start/end fades.

## 3. Three.js 3D Stage & Post-Processing Shaders

- Vendor Three.js ES modules (`three.module.js`, `OrbitControls.js`, `RoundedBoxGeometry.js`) locally inside the studio directory so offline viewing and headless rendering carry zero CDN dependency.
- Render the 3D scene to a `1.5x` supersampled HalfFloat HDR target (`2880 x 1620`) with a hardware `DepthTexture`, then resolve to `1920 x 1080` in a post-processing shader combining:
  - **4-tap Rotated Grid Supersampling (RGSS)** inside the `CoC == 0` focal deadzone for crisp UI typography on wide shots.
  - **48-tap Golden-Angle Vogel spiral disc bokeh** outside the focal deadzone for smooth optical falloff on macro/push-in shots.
  - **Subtle film dithering** (`~1.5/255` per-frame hash) to prevent 8-bit H.264 gradient banding on studio backdrops.
- In `?render=1` mode, hide all Studio UI chrome, mount the `1920 x 1080` canvas full-bleed, and resolve `await window.renderAtFrame(frame)` only after the PNG texture upload and WebGL draw complete.

## 4. Headless Export & Multi-Pillar QA

- **Dual-aspect export pipeline**: support `--aspect landscape|portrait|both`, reusing the same `2400x1500` twin frames and `soundtrack.wav`. Serve the repo over local HTTP, drive headless Chromium (`1920x1080` via `?render=1` and `1080x1920` via `?render=1&aspect=portrait`, `deviceScaleFactor: 1`, WebGL enabled) through `0..totalFrames-1` via `window.renderAtFrame(frame)`, and pipe PNG frames + `soundtrack.wav` into `ffmpeg`:
  ```sh
  ffmpeg -y -f image2pipe -vcodec png -framerate 30 -i - \
    -i promo-video/audio/soundtrack.wav \
    -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p \
    -c:a aac -b:a 192k -movflags +faststart \
    promo-video/out/<name>.mp4
  ```
- **Verification checklist**:
  1. **Container & A/V sync**: `ffprobe` confirms exact `1920x1080` and `1080x1920` dimensions, `h264` `yuv420p`, exact `totalFrames`, `48000 Hz` stereo `aac`, `0.000 s` stream duration drift, healthy loudness (`volumedetect`), and `0` black frames (`blackdetect`) in both MP4s.
  2. **1:1 Visual frame audit**: extract full-resolution PNGs from both encoded MP4s covering the MacBook intro (`early`, `mid-dolly`, `full-screen`), every section-entry wide shot, every theme toggle (`before`, `alternate`, `returned`), key interactive snaps, and the final frame; inspect each with an image reader for parallel straight-on edges, zero horizontal clipping, clean clearance between portrait top/bottom editorial bands and the 3D screen, crisp typography, and zero broken assets.
  3. **Interactive Studio audit**: load the Studio URL in headless Chromium (`1920x1080`) and verify `0` console errors, `0` uncaught exceptions, `0` HTTP 404s, non-black WebGL canvas, working timeline scrubbing/sliders, and deterministic `?render=1` `window.renderAtFrame()`.
  4. **Repo hygiene**: `git status --short` confirms zero unintended edits to tracked product files.

## 5. Landscape & Portrait Cover Generation

Author a dedicated editorial HTML/CSS composition per aspect ratio and render both covers via headless Chromium (`deviceScaleFactor: 1`) using the real rendered 3D hero frame (e.g. MacBook Pro wide shot), product SVG wordmark, and locally vendored + OS CJK fonts:

- **Landscape (`1920 x 1080`, `16:9` — YouTube, Bilibili, X, GitHub README)**: horizontal studio composition pairing the 3D hero frame with wordmark, headline, and concise feature pill.
- **Portrait (`1080 x 1920`, `9:16` — Douyin, WeChat Channels, Reels, Shorts, Xiaohongshu)**: vertical poster stacking wordmark + headline, centered 3D hero visual, and footer pillar/URL badge. Frame all primary copy and the hero visual inside the center `3:4` safe zone (`y: 240..1680`) so both `3:4` feeds and `9:16` players display the complete focal layout cleanly.
- **Cover QA**: confirm exact PNG dimensions (`1920x1080` and `1080x1920`) and inspect both files 1:1 for legible contrast, balanced margins, and zero clipping or overlap.
