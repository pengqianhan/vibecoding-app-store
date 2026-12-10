# Cinematography & 3D Camera Contract

Reference for authoring `storyboard.json` cameras, MacBook Pro intro staging, and `themeTimeline` transitions.

## 16:10 World-Plane Coordinate Mapping

Project the `2400 x 1500` (`16:10`) 2D twin onto a `16.0 x 10.0` Three.js plane centered at `[0, 0, 0]` facing `+Z`. Map normalized twin coordinates `(normX, normY)` (`(0,0)` top-left, `(1,1)` bottom-right) to 3D world space with:

```js
const worldX = (normX - 0.5) * 16.0;
const worldY = (0.5 - normY) * 10.0;
const worldZ = 0.0;
```

Use this same mapping for `camera3d.fromLookAt`, `camera3d.toLookAt`, and 3D focal reticle alignment so 2D cursor positions and 3D camera targets coincide to the pixel.

## Framing Tiers (`FOV 38°`, `16:9` Output)

At vertical `FOV = 38°`, the visible frustum at `z = 0` spans `H = 0.6887 * z` and `W = 1.2243 * z` world units:

| Framing Tier | Camera `z` | Visible Span (`W x H`) | `dofAperture` / `sharpZone` | When to Use |
| :--- | :--- | :--- | :--- | :--- |
| **MacBook Wide Intro** | `25.5 -> 14.35` | `31.2 x 17.6` -> full screen | `0.010 -> 0.002` / `4.0` | Opening shot (`macbookIntro: true`, `holdFrames: 25`) establishing the full 3D MacBook Pro on a desk before dollying into the display. |
| **Full-Screen GUI Overview** | `14.35 .. 14.60` | `17.6 x 9.9` (`100%` height) | `0.001 .. 0.003` / `4.5` | Section-entry establishing shots, full-window modals, and finale lockups where all four edges of the `16:10` UI remain uncropped and tack-sharp. |
| **Medium-Wide Multi-Column** | `11.20 .. 12.60` | `13.7 x 7.7` .. `15.4 x 8.7` | `0.002 .. 0.010` / `2.3 .. 4.5` | Category filter tours and dense tool directories where both the top segmented pill bar and a full 3-column card row stay simultaneously legible. |
| **Interactive Push-In / Macro** | `7.20 .. 9.80` | `8.8 x 5.0` .. `12.0 x 6.7` | `0.003 .. 0.028` / `1.2 .. 4.2` | Focused hardware controls, badge transitions (`/claim -> /fulfill`), or CLI copy actions reached after a wide establishing shot. |

## Portrait `9:16` Horizontal-Fit Framing (`1080 x 1920`)

At `aspect = 9/16 = 0.5625` and vertical `FOV = 38°`, the visible horizontal span at `z = 0` is `visibleWidth = 2 * z * tan(19°) * 0.5625 = 0.3874 * z`. Scale straight-on camera `z` horizontally to keep the `16:10` UI crisp and uncropped:

- **MacBook Wide Intro**: `z ≈ 47.0` frames the entire 3D MacBook Pro edge-to-edge on the studio desk.
- **Full-Width GUI Establishing**: `z ≈ 42.5 .. 43.8` centers 100% of the `16.0 x 10.0` display cleanly across the portrait frame.
- **Interactive Push-Ins**: `z ≈ 24.0 .. 34.0` tracking `lookAt.x` straight-on so mobile viewers read active controls clearly.
- **Mobile Editorial Framing**: use the theme-synced studio canvas above (`y ≈ 110..330 px`: brand mark + active section heading, fading out on the finale) and below (`y ≈ 1580..1760 px`: section progress bar + URL) the 3D screen, keeping clear vertical margin between both overlays and the display edges.

## Straight-On GUI vs Oblique TUI Branch

- **Straight-On GUI (default for web apps & stores)**: enforce `fromPos[0] == fromLookAt[0]`, `fromPos[1] == fromLookAt[1]`, `toPos[0] == toLookAt[0]`, `toPos[1] == toLookAt[1]`, `rollDeg = 0`, and `tilt = { yawDeg: 0, pitchDeg: 0, rollDeg: 0 }`. Disable idle camera wobble so vertical and horizontal UI edges stay strictly parallel to frame borders.
- **Oblique TUI / Hardware Macro (optional branch)**: use `yaw` (`±16°..28°`), `pitch` (`-8°..+18°`), subtle `rollDeg` (`±2°..3°`), and dynamic `fromAperture -> toAperture` (`0.006 -> 0.028`) with focal distance locked to `lookAt` and cursor depth.

## Procedural 3D MacBook Pro Intro Rig

Build the laptop geometry around the `16.0 x 10.0` screen plane so the push-in requires zero scene swap:

- **Display Lid**: machined silver aluminum unibody shell (`16.76 x 10.76`) behind a glossy black Retina bezel (`16.56 x 10.56`) with a top-center camera notch and lens dot. Retract the notch smoothly into the top bezel as `z` approaches `14.35` so full-screen header elements remain unobstructed.
- **Lower Keyboard Deck & Desk**: attach a hinged aluminum base at `y ≈ -5.38` extending forward (`z: 0 -> +9.6`) with a dark hinge clutch, 6-row scissor keyboard + Touch ID ring, speaker grilles, Force Touch trackpad recess, front thumb-scoop, and rubber feet resting on a bright studio desk (`y ≈ -5.95`) with soft grounded contact shadow.
- **Opening Dolly Curve**: hold gently on `fromPos: [0, -0.5, 25.5]`, `fromLookAt: [0, -0.8, 0]` for `holdFrames: 25`, then ease (`easeInOutCubic`) straight forward to `toPos: [0, 0, 14.35]`, `toLookAt: [0, 0, 0]`.

## `themeTimeline` Contract

Declare theme transitions once in `storyboard.json` (`themeTimeline` at root and on any mixed-theme shot) and evaluate them dynamically in both 2D CSS and 3D lighting:

```json
"themeTimeline": [
  { "fromFrame": 0, "toFrame": 271, "theme": "light" },
  { "fromFrame": 272, "toFrame": 331, "theme": "dark" },
  { "fromFrame": 332, "toFrame": 1439, "theme": "light" }
]
```

- Pair each transition frame with a matching `toggle_theme` UI event and a directional `theme_relay` audio cue (`"to-dark"` or `"to-light"`).
- Ease the 3D chassis material and studio cyclorama `darkMix` over `16` frames (`themeTransitionFrames`) at every transition frame, reading from `themeTimeline` and `toggle_theme` events rather than hardcoded frame constants.
