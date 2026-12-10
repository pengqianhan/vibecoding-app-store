---
name: promo-video-studio
description: Build deterministic 3D product promo videos (landscape 16:9 and portrait 9:16), dual covers, and an interactive Three.js studio from an HTML/CSS UI twin, ticking cursor, procedural soundtrack, and headless WebGL export. Use when creating a product launch film, re-staging camera framing (MacBook intro, straight-on GUI, or portrait 9:16), or updating an existing promo-video pipeline.
---

Produce 1080p landscape (`1920x1080`) and portrait (`1080x1920`) product launch videos, matching dual covers, and an interactive Blender-style Three.js studio driven by a single `storyboard.json` contract.

- Read [`CINEMATOGRAPHY.md`](CINEMATOGRAPHY.md) when designing or revising `storyboard.json` cameras, MacBook Pro intro staging, straight-on vs oblique framing, or `themeTimeline` lighting sync.
- Read [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md) when implementing the virtual-clock 2D twin, procedural soundtrack, WebGL bokeh/RGSS shaders, or headless export and QA.

## Steps

1. **Audit the product and lock `storyboard.json`.** Inspect every navigable section, real asset, data manifest, and any visual reference video. Weight shot count and duration proportionally to each section's real content density, align every cut to the master BPM beat grid, and author one `storyboard.json` defining `fps`, `totalFrames`, `themeTimeline`, `shots`, `cursorTicks`, `camera3d`, and `audioCues` (see [`CINEMATOGRAPHY.md`](CINEMATOGRAPHY.md)).
   - *Done when*: `storyboard.json` parses cleanly, shot ranges cover `0..totalFrames-1` contiguously with zero gaps or overlaps, every `cursorTick`, `audioCue`, and UI event falls inside its shot range, and every section opens with a global establishing frame.

2. **Build and capture the deterministic 2D HTML/CSS twin.** Implement the product UI twin driven purely by `window.setTwinFrame(frame)` with locally vendored fonts, offline assets, and quantized mechanical cursor ticks (see [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md)). Audit every rendered theme (light and dark) across all sections for crisp contrast, then capture the supersampled `16:10` PNG sequence and `manifest.json`.
   - *Done when*: all `totalFrames` PNGs exist at target resolution, `manifest.json` matches `storyboard.json`, and 1:1 visual inspection across every section and theme toggle confirms zero broken images, zero missing glyphs, and legible contrast.

3. **Synthesize the frame-locked soundtrack.** Generate a `48 kHz` 16-bit stereo WAV and `cues.json` placing every cursor tick, mechanical switch, directional theme relay, and harmonic movement at `frame / fps` (see [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md)).
   - *Done when*: `ffprobe` confirms `48000 Hz` stereo matching `totalFrames / fps` to the millisecond, true peak sits near `-1.5 dBFS` with zero clipped samples or NaNs, and start/end boundaries sit cleanly at `0`.

4. **Build the Three.js 3D stage and interactive studio.** Project the 2D frame sequence onto a `16.0 x 10.0` screen plane using locally vendored Three.js, procedural 3D MacBook Pro housing for wide-to-fullscreen opening shots, event-driven `themeTimeline` studio lighting, both `16:9` and `?aspect=portrait` (`9:16`) camera modes, and a Blender-style timeline/inspector UI alongside a `?render=1` mode exposing `await window.renderAtFrame(frame)` (see [`CINEMATOGRAPHY.md`](CINEMATOGRAPHY.md) and [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md)).
   - *Done when*: serving the repo over local HTTP loads the interactive studio with zero console errors, zero HTTP 404s, working frame scrubbing, `16:9 | 9:16` viewport toggle, shader sliders, and deterministic `window.renderAtFrame(frame)` output in `?render=1`.

5. **Export landscape and portrait MP4s and run multi-pillar QA.** Step `0..totalFrames-1` in headless Chromium for both `1920x1080` (`?render=1`) and `1080x1920` (`?render=1&aspect=portrait`), pipe each sequence plus `soundtrack.wav` into `ffmpeg`, and run technical, visual, and interactive studio checks (see [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md)).
   - *Done when*: `ffprobe` confirms exact `1920x1080` and `1080x1920` H.264/AAC specs with `0.000 s` A/V drift, `blackdetect` reports `0` black frames in both files, 1:1 inspection of opening, section-entry, and theme-transition frames passes in both aspect ratios, and `git status` confirms tracked repository files outside the promo directory remain untouched.

6. **Generate landscape and portrait covers.** Composite dedicated `1920x1080` (`16:9`) and `1080x1920` (`9:16`) editorial covers in headless Chromium from the rendered 3D hero frame, product wordmark, and vendored fonts (see [`RENDER-PIPELINE.md`](RENDER-PIPELINE.md)).
   - *Done when*: both PNG covers exist at exact `1920x1080` and `1080x1920` dimensions, 1:1 inspection confirms crisp contrast with zero clipping or overlap, and the portrait cover's headline and hero visual sit inside the center `3:4` safe zone (`y: 240..1680`).

## Conventions

- **Single contract for fast iteration**: keep `storyboard.json` as the sole source of truth so camera, lighting, or 3D housing revisions reuse existing 2D twin PNGs and `soundtrack.wav` without re-rendering them.
- **GUI straight-on vs TUI oblique**: shoot rich GUI products straight-on front-facing (`camera.xy == lookAt.xy`, `roll = 0`) so grids, nav bars, and CJK/Latin typography stay square and razor-sharp; reserve oblique shallow-DoF angles for sparse TUIs or isolated hardware macros.
- **Global overview first, push-in second**: orient first-time viewers with an uncropped full-window view of each section (top navigation, heading, description, and multi-column cards visible together) before zooming into interactive details.
- **Proportional pacing**: match shot count and screen time to each section's real content volume, landing every editorial cut on an integer beat boundary.
- **MacBook wide intro -> full-screen handoff**: establish the live homepage inside a straight-on 3D MacBook Pro resting on a studio desk, hold briefly for orientation, then dolly straight forward while retracting the camera notch into the top bezel.
- **Default theme discipline**: drive both 2D CSS and 3D lighting from one `themeTimeline`; demonstrate alternate themes (such as dark mode) via a brief round-trip toggle (`light -> dark -> light`) and return to the product's default theme for the remainder of the film.
