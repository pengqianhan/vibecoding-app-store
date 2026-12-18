// Props: models/props.glb (made by the artist) with a procedural stand-in for every node, so the game is complete
// and looks good even before (or without) the .glb. `getProp(name)` always returns a fresh Group to place freely.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const nodes = new Map();
const templates = new Map();
const listeners = new Set();
export const propsInfo = { loaded: false, failed: false, names: [] };

/** Props whose glb origin may not be at their base: their clones are moved so they stand on y = 0. */
const GROUNDED = new Set(["Doll", "Bug", "Hoop", "Cat", "Barrier", "Laptop", "SkyTower", "Planter"]);
/** Props centred on their origin (the glb origin is replaced by the bounding-box centre). */
const CENTRED = new Set(["Coin", "Pie", "Basketball", "TarotCard"]);

/** Starts loading models/props.glb; listeners from onPropsLoaded run when it arrives. */
export function loadProps(url = "models/props.glb") {
  new GLTFLoader().load(
    url,
    (gltf) => {
      for (const child of gltf.scene.children) nodes.set(child.name, child);
      propsInfo.loaded = true;
      propsInfo.names = [...nodes.keys()];
      templates.clear();
      for (const fn of listeners) fn();
    },
    undefined,
    () => (propsInfo.failed = true),
  );
}

/** Calls fn whenever props.glb arrives (so pooled visuals can be rebuilt). Returns an unsubscribe function. */
export function onPropsLoaded(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** A new copy of the prop: the glb node if present, else the procedural stand-in. Geometry/materials are shared. */
export function getProp(name) {
  let t = templates.get(name);
  if (!t) {
    t = new THREE.Group();
    t.name = name;
    const src = nodes.get(name);
    let inner;
    if (src) {
      inner = src.clone(true);
      inner.position.set(0, 0, 0);
      inner.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(inner);
      if (GROUNDED.has(name)) inner.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
      else if (CENTRED.has(name)) inner.position.set(-(box.min.x + box.max.x) / 2, -(box.min.y + box.max.y) / 2, -(box.min.z + box.max.z) / 2);
      t.userData.glb = true;
    } else {
      inner = (FALLBACK[name] ?? FALLBACK.default)();
    }
    inner.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    t.add(inner);
    templates.set(name, t);
  }
  return t.clone(true);
}

/** Gives the meshes of obj that use the material named `name` their own copy and returns it (or null). */
export function ownMaterial(obj, name) {
  let copy = null;
  obj.traverse((o) => {
    if (!o.isMesh) return;
    const swap = (m) => {
      if (m.name !== name) return m;
      copy ??= m.clone();
      return copy;
    };
    o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
  });
  return copy;
}

/** A sRGB CanvasTexture drawn by draw(ctx, w, h). */
export function canvasTexture(w, h, draw, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** A soft round white glow (for sprites and points). Shared. */
let glow = null;
export function glowTexture() {
  return (glow ??= canvasTexture(64, 64, (c) => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  }));
}

// ---------- procedural stand-ins ----------
const std = (name, color, extra = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...extra }), { name });
function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
}
function group(name, ...kids) {
  const g = new THREE.Group();
  g.name = name;
  if (kids.length) g.add(...kids);
  return g;
}
const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
const sphere = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
const cyl = (rt, rb, h, s = 16) => new THREE.CylinderGeometry(rt, rb, h, s);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
function scaled(m, x, y, z) {
  m.scale.set(x, y, z);
  return m;
}
function rot(m, x, y, z) {
  m.rotation.set(x, y, z);
  return m;
}

