// Keyboard (WASD/arrows, Space = skill) and a floating virtual joystick on the canvas (touch or mouse drag).
// Movement is world-axis: W/up = -Z (away from the camera). `input.x/z` is the analog direction, length 0..1.

const KEYS = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
const RADIUS = 64; // joystick px
const DEAD = 0.12;

export function createInput(canvas, { onSkill, onFirstGesture, isPlaying }) {
  const held = new Set();
  const input = { x: 0, z: 0, active: false, usedTouch: false };
  canvas.style.touchAction = "none";

  // Joystick overlay (pointer-events: none so it never steals input).
  const ring = document.createElement("div");
  const knob = document.createElement("div");
  Object.assign(ring.style, {
    position: "fixed", left: "0", top: "0", width: `${RADIUS * 2}px`, height: `${RADIUS * 2}px`, marginLeft: `${-RADIUS}px`, marginTop: `${-RADIUS}px`,
    borderRadius: "50%", border: "2px solid rgba(255,255,255,0.45)", background: "radial-gradient(circle, rgba(255,255,255,0.08), rgba(255,255,255,0.16))",
    pointerEvents: "none", display: "none", zIndex: "5", boxShadow: "0 0 18px rgba(255,180,120,0.35)",
  });
  Object.assign(knob.style, {
    position: "fixed", left: "0", top: "0", width: "52px", height: "52px", marginLeft: "-26px", marginTop: "-26px", borderRadius: "50%",
    background: "radial-gradient(circle at 35% 35%, #fff, #ffd38a)", opacity: "0.85", pointerEvents: "none", display: "none", zIndex: "6",
  });
  document.body.append(ring, knob);

  let pid = null;
  let ox = 0;
  let oy = 0;
  let jx = 0;
  let jz = 0;
  let gestured = false;
  const gesture = () => {
    if (!gestured) {
      gestured = true;
      onFirstGesture?.();
    }
  };

  addEventListener("keydown", (e) => {
    gesture();
    if (e.code === "Space" || KEYS[e.code]) {
      if (isPlaying()) e.preventDefault();
    }
    if (e.code === "Space" && !e.repeat && isPlaying()) onSkill();
    if (KEYS[e.code]) held.add(e.code);
  }, { capture: true });
  addEventListener("keyup", (e) => held.delete(e.code));
  addEventListener("blur", () => held.clear());

  canvas.addEventListener("pointerdown", (e) => {
    gesture();
    if (pid !== null) return;
    pid = e.pointerId;
    canvas.setPointerCapture?.(e.pointerId);
    ox = e.clientX;
    oy = e.clientY;
    jx = jz = 0;
    input.usedTouch = true;
    ring.style.transform = knob.style.transform = `translate(${ox}px, ${oy}px)`;
    ring.style.display = knob.style.display = isPlaying() ? "block" : "none";
  });
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid) return;
    let dx = e.clientX - ox;
    let dy = e.clientY - oy;
    const d = Math.hypot(dx, dy);
    if (d > RADIUS) {
      // Floating: drag the base along so reversing direction is instant.
      ox += (dx / d) * (d - RADIUS);
      oy += (dy / d) * (d - RADIUS);
      dx = e.clientX - ox;
      dy = e.clientY - oy;
      ring.style.transform = `translate(${ox}px, ${oy}px)`;
    }
    const m = Math.min(1, Math.hypot(dx, dy) / RADIUS);
    const k = m < DEAD ? 0 : (m - DEAD) / (1 - DEAD) / (m || 1);
    jx = (dx / RADIUS) * k;
    jz = (dy / RADIUS) * k;
    knob.style.transform = `translate(${ox + dx}px, ${oy + dy}px)`;
  });
  const end = (e) => {
    if (e.pointerId !== pid) return;
    pid = null;
    jx = jz = 0;
    ring.style.display = knob.style.display = "none";
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  /** Recomputes input.x/z from keys + joystick. Bot/autopilot can overwrite afterwards. */
  input.update = () => {
    let x = jx;
    let z = jz;
    for (const code of held) {
      x += KEYS[code][0];
      z += KEYS[code][1];
    }
    const l = Math.hypot(x, z);
    if (l > 1) {
      x /= l;
      z /= l;
    }
    input.x = x;
    input.z = z;
    input.active = l > 0.01;
    if (!isPlaying() && pid === null) ring.style.display = knob.style.display = "none";
  };
  input.reset = () => {
    held.clear();
    pid = null;
    jx = jz = 0;
    ring.style.display = knob.style.display = "none";
  };
  return input;
}
