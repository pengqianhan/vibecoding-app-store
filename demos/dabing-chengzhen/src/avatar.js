// Character avatars: clones of models/hero.glb restyled per character (colours, arm/body scale, round body, hat,
// carried prop), with an AnimationMixer crossfading Idle/Walk, plus lean/squash/float handled on a wrapper group.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { getProp, canvasTexture } from "./props.js";

let hero = null;
export const heroInfo = { loaded: false, failed: false, animations: [] };

/** Loads hero.glb once; falls back to a procedural robot with the same node and material names. */
export function loadHero() {
  return new Promise((resolve) => {
    new GLTFLoader().load(
      "models/hero.glb",
      (gltf) => {
        hero = { scene: gltf.scene, clips: gltf.animations };
        heroInfo.loaded = true;
        heroInfo.animations = gltf.animations.map((c) => c.name);
        resolve();
      },
      undefined,
      () => {
        heroInfo.failed = true;
        hero = fallbackHero();
        heroInfo.animations = hero.clips.map((c) => c.name);
        resolve();
      },
    );
  });
}

const ROUND_GEO = new THREE.SphereGeometry(0.5, 28, 18);

/** The first mesh under obj (inclusive) using the material named matName. */
function findMesh(obj, matName) {
  let found = null;
  obj?.traverse((o) => {
    if (!found && o.isMesh && [].concat(o.material).some((m) => m.name === matName)) found = o;
  });
  return found;
}

/**
 * A new avatar for a character. Hierarchy: root (position, heading) → body (lean, squash, float) → model.
 * opts.scale shrinks it (sub-agent clones); opts.tag shows the name tag sprite.
 */
export function createAvatar(character, { scale = 1, tag = false } = {}) {
  const look = character.look ?? {};
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const model = hero.scene.clone(true);
  body.add(model);
  const size = scale * (look.bodyScale ?? 1);
  model.scale.setScalar(size);

  // Own materials (one copy per material name), tinted for this character.
  const mats = new Map();
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    const own = (m) => {
      if (!mats.has(m.name)) mats.set(m.name, m.clone());
      return mats.get(m.name);
    };
    o.material = Array.isArray(o.material) ? o.material.map(own) : own(o.material);
  });
  mats.get("Body")?.color.setHex(character.color);
  if (mats.get("Feet")) mats.get("Feet").color.setHex(character.accent);
  const light = mats.get("Light");
  if (light) {
    light.color.setHex(character.accent);
    light.emissive?.setHex(character.accent);
    light.emissiveIntensity = 2.5;
  }

  const heroNode = model.getObjectByName("Hero") ?? model;
  const part = (n) => model.getObjectByName(n);

  // Arms (pivot at the shoulder): much thicker, a little longer, pushed out so they don't sink into the torso.
  const a = look.armScale ?? 1;
  const ay = 1 + (a - 1) * 0.3;
  for (const [n, s] of [["ArmL", -1], ["ArmR", 1]]) {
    const arm = part(n);
    if (!arm || a === 1) continue;
    arm.scale.set(a, ay, a);
    arm.position.x += s * 0.075 * (a - 1);
  }
  // 汤圆: a round white dumpling — spherical torso and head, squashed and wide.
  if (look.round) {
    const torsoMesh = findMesh(part("Torso"), "Body");
    const headMesh = findMesh(part("Head"), "Body");
    if (torsoMesh) {
      torsoMesh.geometry = ROUND_GEO;
      torsoMesh.position.set(0, -0.02, 0);
      torsoMesh.scale.set(0.8, 0.52, 0.66);
    }
    if (headMesh) {
      headMesh.geometry = ROUND_GEO;
      headMesh.position.set(0, 0.25, 0);
      headMesh.scale.set(0.74, 0.5, 0.6);
    }
  }

  // Fallback positions if a socket is missing (older hero.glb): in Hero space.
  const hatSocket = part("HatSocket") ?? heroNode;
  const handSocket = part("HandSocketR") ?? heroNode;
  const antenna = part("Antenna");

  let hat = null;
  let carry = null;
  /** (Re)attaches hat and carried prop — called again when props.glb arrives. */
  function refreshProps() {
    hat?.removeFromParent();
    carry?.removeFromParent();
    hat = carry = null;
    if (look.hat) {
      hat = getProp(look.hat);
      if (hatSocket === heroNode) hat.position.y = 1.35;
      hatSocket.add(hat);
      if (antenna) antenna.visible = look.hat === "Halo" || look.hat === "Sprout";
    }
    if (look.carry) {
      carry = getProp(look.carry);
      const sock = handSocket === heroNode ? 1 : 0;
      if (sock) carry.position.set(0.42, 0.45, 0.05);
      else carry.scale.set(1 / a, 1 / ay, 1 / a); // the socket grows with the arm
      if (look.carry === "Basketball") carry.position.set(0.1 / a, -0.06 / ay, 0.12 / a);
      if (look.carry === "Brush") carry.rotation.x = Math.PI / 2.4;
      handSocket.add(carry);
    }
  }
  refreshProps();

  // Animation.
  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const clip of hero.clips) actions[clip.name] = mixer.clipAction(clip);
  let current = actions.Idle ?? null;
  current?.play();
  function play(name) {
    const next = actions[name];
    if (!next || next === current) return;
    next.reset().fadeIn(0.18).play();
    current?.fadeOut(0.18);
    current = next;
  }

  // Name tag.
  let tagSprite = null;
  if (tag) {
    const tex = canvasTexture(256, 72, (c) => {
      c.fillStyle = "rgba(20,14,40,0.72)";
      c.beginPath();
      c.roundRect(8, 8, 240, 56, 28);
      c.fill();
      c.fillStyle = "#" + character.accent.toString(16).padStart(6, "0");
      c.beginPath();
      c.arc(40, 36, 10, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fff";
      c.font = "bold 34px system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(character.name, 140, 38);
    });
    tagSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
    tagSprite.scale.set(1.5, 0.42, 1);
    tagSprite.position.y = 2.15 * size + 0.15;
    root.add(tagSprite);
  }

  // Lean, squash and float springs.
  let squash = 0;
  let squashV = 0;
  let lean = 0;
  let bank = 0;
  let floatY = 0;

  return {
    character,
    root,
    body,
    model,
    size,
    /** Plays Walk (at a rate matching speed) or Idle. */
    setMoving(moving, speed = 8) {
      play(moving ? "Walk" : "Idle");
      if (actions.Walk) actions.Walk.timeScale = THREE.MathUtils.clamp(speed / 7.5, 0.6, 2.2) / Math.max(0.6, scale);
    },
    /** Adds a squash impulse (positive = flatten). */
    squash(amount) {
      squashV += amount * 18;
    },
    /** fwd/turn are this frame's forward speed (u/s) and turn rate (rad/s); hover is the target float height. */
    update(dt, fwd = 0, turn = 0, hover = 0) {
      mixer.update(dt);
      squashV += (-squash * 260 - squashV * 16) * dt;
      squash += squashV * dt;
      const k = 1 - Math.exp(-dt * 10);
      lean += (THREE.MathUtils.clamp(fwd * 0.025, -0.2, 0.22) - lean) * k;
      bank += (THREE.MathUtils.clamp(-turn * 0.05, -0.25, 0.25) - bank) * k;
      floatY += (hover - floatY) * (1 - Math.exp(-dt * 6));
      body.rotation.set(lean, 0, bank);
      body.position.y = floatY;
      const s = THREE.MathUtils.clamp(squash, -0.35, 0.45);
      body.scale.set(1 + s * 0.5, 1 - s, 1 + s * 0.5);
    },
    showTag(on) {
      if (tagSprite) tagSprite.visible = on;
    },
    refreshProps,
    /** A copy of the current model with every material replaced (for afterimages). */
    ghost(material) {
      const g = model.clone(true);
      g.traverse((o) => {
        if (o.isMesh) {
          o.material = material;
          o.castShadow = false;
        }
      });
      return g;
    },
    dispose() {
      root.removeFromParent();
      mixer.stopAllAction();
      mixer.uncacheRoot(model);
      for (const m of mats.values()) m.dispose();
      if (tagSprite) {
        tagSprite.material.map.dispose();
        tagSprite.material.dispose();
      }
    },
  };
}