const FALLBACK = {
  default: () => mesh(box(0.5, 0.5, 0.5), std("Default", 0xff00ff)),

  Coin() {
    const tex = canvasTexture(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 8, 64, 64, 64);
      g.addColorStop(0, "#fff2a8");
      g.addColorStop(1, "#f2a71b");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
      c.strokeStyle = "#c97a0a";
      c.lineWidth = 7;
      c.beginPath();
      c.arc(64, 64, 52, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = "#b5650a";
      c.font = "bold 78px system-ui, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("$", 64, 68);
    });
    const face = std("Coin", 0xffffff, { map: tex, metalness: 0.3, roughness: 0.3, emissive: 0x7a4a00, emissiveIntensity: 0.55 });
    const edge = std("CoinEdge", 0xf5b73a, { metalness: 0.3, roughness: 0.3, emissive: 0x7a4a00, emissiveIntensity: 0.55 });
    return rot(mesh(cyl(0.35, 0.35, 0.09, 28), [edge, face, face]), Math.PI / 2, 0, 0);
  },

  Doll() {
    const paint = std("DollPaint", 0xe23b3b, { roughness: 0.32, side: THREE.DoubleSide });
    const trim = std("DollTrim", 0xffcf4a, { roughness: 0.35, metalness: 0.2 });
    const faceTex = canvasTexture(128, 128, (c) => {
      c.fillStyle = "#ffe8d2";
      c.fillRect(0, 0, 128, 128);
      c.fillStyle = "#4a2a1a";
      c.beginPath();
      c.ellipse(64, 18, 70, 40, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#1e1414";
      for (const x of [44, 84]) {
        c.beginPath();
        c.arc(x, 72, 7, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = "rgba(255,90,110,0.6)";
      for (const x of [32, 96]) {
        c.beginPath();
        c.arc(x, 92, 11, 0, Math.PI * 2);
        c.fill();
      }
      c.strokeStyle = "#d02a3a";
      c.lineWidth = 5;
      c.beginPath();
      c.arc(64, 94, 10, 0.2, Math.PI - 0.2);
      c.stroke();
    });
    const face = std("DollFace", 0xffffff, { map: faceTex, roughness: 0.6 });
    const bottom = group(
      "DollBottom",
      mesh(lathe([[0, 0], [0.28, 0], [0.35, 0.06], [0.38, 0.22], [0.37, 0.38], [0.32, 0.5], [0.3, 0.53], [0, 0.53]]), paint),
      rot(mesh(new THREE.TorusGeometry(0.305, 0.028, 8, 32), trim, 0, 0.52, 0), Math.PI / 2, 0, 0),
      scaled(mesh(sphere(0.15), trim, 0, 0.27, 0.33), 1, 1.1, 0.35),
    );
    const top = group(
      "DollTop",
      mesh(lathe([[0.3, 0.53], [0.31, 0.6], [0.27, 0.68], [0.28, 0.78], [0.24, 0.9], [0.14, 0.98], [0, 1.0]]), paint),
      scaled(mesh(sphere(0.17), face, 0, 0.78, 0.22), 1, 1, 0.42),
    );
    return group("DollModel", bottom, top);
  },

  Bug() {
    const shell = std("BugShell", 0xe0262b, { roughness: 0.28, metalness: 0.1, emissive: 0x3a0000 });
    const dark = std("BugDark", 0x1b1418, { roughness: 0.6 });
    const eye = std("BugEye", 0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.5 });
    const g = group("BugModel", scaled(mesh(sphere(0.5, 20, 14), shell, 0, 0.3, -0.05), 0.62, 0.48, 0.75));
    g.add(mesh(box(0.025, 0.04, 0.68), dark, 0, 0.535, -0.06));
    for (const [x, z] of [[0.13, 0.08], [-0.13, 0.08], [0.16, -0.2], [-0.16, -0.2]]) g.add(scaled(mesh(sphere(0.06, 10, 8), dark, x, 0.5, z), 1, 0.4, 1));
    g.add(mesh(sphere(0.17, 14, 10), dark, 0, 0.26, 0.33));
    for (const s of [-1, 1]) {
      g.add(mesh(sphere(0.06, 10, 8), eye, s * 0.08, 0.32, 0.45));
      g.add(mesh(sphere(0.028, 8, 6), dark, s * 0.08, 0.33, 0.5));
      g.add(rot(mesh(cyl(0.012, 0.012, 0.28, 5), dark, s * 0.07, 0.48, 0.48), 0.9, 0, s * -0.4));
      for (const z of [-0.2, 0.0, 0.18]) g.add(rot(mesh(box(0.32, 0.035, 0.035), dark, s * 0.33, 0.12, z), 0, 0, s * -0.55));
    }
    return g;
  },

  Pie() {
    const tex = canvasTexture(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 20, 128, 128, 128);
      g.addColorStop(0, "#ffd77a");
      g.addColorStop(0.75, "#e9a442");
      g.addColorStop(1, "#a8601f");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = "rgba(140,70,20,0.35)";
      for (let i = 0; i < 26; i++) {
        const a = Math.random() * 6.28;
        const r = Math.random() * 95;
        c.beginPath();
        c.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 10, 6, a, 0, 6.28);
        c.fill();
      }
      c.fillStyle = "#fff6dc";
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * 6.28;
        const r = Math.random() * 105;
        c.beginPath();
        c.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 3, 1.6, a, 0, 6.28);
        c.fill();
      }
      c.fillStyle = "rgba(120,50,10,0.75)";
      c.font = "bold 54px system-ui, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("500万", 128, 132);
    });
    const top = std("Pie", 0xffffff, { map: tex, emissive: 0xffa040, emissiveIntensity: 0.35, roughness: 0.75 });
    const edge = std("PieEdge", 0xb8732c, { emissive: 0x5a2a00, emissiveIntensity: 0.4, roughness: 0.8 });
    return mesh(cyl(1, 0.96, 0.16, 48), [edge, top, edge]);
  },

  Basketball() {
    const tex = canvasTexture(256, 128, (c) => {
      c.fillStyle = "#e8701f";
      c.fillRect(0, 0, 256, 128);
      c.strokeStyle = "#2a1408";
      c.lineWidth = 4;
      for (const x of [0, 64, 128, 192, 256]) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, 128);
        c.stroke();
      }
      c.beginPath();
      c.moveTo(0, 64);
      c.lineTo(256, 64);
      c.stroke();
    });
    return mesh(sphere(0.22, 20, 14), std("Basketball", 0xffffff, { map: tex, roughness: 0.7 }));
  },

  Hoop() {
    const metal = std("HoopMetal", 0x343846, { metalness: 0.5, roughness: 0.45 });
    const tex = canvasTexture(256, 160, (c) => {
      c.fillStyle = "#f4f6fb";
      c.fillRect(0, 0, 256, 160);
      c.strokeStyle = "#ff5a1f";
      c.lineWidth = 10;
      c.strokeRect(8, 8, 240, 144);
      c.strokeRect(88, 70, 80, 60);
    });
    const board = std("Backboard", 0xffffff, { map: tex, roughness: 0.4 });
    const rim = std("Rim", 0xff5a1f, { roughness: 0.4, emissive: 0x401000 });
    const net = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.8 });
    net.name = "Net";
    return group(
      "HoopModel",
      mesh(box(0.7, 0.18, 0.7), metal, 0, 0.09, -0.75),
      mesh(cyl(0.08, 0.1, 2.95, 12), metal, 0, 1.55, -0.75),
      mesh(box(0.1, 0.1, 0.7), metal, 0, 2.85, -0.42),
      mesh(box(1.6, 0.9, 0.05), board, 0, 2.85, -0.08),
      rot(mesh(new THREE.TorusGeometry(0.23, 0.02, 8, 24), rim, 0, 2.6, 0.2), Math.PI / 2, 0, 0),
      mesh(lathe([[0.23, 0], [0.18, -0.2], [0.14, -0.42]], 12), net, 0, 2.6, 0.2),
    );
  },

  Cat() {
    const fur = std("CatFur", 0xf29a3a, { roughness: 0.8 });
    const white = std("CatWhite", 0xfff4e6, { roughness: 0.8 });
    const dark = std("CatDark", 0x1a1414);
    const g = group("CatModel", scaled(mesh(sphere(0.5), fur, 0, 0.26, -0.02), 0.34, 0.3, 0.55));
    g.add(mesh(sphere(0.17), fur, 0, 0.44, 0.24));
    g.add(scaled(mesh(sphere(0.08), white, 0, 0.4, 0.37), 1, 0.7, 0.8));
    for (const s of [-1, 1]) {
      g.add(rot(mesh(new THREE.ConeGeometry(0.06, 0.13, 6), fur, s * 0.09, 0.6, 0.22), 0, 0, s * -0.25));
      g.add(mesh(sphere(0.025, 8, 6), dark, s * 0.065, 0.48, 0.39));
      for (const z of [-0.17, 0.15]) g.add(mesh(cyl(0.045, 0.045, 0.16, 8), z > 0 ? white : fur, s * 0.1, 0.08, z));
    }
    const tail = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.3, -0.27), new THREE.Vector3(0, 0.42, -0.42), new THREE.Vector3(0.05, 0.58, -0.4)]);
    g.add(mesh(new THREE.TubeGeometry(tail, 10, 0.035, 6), fur));
    return g;
  },

  Barrier() {
    const tex = canvasTexture(256, 64, (c) => {
      c.fillStyle = "#ffffff";
      c.fillRect(0, 0, 256, 64);
      c.fillStyle = "#ff6a00";
      for (let x = -64; x < 256; x += 64) {
        c.beginPath();
        c.moveTo(x, 64);
        c.lineTo(x + 32, 64);
        c.lineTo(x + 64, 0);
        c.lineTo(x + 32, 0);
        c.fill();
      }
    });
    const stripe = std("BarrierStripe", 0xffffff, { map: tex, roughness: 0.5 });
    const leg = std("BarrierLeg", 0x2a2d36, { roughness: 0.6 });
    const lamp = std("BarrierLamp", 0xffb000, { emissive: 0xffa000, emissiveIntensity: 2 });
    const g = group("BarrierModel", mesh(box(1.2, 0.22, 0.05), stripe, 0, 0.85, 0), mesh(box(1.2, 0.18, 0.05), stripe, 0, 0.5, 0));
    for (const s of [-1, 1]) {
      g.add(rot(mesh(box(0.05, 1.0, 0.05), leg, s * 0.5, 0.48, 0.12), -0.22, 0, 0));
      g.add(rot(mesh(box(0.05, 1.0, 0.05), leg, s * 0.5, 0.48, -0.12), 0.22, 0, 0));
    }
    g.add(mesh(sphere(0.07, 10, 8), lamp, 0.5, 1.02, 0));
    return g;
  },

  TarotCard() {
    const face = canvasTexture(140, 220, (c) => {
      c.fillStyle = "#2a1650";
      c.fillRect(0, 0, 140, 220);
      c.strokeStyle = "#f7d774";
      c.lineWidth = 6;
      c.strokeRect(8, 8, 124, 204);
      c.fillStyle = "#f7d774";
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 18 : 44;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        c.lineTo(70 + Math.cos(a) * r, 100 + Math.sin(a) * r);
      }
      c.fill();
      c.font = "bold 20px serif";
      c.textAlign = "center";
      c.fillText("TAROT", 70, 190);
    });
    const back = canvasTexture(140, 220, (c) => {
      c.fillStyle = "#4b2b8f";
      c.fillRect(0, 0, 140, 220);
      c.strokeStyle = "#f7d774";
      c.lineWidth = 4;
      c.strokeRect(10, 10, 120, 200);
      c.beginPath();
      c.arc(70, 110, 30, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = "#f7d774";
      c.beginPath();
      c.arc(78, 104, 18, 0, Math.PI * 2);
      c.fill();
    });
    const edge = std("CardEdge", 0xf7d774, { emissive: 0x806010 });
    const f = std("TarotFace", 0xffffff, { map: face, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 0.5 });
    const b = std("TarotBack", 0xffffff, { map: back, emissive: 0xffffff, emissiveMap: back, emissiveIntensity: 0.4 });
    return mesh(box(0.7, 1.1, 0.025), [edge, edge, edge, edge, f, b]);
  },

  Laptop() {
    const alu = std("Aluminium", 0xc9ccd6, { metalness: 0.4, roughness: 0.35 });
    const tex = canvasTexture(128, 80, (c) => {
      c.fillStyle = "#14162a";
      c.fillRect(0, 0, 128, 80);
      const cols = ["#ff6fa3", "#35e0ff", "#ffe08a", "#7dff9b", "#c7b8ff"];
      for (let y = 8; y < 76; y += 8) {
        let x = 8 + ((y * 7) % 20);
        while (x < 116) {
          const w = 6 + ((x * y) % 26);
          c.fillStyle = cols[(x + y) % cols.length];
          c.fillRect(x, y, w, 3);
          x += w + 5;
        }
      }
    });
    const screen = new THREE.MeshBasicMaterial({ map: tex });
    screen.name = "Screen";
    const lid = group("Lid", mesh(box(0.55, 0.36, 0.02), alu, 0, 0.18, 0), mesh(new THREE.PlaneGeometry(0.5, 0.31), screen, 0, 0.18, 0.012));
    lid.position.set(0, 0.03, -0.18);
    lid.rotation.x = -0.28;
    return group("LaptopModel", mesh(box(0.55, 0.03, 0.38), alu, 0, 0.015, 0), lid);
  },

  SkyTower() {
    const con = std("Concrete", 0xb7b2c6, { roughness: 0.7 });
    const glowM = std("Glow", 0x8a6cff, { emissive: 0x8a6cff, emissiveIntensity: 2.2 });
    return group(
      "SkyTowerModel",
      mesh(cyl(0.28, 0.5, 10.6, 12), con, 0, 5.3, 0),
      mesh(cyl(1.25, 0.7, 0.55, 20), glowM, 0, 10.75, 0),
      mesh(cyl(1.15, 1.25, 0.75, 20), con, 0, 11.4, 0),
      mesh(cyl(1.2, 1.2, 0.14, 20), glowM, 0, 11.85, 0),
      mesh(cyl(0.6, 0.8, 0.45, 16), con, 0, 12.15, 0),
      mesh(cyl(0.04, 0.14, 3.6, 8), con, 0, 14.2, 0),
      mesh(sphere(0.12, 8, 6), glowM, 0, 16, 0),
    );
  },

  Planter() {
    const wood = std("PlanterWood", 0x8a5a3a, { roughness: 0.8 });
    const soil = std("Soil", 0x3a2a20, { roughness: 1 });
    const leaf = std("Leaves", 0x3f9a4a, { roughness: 0.8, flatShading: true });
    const leaf2 = std("Leaves2", 0x2f7f44, { roughness: 0.8, flatShading: true });
    const flower = std("Flower", 0xff7ab8, { emissive: 0x401020 });
    const g = group("PlanterModel", mesh(box(1.5, 0.55, 1.5), wood, 0, 0.275, 0), mesh(box(1.36, 0.04, 1.36), soil, 0, 0.56, 0));
    const bushes = [[-0.3, 0.85, -0.2, 0.42, leaf], [0.32, 0.8, 0.1, 0.36, leaf2], [-0.05, 1.05, 0.25, 0.33, leaf], [0.2, 0.95, -0.35, 0.3, leaf2]];
    for (const [x, y, z, r, m] of bushes) g.add(mesh(new THREE.IcosahedronGeometry(r, 1), m, x, y, z));
    for (const [x, y, z] of [[-0.35, 1.22, 0.1], [0.4, 1.12, -0.1], [0.1, 1.33, 0.2], [-0.2, 1.05, 0.5]]) g.add(mesh(sphere(0.07, 8, 6), flower, x, y, z));
    return g;
  },

  // Hats: origin = top of the head (head is ~0.75 wide, 0.65 deep, its top at the origin).
  Headband() {
    const band = std("Headband", 0xffffff, { roughness: 0.6 });
    const stripe = std("HeadbandStripe", 0xff3b30, { roughness: 0.6 });
    const g = group("HeadbandModel", scaled(rot(mesh(new THREE.TorusGeometry(0.4, 0.055, 8, 32), band, 0, -0.16, 0.02), Math.PI / 2, 0, 0), 1, 0.9, 1));
    g.add(scaled(rot(mesh(new THREE.TorusGeometry(0.405, 0.02, 6, 32), stripe, 0, -0.16, 0.02), Math.PI / 2, 0, 0), 1, 0.9, 1));
    return g;
  },
  DogEars() {
    const ear = std("DogEar", 0x7a4a2a, { roughness: 0.8 });
    const inner = std("DogEarInner", 0xffc2a8, { roughness: 0.8 });
    const g = group("DogEarsModel");
    for (const s of [-1, 1]) {
      const e = group("Ear", scaled(mesh(sphere(0.5, 12, 10), ear, 0, -0.18, 0), 0.2, 0.42, 0.09), scaled(mesh(sphere(0.5, 12, 10), inner, 0, -0.18, 0.03), 0.13, 0.3, 0.05));
      e.position.set(s * 0.3, -0.02, 0);
      e.rotation.set(0, 0, s * 0.55);
      g.add(e);
    }
    return g;
  },
  Beret() {
    const m = std("Beret", 0xc4224b, { roughness: 0.85 });
    const g = group("BeretModel", rot(scaled(mesh(sphere(0.5, 20, 12), m, 0.04, 0.02, 0), 0.82, 0.24, 0.74), 0, 0, -0.2));
    g.add(mesh(cyl(0.02, 0.03, 0.08, 6), m, 0.02, 0.14, 0));
    return g;
  },
  HardHat() {
    const m = std("HardHat", 0xffd21f, { roughness: 0.35 });
    return group(
      "HardHatModel",
      scaled(mesh(new THREE.SphereGeometry(0.4, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), m, 0, -0.1, 0), 1, 0.85, 0.95),
      mesh(cyl(0.48, 0.5, 0.04, 24), m, 0, -0.1, 0.04),
      mesh(box(0.08, 0.06, 0.7), m, 0, 0.23, 0),
    );
  },
  WitchHat() {
    const m = std("WitchHat", 0x3a1f6b, { roughness: 0.7 });
    const band = std("WitchBand", 0xf7d774, { emissive: 0x403000 });
    const tip = rot(mesh(new THREE.ConeGeometry(0.17, 0.38, 14), m, 0.06, 0.68, -0.04), -0.3, 0, -0.35);
    return group("WitchHatModel", mesh(cyl(0.6, 0.6, 0.03, 28), m, 0, -0.03, 0), mesh(cyl(0.18, 0.32, 0.5, 18), m, 0, 0.24, 0), mesh(cyl(0.325, 0.325, 0.07, 18), band, 0, 0.04, 0), tip);
  },
  Halo() {
    const m = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
    m.name = "Halo";
    return group("HaloModel", rot(mesh(new THREE.TorusGeometry(0.3, 0.04, 8, 32), m, 0, 0.32, 0), Math.PI / 2, 0, 0));
  },
  Sprout() {
    const m = std("Sprout", 0x4fd16a, { roughness: 0.6, emissive: 0x0a3010 });
    return group(
      "SproutModel",
      mesh(cyl(0.02, 0.025, 0.24, 6), m, 0, 0.1, 0),
      rot(scaled(mesh(sphere(0.5, 12, 8), m, -0.1, 0.24, 0), 0.22, 0.06, 0.12), 0, 0, 0.45),
      rot(scaled(mesh(sphere(0.5, 12, 8), m, 0.1, 0.26, 0), 0.22, 0.06, 0.12), 0, 0, -0.45),
    );
  },
  SleepCap() {
    const m = std("SleepCap", 0x3b5bd6, { roughness: 0.85 });
    const w = std("SleepCapTrim", 0xffffff, { roughness: 0.9 });
    return group(
      "SleepCapModel",
      mesh(cyl(0.38, 0.4, 0.1, 20), w, 0, -0.04, 0),
      rot(mesh(new THREE.ConeGeometry(0.34, 0.55, 18), m, 0.06, 0.24, 0), 0, 0, -0.35),
      rot(mesh(new THREE.ConeGeometry(0.14, 0.4, 12), m, 0.36, 0.42, 0), 0, 0, -1.6),
      mesh(sphere(0.09, 10, 8), w, 0.58, 0.38, 0),
    );
  },
  Brush() {
    const wood = std("BrushWood", 0xc98b4a);
    const ferrule = std("Ferrule", 0xd8d8e0, { metalness: 0.6, roughness: 0.3 });
    const paint = std("BrushPaint", 0xff6fa3, { emissive: 0x501030 });
    return group("BrushModel", mesh(cyl(0.025, 0.03, 0.5, 8), wood, 0, 0.0, 0), mesh(cyl(0.04, 0.035, 0.1, 8), ferrule, 0, 0.29, 0), mesh(new THREE.ConeGeometry(0.05, 0.16, 8), paint, 0, 0.42, 0));
  },
};
