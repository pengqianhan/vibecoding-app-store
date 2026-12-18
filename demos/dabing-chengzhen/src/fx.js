// Juice: pooled particles (additive sparkles + solid confetti), expanding floor rings, fireworks, floating money
// popups through ui.popup (merged per frame), screen shake / FOV kick / hit-stop amounts read by game.js.
import * as THREE from "three";
import { formatMoney } from "./characters.js";

const VERT = `
  attribute float size; attribute float alpha; attribute vec3 color;
  varying vec3 vColor; varying float vAlpha; uniform float uScale;
  void main(){
    vColor = color; vAlpha = alpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / max(0.1, -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const FRAG = (soft) => `
  varying vec3 vColor; varying float vAlpha;
  void main(){
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    ${soft ? "if (r > 0.5) discard; float a = vAlpha * smoothstep(0.5, 0.0, r);" : "if (abs(d.x) > 0.5 - abs(d.y) * 0.4) discard; float a = vAlpha;"}
    gl_FragColor = vec4(vColor, a);
    #include <colorspace_fragment>
  }`;

/** A pool of particles drawn as one Points object. */
function particleSystem(scene, max, soft) {
  const pos = new Float32Array(max * 3);
  const col = new Float32Array(max * 3);
  const size = new Float32Array(max);
  const alpha = new Float32Array(max);
  const vel = new Float32Array(max * 3);
  const life = new Float32Array(max);
  const maxLife = new Float32Array(max);
  const grav = new Float32Array(max);
  const drag = new Float32Array(max);
  const size0 = new Float32Array(max);
  const geo = new THREE.BufferGeometry();
  const mk = (arr, n) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("position", mk(pos, 3));
  geo.setAttribute("color", mk(col, 3));
  geo.setAttribute("size", mk(size, 1));
  geo.setAttribute("alpha", mk(alpha, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
  const uniforms = { uScale: { value: 400 } };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG(soft),
    transparent: true,
    depthWrite: false,
    blending: soft ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  let next = 0;
  let live = 0;
  return {
    uniforms,
    emit(x, y, z, vx, vy, vz, color, s, l, g, dr) {
      const i = next;
      next = (next + 1) % max;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      vel[i * 3] = vx;
      vel[i * 3 + 1] = vy;
      vel[i * 3 + 2] = vz;
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
      size0[i] = s;
      life[i] = maxLife[i] = l;
      grav[i] = g;
      drag[i] = dr;
      live = max;
    },
    update(dt) {
      if (!live) return;
      let any = 0;
      for (let i = 0; i < max; i++) {
        if (life[i] <= 0) {
          alpha[i] = 0;
          continue;
        }
        any++;
        life[i] -= dt;
        const k = Math.max(0, life[i] / maxLife[i]);
        const d = Math.exp(-drag[i] * dt);
        vel[i * 3] *= d;
        vel[i * 3 + 2] *= d;
        vel[i * 3 + 1] = vel[i * 3 + 1] * d - grav[i] * dt;
        pos[i * 3] += vel[i * 3] * dt;
        pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
        pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
        if (pos[i * 3 + 1] < 0.03 && grav[i] > 0) {
          pos[i * 3 + 1] = 0.03;
          vel[i * 3 + 1] *= -0.3;
        }
        alpha[i] = Math.min(1, k * 2.5);
        size[i] = size0[i] * (0.4 + 0.6 * k);
      }
      if (!any) live = 0;
      for (const n of ["position", "color", "size", "alpha"]) geo.attributes[n].needsUpdate = true;
    },
    clear() {
      life.fill(0);
      alpha.fill(0);
      geo.attributes.alpha.needsUpdate = true;
    },
  };
}

const C = (hex) => new THREE.Color(hex);
export const COLORS = {
  gold: [C(0xffd34d), C(0xfff2a0), C(0xffa020)],
  red: [C(0xff3030), C(0x301010), C(0xff8060)],
  green: [C(0x40ff90), C(0xb0ffd0), C(0x20c060)],
  cyan: [C(0x35e0ff), C(0xb0f6ff), C(0x7a80ff)],
  purple: [C(0xb070ff), C(0xff70e0), C(0xffffff)],
  orange: [C(0xff8a20), C(0xffc060), C(0xff5a10)],
  confetti: [C(0xff4f8b), C(0xffd34d), C(0x35e0ff), C(0x7dff9b), C(0xb070ff), C(0xffffff)],
  white: [C(0xffffff)],
};

export function createFX(scene, camera, ui) {
  const glow = particleSystem(scene, 900, true);
  const bits = particleSystem(scene, 500, false);

  // Expanding rings on the floor.
  const ringGeo = new THREE.RingGeometry(0.86, 1, 56);
  ringGeo.rotateX(-Math.PI / 2);
  const rings = [];
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    m.visible = false;
    m.renderOrder = 2;
    scene.add(m);
    rings.push({ m, t: 0, dur: 1, r0: 0, r1: 1, live: false });
  }
  let ringNext = 0;

  const fireworks = []; // pending bursts {t, x, y, z}
  const v = new THREE.Vector3();
  let popSum = 0;
  let popKind = "money";
  const popPos = new THREE.Vector3();

  const fx = {
    shake: 0,
    fovKick: 0,
    hitstop: 0,
    /** Sparkle/explosion burst. */
    burst(x, y, z, n, palette, { speed = 4, up = 3, size = 0.35, life = 0.6, gravity = 6, drag = 2, solid = false } = {}) {
      const sys = solid ? bits : glow;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = speed * (0.35 + Math.random() * 0.65);
        sys.emit(x, y, z, Math.cos(a) * s, up * (0.4 + Math.random() * 0.9), Math.sin(a) * s, palette[i % palette.length], size * (0.6 + Math.random() * 0.8), life * (0.6 + Math.random() * 0.6), gravity, drag);
      }
    },
    /** One trail particle (no allocation). */
    trail(x, y, z, color, size = 0.3, life = 0.4) {
      glow.emit(x + (Math.random() - 0.5) * 0.2, y + (Math.random() - 0.5) * 0.2, z + (Math.random() - 0.5) * 0.2, 0, 0.3, 0, color, size, life, 0, 0);
    },
    confetti(x, y, z, n = 60) {
      fx.burst(x, y, z, n, COLORS.confetti, { speed: 5, up: 7, size: 0.22, life: 1.6, gravity: 9, drag: 1.5, solid: true });
    },
    ring(x, z, color, radius = 3, dur = 0.5, y = 0.06) {
      const r = rings[ringNext];
      ringNext = (ringNext + 1) % rings.length;
      r.m.material.color.set(color);
      r.m.position.set(x, y, z);
      Object.assign(r, { t: 0, dur, r1: radius, live: true });
      r.m.visible = true;
    },
    /** Fireworks over the arena for ~2 s. */
    fireworks(cx, cz, count = 8) {
      for (let i = 0; i < count; i++) fireworks.push({ t: i * 0.22 + Math.random() * 0.1, x: cx + (Math.random() - 0.5) * 16, y: 7 + Math.random() * 4, z: cz - 3 + (Math.random() - 0.5) * 8 });
    },
    addShake(a) {
      fx.shake = Math.min(1.2, fx.shake + a);
    },
    /** World → viewport pixels (writes into out {x, y}); returns false if behind the camera. */
    toScreen(x, y, z, out) {
      v.set(x, y, z).project(camera);
      out.x = (v.x * 0.5 + 0.5) * innerWidth;
      out.y = (-v.y * 0.5 + 0.5) * innerHeight;
      return v.z < 1;
    },
    /** Floating text at a world point. */
    popup(text, x, y, z, kind = "money") {
      if (fx.toScreen(x, y, z, scr)) ui.popup(text, scr.x, scr.y, kind);
    },
    /** Coin-like money popups are merged: one popup per frame with the total. */
    money(amount, x, y, z, kind = "money") {
      if (popSum === 0) popPos.set(x, y, z);
      popSum += amount;
      if (kind !== "money") popKind = kind;
    },
    flush() {
      if (popSum > 0) fx.popup("+" + formatMoney(popSum), popPos.x, popPos.y, popPos.z, popKind);
      popSum = 0;
      popKind = "money";
    },
    resize(heightPx, fov) {
      const s = heightPx / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
      glow.uniforms.uScale.value = bits.uniforms.uScale.value = s;
    },
    update(dt) {
      glow.update(dt);
      bits.update(dt);
      for (const r of rings) {
        if (!r.live) continue;
        r.t += dt;
        const k = Math.min(1, r.t / r.dur);
        const e = 1 - Math.pow(1 - k, 3);
        r.m.scale.setScalar(Math.max(0.01, r.r1 * e));
        r.m.material.opacity = 1 - k;
        if (k >= 1) {
          r.live = false;
          r.m.visible = false;
        }
      }
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const f = fireworks[i];
        f.t -= dt;
        if (f.t > 0) continue;
        const pal = [COLORS.gold, COLORS.cyan, COLORS.purple, COLORS.green, COLORS.confetti][Math.floor(Math.random() * 5)];
        fx.burst(f.x, f.y, f.z, 40, pal, { speed: 7, up: 1, size: 0.5, life: 1.1, gravity: 2.5, drag: 1.2 });
        fireworks.splice(i, 1);
      }
      fx.shake = Math.max(0, fx.shake - dt * 2.5);
      fx.fovKick *= Math.exp(-dt * 5);
    },
    reset() {
      glow.clear();
      bits.clear();
      fireworks.length = 0;
      for (const r of rings) {
        r.live = false;
        r.m.visible = false;
      }
      fx.shake = fx.fovKick = fx.hitstop = 0;
      popSum = 0;
    },
  };
  const scr = { x: 0, y: 0 };
  return fx;
}