/** A box robot with the hero's node/material names and simple Idle/Walk clips, used if hero.glb fails to load. */
function fallbackHero() {
  const M = (name, color, extra = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.5, ...extra }), { name });
  const body = M("Body", 0xffffff);
  const feet = M("Feet", 0x888888);
  const face = M("Face", 0x101820, { roughness: 0.2 });
  const dark = M("Dark", 0x60f0ff, { emissive: 0x60f0ff });
  const light = M("Light", 0xffffff, { emissive: 0xffffff });
  const g = new THREE.BoxGeometry(1, 1, 1);
  const s = new THREE.SphereGeometry(0.5, 12, 8);
  const heroNode = new THREE.Object3D();
  heroNode.name = "Hero";
  const parts = [
    ["Torso", g, body, [0, 0.55, 0], [0.62, 0.5, 0.48]],
    ["Head", g, body, [0, 1.08, 0], [0.7, 0.48, 0.56]],
    ["Visor", g, face, [0, 1.08, 0.27], [0.56, 0.3, 0.06]],
    ["EyeL", s, dark, [-0.14, 1.1, 0.31], [0.11, 0.13, 0.05]],
    ["EyeR", s, dark, [0.14, 1.1, 0.31], [0.11, 0.13, 0.05]],
    ["ArmL", g, feet, [-0.4, 0.58, 0], [0.12, 0.34, 0.14]],
    ["ArmR", g, feet, [0.4, 0.58, 0], [0.12, 0.34, 0.14]],
    ["FootL", g, feet, [-0.18, 0.1, 0.04], [0.2, 0.18, 0.32]],
    ["FootR", g, feet, [0.18, 0.1, 0.04], [0.2, 0.18, 0.32]],
    ["Antenna", g, feet, [0, 1.45, 0], [0.04, 0.26, 0.04]],
    ["Light", s, light, [0, 1.6, 0], [0.13, 0.13, 0.13]],
  ];
  for (const [name, geo, mat, p, sc] of parts) {
    const m = new THREE.Mesh(geo, mat);
    m.name = name;
    m.position.fromArray(p);
    m.scale.fromArray(sc);
    heroNode.add(m);
  }
  const scene = new THREE.Group();
  scene.add(heroNode);
  const bob = (name, dur, h) => new THREE.AnimationClip(name, dur, [new THREE.VectorKeyframeTrack("Hero.position", [0, dur / 2, dur], [0, 0, 0, 0, h, 0, 0, 0, 0])]);
  return { scene, clips: [bob("Idle", 1.0, 0.03), bob("Walk", 0.5, 0.1)] };
}
