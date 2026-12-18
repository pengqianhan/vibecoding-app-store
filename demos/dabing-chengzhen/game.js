// 《大饼成真》 — gameplay entry point. Owns the canvas, the round state machine (attract menu → countdown → playing →
// slow-mo ending → result), the player, camera, economy (combo, payouts, goal moment, random events), the bot and
// the test hooks. Modules: src/world.js (terrace), src/avatar.js (characters from models/hero.glb),
// src/props.js (models/props.glb + procedural stand-ins), src/entities.js (coins, dolls, bugs), src/skills.js,
// src/fx.js (particles/popups), src/input.js (keys + virtual joystick). UI/audio come from src/ui.js, src/audio.js.
import * as THREE from "three";
import { CHARACTERS, GOAL, ROUND_SECONDS, formatMoney } from "./src/characters.js";
import { createUI } from "./src/ui.js";
import { audio } from "./src/audio.js";
import { loadProps, propsInfo, onPropsLoaded } from "./src/props.js";
import { loadHero, heroInfo, createAvatar } from "./src/avatar.js";
import { createWorld } from "./src/world.js";
import { createFX, COLORS } from "./src/fx.js";
import { createInput } from "./src/input.js";
import { createEntities, TUNING } from "./src/entities.js";
import { createSkills } from "./src/skills.js";

// ---------- URL params (testing) ----------
const params = new URLSearchParams(location.search);
const ROUND = Math.max(5, Number(params.get("t")) || ROUND_SECONDS);
const SPEED = Math.max(1, Math.min(8, Math.round(Number(params.get("speed")) || 1)));
const BOT = params.get("bot") === "1";
const NOCOUNT = params.get("nocount") === "1";
const AUTOCHAR = params.get("char");

const COMBO_WINDOW = 2.2;
const BASE_PICKUP = 1.1;
const DOLL_LABELS = ["Agent", "子 Agent", "孙 Agent", "曾孙 Agent", "玄孙 Agent"];
const EVENTS = ["angel", "client", "hackathon"];

// ---------- renderer / world ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.append(renderer.domElement);
const world = createWorld(renderer);
const { scene, camera } = world;
loadProps();

const ui = createUI({ onStart, onSkill, onMenu });
const fx = createFX(scene, camera, ui);

/** Shared game context handed to entities and skills. */
const G = {
  scene,
  world,
  fx,
  ui,
  audio,
  camera,
  character: null,
  passive: null,
  money: 0,
  elapsed: 0,
  roundLength: ROUND,
  collectors: [],
  blockers: [],
  attract: null,
  stats: null,
  player: { x: 0, z: 0, y: 0, vx: 0, vz: 0, kx: 0, kz: 0, heading: 0, stun: 0, invulnT: 0, avatar: null, turn: 0 },
};
const P = G.player;
const playerCol = { x: 0, z: 0, y: 0, r: BASE_PICKUP, active: true, magnet: true, kind: "player", label: "" };

const ents = createEntities(G);
G.ents = ents;
const skills = createSkills(G);
G.skills = skills;
const input = createInput(renderer.domElement, {
  onSkill,
  onFirstGesture: () => audio.unlock(),
  isPlaying: () => phase === "playing",
});

// ---------- round state ----------
let phase = "boot"; // boot | menu | countdown | playing | ending | result
let time = 0; // animation clock
let countdown = 0;
let combo = { chain: 0, timer: 0, level: 0 };
let goalHit = false;
let rainT = 0;
let rainClock = 0;
let eventClock = 20;
let lastEvent = -1;
let lastTick = 99;
let endT = 0;
let slowmo = 0; // seconds of slow motion left (real time)
let pickups = 0;
let resultShown = false;
const buffs = new Map();
const hudBuffs = [];
const hudState = { money: 0, timeLeft: 0, combo: 1, comboLeft: 0, skillLeft: 0, skillActive: false, buffs: hudBuffs, shield: 0 };
let attractAvatars = [];
let frameMs = 16;

function newStats() {
  return { coins: 0, dolls: 0, bugsSmashed: 0, hits: 0, maxCombo: 1, skills: 0, coinMoney: 0, dollMoney: 0, lost: 0, goalAt: 0 };
}
G.stats = newStats();

// ---------- buffs ----------
G.addBuff = (id, icon, label, dur) => {
  const b = buffs.get(id) ?? { id, icon, label, left: 1, t: 0, dur };
  Object.assign(b, { icon, label, t: dur, dur, left: 1 });
  buffs.set(id, b);
  audio.sfx("buff");
};
G.hasBuff = (id) => buffs.has(id);
function updateBuffs(dt) {
  hudBuffs.length = 0;
  for (const [id, b] of buffs) {
    b.t -= dt;
    if (b.t <= 0) {
      buffs.delete(id);
      continue;
    }
    b.left = b.t / b.dur;
    hudBuffs.push(b);
  }
}

// ---------- economy ----------
function comboMult() {
  return Math.max(skills.comboFloor, 1 + 0.5 * combo.level);
}
/** The window to keep the chain alive shrinks as the multiplier grows (2.2 s at ×1 → 1.2 s at ×3). */
function comboWindow() {
  return COMBO_WINDOW - combo.level * 0.25;
}
function bumpCombo() {
  combo.chain = combo.timer > 0 ? combo.chain + 1 : 1;
  const level = Math.min(4, Math.floor((combo.chain - 1) / 6));
  combo.timer = COMBO_WINDOW - Math.max(combo.level, level) * 0.25;
  if (level > combo.level) {
    combo.level = level;
    audio.sfx("combo", { level });
    fx.popup(`连击 ×${comboMult()}`, P.x, 2.6, P.z, "skill");
    fx.ring(P.x, P.z, 0xffd34d, 2.2, 0.4);
  }
  G.stats.maxCombo = Math.max(G.stats.maxCombo, comboMult());
}
function resetCombo() {
  combo.chain = 0;
  combo.timer = 0;
  combo.level = 0;
}
function addMoney(amount) {
  G.money = Math.max(0, G.money + amount);
  if (!goalHit && G.money >= GOAL && phase === "playing") goalMoment();
}
/** A pickup-style payout: multiplied by combo and income buffs. */
function pay(base, coin = false) {
  const amount = Math.round(base * comboMult() * skills.incomeMul * (coin && buffs.has("hackathon") ? 2 : 1));
  addMoney(amount);
  return amount;
}
/** A fixed grant (contract, dividend, compound): exact amount, big popup. */
G.grant = (amount, x, z, label) => {
  addMoney(Math.round(amount));
  fx.popup(label, x, 2.8, z, "big");
};

G.onCoin = (coin, by) => {
  if (phase !== "playing") return;
  G.stats.coins++;
  pickups++;
  bumpCombo();
  const amount = pay(coin.value, true);
  G.stats.coinMoney += amount;
  if (coin.kind === "gold") {
    fx.popup(`幸运币 +${formatMoney(amount)}`, by.x, 2.4, by.z, "big");
    audio.sfx("gold");
    fx.burst(by.x, 1, by.z, 24, COLORS.gold, { speed: 5, up: 4, size: 0.45, life: 0.6 });
  } else {
    fx.money(amount, by.x, 2.2, by.z, coin.kind === "bug" ? "skill" : "money");
    audio.sfx("coin");
    fx.burst(by.x, 1, by.z, 6, coin.kind === "bug" ? COLORS.green : COLORS.gold, { speed: 2.5, up: 3, size: 0.3, life: 0.4 });
  }
  if (by.kind === "player") P.avatar?.squash(0.12);
  if (G.passive === "dividend" && G.stats.coins % 10 === 0) {
    G.grant(100_000, P.x, P.z, "合伙人分红 +$100k");
    audio.sfx("gold");
  }
};
G.onDoll = (doll, by) => {
  if (phase !== "playing") return;
  G.stats.dolls++;
  pickups++;
  bumpCombo();
  const amount = pay(TUNING.dollValues[doll.level] ?? 900_000);
  G.stats.dollMoney += amount;
  const who = by.kind === "player" ? "" : by.label + "·";
  fx.popup(`${who}${DOLL_LABELS[doll.level] ?? "Agent"} +${formatMoney(amount)}`, doll.x, 2 + doll.s, doll.z, "big");
  audio.sfx("doll", { level: doll.level });
  fx.burst(doll.x, 0.8 * doll.s, doll.z, 26, COLORS.confetti, { speed: 4, up: 5, size: 0.35, life: 0.6 });
  fx.addShake(0.12 + doll.level * 0.04);
  if (by.kind === "player") P.avatar?.squash(0.25);
};
G.onBugTouch = (bug) => {
  if (phase !== "playing") return;
  if (skills.lockMove) return G.smashBug(bug, 50_000); // mid-dunk
  if (skills.invuln || P.invulnT > 0) return;
  if (skills.absorbHit()) {
    ents.popBug(bug, COLORS.cyan);
    audio.sfx("shield");
    fx.popup(G.passive === "newbie" ? `新手保护 🛡️ 剩 ${skills.shield}` : "🛡️ 安全帽挡住了", P.x, 2.4, P.z, "skill");
    fx.ring(P.x, P.z, 0x35e0ff, 2, 0.35);
    P.invulnT = 0.8;
    return;
  }
  let loss = Math.max(40_000, G.money * 0.08);
  if (skills.tank) loss /= 2;
  loss = Math.round(Math.min(loss, G.money));
  G.money -= loss;
  G.stats.hits++;
  G.stats.lost += loss;
  resetCombo();
  const dx = P.x - bug.x;
  const dz = P.z - bug.z;
  const d = Math.hypot(dx, dz) || 1;
  if (!skills.tank) {
    P.kx = (dx / d) * 11;
    P.kz = (dz / d) * 11;
    P.stun = 0.5;
    P.vx = P.vz = 0;
  }
  P.invulnT = 1.2;
  fx.popup(`-${formatMoney(loss)}  Bug!`, P.x, 2.4, P.z, "bad");
  fx.addShake(0.55);
  fx.hitstop = 0.06;
  audio.sfx("hit");
  P.avatar?.squash(-0.3);
  ents.popBug(bug);
};
G.smashBug = (bug, value) => {
  const amount = pay(value);
  G.stats.bugsSmashed++;
  fx.popup(`Bug 变现 +${formatMoney(amount)}`, bug.x, 1.6, bug.z, "skill");
  ents.popBug(bug, COLORS.orange);
  audio.sfx("smash");
  fx.addShake(0.12);
};
/** Turns a Bug into n coins of `value` where it stood. */
G.convertBug = (bug, n, value, kind = "normal") => {
  for (let i = 0; i < n; i++) {
    const c = ents.spawnCoin(bug.x + (n > 1 ? (i - 0.5) * 0.9 : 0), bug.z, value, kind);
    if (c) c.vy = 5 + i;
  }
  G.stats.bugsSmashed++;
  fx.popup(kind === "bug" ? `Bug → ${formatMoney(value)}` : "Bug → 💰", bug.x, 1.4, bug.z, "skill");
  ents.popBug(bug, COLORS.green);
  audio.sfx("smash");
};

function goalMoment() {
  goalHit = true;
  G.stats.goalAt = Math.round(G.elapsed);
  ui.toast("大饼成真！500 万到手", "epic");
  audio.sfx("goal");
  fx.fireworks(P.x, P.z, 12);
  fx.confetti(P.x, 2, P.z, 120);
  fx.addShake(0.4);
  fx.fovKick += 8;
  slowmo = 1.1;
  rainT = 5;
  G.addBuff("rain", "🌧️", "金币雨", 5);
}

function runEvent() {
  let i = Math.floor(Math.random() * EVENTS.length);
  if (i === lastEvent) i = (i + 1) % EVENTS.length;
  lastEvent = i;
  const e = EVENTS[i];
  if (e === "angel") {
    ui.toast("👼 天使投资人路过", "good");
    let cx = 0;
    let cz = 0;
    for (let k = 0; k < 12; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = 5 + Math.random() * 3;
      cx = THREE.MathUtils.clamp(P.x + Math.cos(a) * r, -13, 13);
      cz = THREE.MathUtils.clamp(P.z + Math.sin(a) * r, -9, 9);
      if (world.isFree(cx, cz, 3, 3)) break;
    }
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const c = ents.spawnCoin(cx + Math.cos(a) * 2.4, cz + Math.sin(a) * 2.4, TUNING.coinValue, "normal", true);
      if (c) c.y += k * 0.25;
    }
    fx.ring(cx, cz, 0xffd34d, 3.2, 0.8);
    audio.sfx("buff");
  } else if (e === "client") {
    ui.toast("😱 甲方改需求了！", "bad");
    for (let k = 0; k < 3; k++) ents.spawnBug("dash", 1.1, P.x + (k - 1) * 2.5, P.z + (k - 1) * 1.5);
  } else {
    ui.toast("💻 黑客松开始！金币 ×2", "epic");
    G.addBuff("hackathon", "💻", "黑客松 金币×2", 6);
  }
}

// ---------- flow ----------
function clearRound() {
  skills.reset();
  ents.reset();
  fx.reset();
  input.reset();
  buffs.clear();
  hudBuffs.length = 0;
  G.collectors.length = 0;
  G.blockers.length = 0;
  G.attract = null;
  G.money = 0;
  G.elapsed = 0;
  G.stats = newStats();
  resetCombo();
  goalHit = false;
  rainT = rainClock = 0;
  eventClock = 20;
  lastEvent = -1;
  lastTick = 99;
  endT = 0;
  slowmo = 0;
  pickups = 0;
  resultShown = false;
  P.avatar?.dispose();
  P.avatar = null;
  skillQueued = false;
  Object.assign(P, { x: 0, z: 2, y: 0, vx: 0, vz: 0, kx: 0, kz: 0, heading: Math.PI, stun: 0, invulnT: 0, turn: 0 });
  for (const a of attractAvatars) a.root.visible = false;
}

function onStart(id) {
  const ch = CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
  if (phase === "boot") {
    pendingStart = ch.id;
    return;
  }
  clearRound();
  G.character = ch;
  G.passive = ch.passive.id;
  P.avatar = createAvatar(ch);
  scene.add(P.avatar.root);
  G.collectors.push(playerCol);
  skills.start(ch);
  ents.populate();
  ui.showHud(ch);
  audio.music(true);
  camSnap = true;
  if (NOCOUNT) startPlay();
  else {
    phase = "countdown";
    countdown = 3;
    ui.countdown(3);
    audio.sfx("countdown");
  }
}
function startPlay() {
  phase = "playing";
  ui.countdown(0);
  audio.sfx("go");
  skills.begin();
}
/** A press during the half-second stun is kept and fires as the stun ends, so mashing the button works. */
let skillQueued = false;
function onSkill() {
  if (phase !== "playing") return;
  if (P.stun > 0) skillQueued = true;
  else skills.activate();
}
function onMenu() {
  clearRound();
  G.character = null;
  G.passive = null;
  audio.music(false);
  enterAttract();
}
function enterAttract() {
  phase = "menu";
  ents.populate();
  for (const a of attractAvatars) a.root.visible = true;
}
function finish() {
  phase = "result";
  resultShown = true;
  const won = G.money >= GOAL;
  audio.music(false);
  audio.sfx(won ? "win" : "lose");
  ui.showResult({ characterId: G.character.id, money: Math.round(G.money), won, stats: { coins: G.stats.coins, dolls: G.stats.dolls, bugsSmashed: G.stats.bugsSmashed, hits: G.stats.hits, maxCombo: G.stats.maxCombo } });
}

// ---------- bot ----------
let botTarget = null;
let botClock = 0;
function botSteer(dt) {
  botClock -= dt;
  if (!botTarget || botClock <= 0 || !botTarget.active || botTarget.state !== "idle") {
    botClock = 0.3;
    botTarget = null;
    let best = 1e9;
    for (const c of ents.coins) {
      if (!c.active || c.state !== "idle") continue;
      const d = (c.x - P.x) ** 2 + (c.z - P.z) ** 2;
      if (d < best) {
        best = d;
        botTarget = c;
      }
    }
    for (const d of ents.dolls) {
      if (!d.active || d.state !== "idle") continue;
      const dd = ((d.x - P.x) ** 2 + (d.z - P.z) ** 2) * 0.5;
      if (dd < best) {
        best = dd;
        botTarget = d;
      }
    }
  }
  let x = 0;
  let z = 0;
  if (botTarget) {
    x = botTarget.x - P.x;
    z = botTarget.z - P.z;
    const l = Math.hypot(x, z) || 1;
    x /= l;
    z /= l;
  } else {
    x = -P.x * 0.1;
    z = -P.z * 0.1;
  }
  let nearBug = false;
  for (const b of ents.bugs) {
    if (!b.active || b.state === "warn") continue;
    const dx = P.x - b.x;
    const dz = P.z - b.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < 36) nearBug = true;
    if (d2 < 9 && d2 > 0.01) {
      x += (dx / d2) * 3;
      z += (dz / d2) * 3;
    }
  }
  // Don't get pinned against the parapet.
  if (nearBug) {
    if (Math.abs(P.x) > 13) x -= Math.sign(P.x) * 0.8;
    if (Math.abs(P.z) > 9) z -= Math.sign(P.z) * 0.8;
  }
  const l = Math.hypot(x, z) || 1;
  input.x = Number.isFinite(x) ? x / l : 0;
  input.z = Number.isFinite(z) ? z / l : 0;
  input.active = true;
  if (skills.skillLeft === 0 && !skills.active) {
    const id = G.character.skill.id;
    if (id !== "dunk" && id !== "helloworld") skills.activate();
    else if (nearBug) skills.activate();
  }
}

// ---------- simulation step ----------
const PL_R = 0.4;
function step(dt) {
  time += dt;
  input.update();
  if (phase === "countdown") {
    const before = Math.ceil(countdown);
    countdown -= dt;
    const after = Math.ceil(countdown);
    if (after !== before && after > 0) {
      ui.countdown(after);
      audio.sfx("countdown");
    }
    if (countdown <= 0) startPlay();
  }
  const playing = phase === "playing";
  if (playing) {
    G.elapsed += dt;
    if (BOT) botSteer(dt);
    updateBuffs(dt);
    if (combo.timer > 0) {
      combo.timer -= dt;
      if (combo.timer <= 0) resetCombo();
    }
    eventClock -= dt;
    if (eventClock <= 0) {
      eventClock = 20;
      if (ROUND - G.elapsed > 6) runEvent();
    }
    if (rainT > 0) {
      rainT -= dt;
      rainClock -= dt;
      if (rainClock <= 0) {
        rainClock = 0.32;
        const a = Math.random() * Math.PI * 2;
        const r = 1.5 + Math.random() * 6;
        const p = { x: P.x + Math.cos(a) * r, z: P.z + Math.sin(a) * r };
        world.resolve(p, 0.5);
        ents.spawnCoin(p.x, p.z, TUNING.coinValue, "normal", true);
      }
    }
    const left = ROUND - G.elapsed;
    const sec = Math.ceil(left);
    if (sec <= 10 && sec < lastTick && sec > 0) {
      lastTick = sec;
      audio.sfx("tick");
    }
    if (left <= 0) {
      phase = "ending";
      endT = 0;
      slowmo = 1.4;
      ui.toast("⏰ 时间到！", "info");
      P.vx = P.vz = 0;
    }
  }
  if (playing || phase === "countdown") skills.update(playing ? dt : 0);
  if (P.avatar) updatePlayer(dt, playing);
  ents.update(dt, time, playing);
  for (const a of attractAvatars) if (a.root.visible) updateAttractAvatar(a, dt);
  fx.update(dt);
}

function updatePlayer(dt, playing) {
  const ch = G.character;
  let tx = 0;
  let tz = 0;
  if (playing && !skills.lockMove) {
    const max = ch.stats.speed * skills.speedMul;
    if (P.stun > 0) P.stun -= dt;
    else if (skillQueued) {
      skillQueued = false;
      skills.activate();
    } else {
      tx = input.x * max;
      tz = input.z * max;
    }
    const k = 1 - Math.exp(-dt * (input.active ? 16 : 20));
    P.vx += (tx - P.vx) * k;
    P.vz += (tz - P.vz) * k;
    P.x += (P.vx + P.kx) * dt;
    P.z += (P.vz + P.kz) * dt;
    world.resolve(P, PL_R);
  } else if (!skills.lockMove) {
    P.vx *= Math.exp(-dt * 10);
    P.vz *= Math.exp(-dt * 10);
  }
  if (!Number.isFinite(P.x + P.z + P.vx + P.vz + P.kx + P.kz)) Object.assign(P, { x: 0, z: 0, vx: 0, vz: 0, kx: 0, kz: 0 }); // safety net
  const kd = Math.exp(-dt * 7);
  P.kx *= kd;
  P.kz *= kd;
  if (P.invulnT > 0) P.invulnT -= dt;
  const speed = skills.lockMove ? 20 : Math.hypot(P.vx, P.vz);
  let turn = 0;
  if (speed > 0.5 && !skills.lockMove) {
    const target = Math.atan2(P.vx, P.vz);
    let d = target - P.heading;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    const stepA = d * Math.min(1, dt * 14);
    P.heading += stepA;
    turn = stepA / Math.max(dt, 1e-4);
  }
  const av = P.avatar;
  av.root.position.set(P.x, 0, P.z);
  av.root.rotation.y = P.heading;
  av.setMoving(speed > 0.6, speed);
  av.update(dt, speed, turn, skills.hover);
  P.y = av.body.position.y;
  av.root.visible = !(P.invulnT > 0 && !skills.invuln) || Math.floor(time * 18) % 2 === 0;
  playerCol.x = P.x;
  playerCol.z = P.z;
  playerCol.y = P.y;
  playerCol.r = BASE_PICKUP * ch.stats.pickup * skills.pickupMul;
}

function updateAttractAvatar(a, dt) {
  a.t -= dt;
  if (a.t <= 0) {
    a.t = 1.5 + Math.random() * 3;
    a.target = a.home + (Math.random() - 0.5) * 1.6;
    if (Math.random() < 0.4) a.avatar.squash(0.3);
  }
  a.heading += (a.target - a.heading) * (1 - Math.exp(-dt * 3));
  a.root.rotation.y = a.heading;
  a.avatar.update(dt, 0, 0, Math.max(0, Math.sin(time * 2 + a.phase) * 0.15));
}

// ---------- camera ----------
let camSnap = true;
let baseFov = 55;
const camPos = new THREE.Vector3(0, 12, 14);
const camLook = new THREE.Vector3();
const camWant = new THREE.Vector3();
const lookWant = new THREE.Vector3();
let lastFov = 0;
function updateCamera(dt) {
  const f = THREE.MathUtils.clamp(1 / camera.aspect - 1, 0, 1.4);
  baseFov = 55 + f * 14;
  const dist = 1 + f * 0.38;
  if (phase === "menu" || phase === "boot") {
    const a = time * 0.07;
    camWant.set(Math.sin(a) * 17 * dist, 8.5 * dist, Math.cos(a) * 17 * dist);
    lookWant.set(0, 1.2, 0);
  } else if (phase === "result") {
    const a = time * 0.25;
    camWant.set(P.x + Math.sin(a) * 7 * dist, 4.5 * dist, P.z + Math.cos(a) * 7 * dist);
    lookWant.set(P.x, 1, P.z);
  } else {
    // Keep the rooftop on screen: near the parapet the camera stops and the player walks toward the screen edge.
    const maxX = Math.max(0, 17 - Math.max(5, 5.5 * Math.min(camera.aspect, 2.2)));
    const lx = THREE.MathUtils.clamp(P.x + P.vx * 0.22, -maxX, maxX);
    const lz = THREE.MathUtils.clamp(P.z + P.vz * 0.22, -9, 13);
    camWant.set(lx, 10 * dist, lz + 9 * dist);
    lookWant.set(lx, 0.6, lz - 0.5);
  }
  const k = camSnap ? 1 : 1 - Math.exp(-dt * 5);
  camSnap = false;
  camPos.lerp(camWant, k);
  camLook.lerp(lookWant, k);
  camera.position.copy(camPos);
  if (fx.shake > 0) {
    const s = fx.shake * fx.shake * 0.5;
    camera.position.x += (Math.random() - 0.5) * s;
    camera.position.y += (Math.random() - 0.5) * s;
    camera.position.z += (Math.random() - 0.5) * s;
  }
  camera.lookAt(camLook);
  const fov = baseFov + fx.fovKick;
  if (Math.abs(fov - lastFov) > 0.01) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
    fx.resize(innerHeight * renderer.getPixelRatio(), fov);
    lastFov = fov;
  }
}

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  lastFov = 0;
}
addEventListener("resize", resize);
resize();

// ---------- main loop ----------
let last = performance.now();
renderer.setAnimationLoop((now) => {
  const t0 = performance.now();
  const real = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  let dt = real;
  if (fx.hitstop > 0) {
    fx.hitstop -= real;
    dt = 0;
  }
  if (slowmo > 0) {
    slowmo -= real;
    dt *= phase === "ending" ? 0.25 : 0.35;
  }
  if (phase === "ending") {
    endT += real;
    if (endT > 1.5 && !resultShown) finish();
  }
  for (let i = 0; i < SPEED; i++) step(dt);
  updateCamera(real);
  world.update(real, P.avatar ? P.x : 0, P.avatar ? P.z : 0, time);
  fx.flush();
  if (phase === "playing" || phase === "countdown" || phase === "ending") {
    hudState.money = G.money;
    hudState.timeLeft = Math.max(0, ROUND - G.elapsed);
    hudState.combo = comboMult();
    hudState.comboLeft = combo.timer > 0 ? combo.timer / comboWindow() : 0;
    hudState.skillLeft = skills.skillLeft;
    hudState.skillActive = skills.active;
    hudState.shield = skills.shield;
    ui.update(hudState);
  }
  renderer.render(scene, camera);
  frameMs = frameMs * 0.95 + (performance.now() - t0) * 0.05;
});

// ---------- boot ----------
let pendingStart = null;
loadHero().then(() => {
  // Attract view: all 8 agents standing around the court centre with name tags.
  attractAvatars = CHARACTERS.map((ch, i) => {
    const avatar = createAvatar(ch, { tag: true });
    const a = (i / CHARACTERS.length) * Math.PI * 2;
    avatar.root.position.set(Math.sin(a) * 4.2, 0, Math.cos(a) * 4.2 + 1.5);
    const home = a + (Math.random() - 0.5) * 0.6;
    avatar.root.rotation.y = home;
    scene.add(avatar.root);
    return { avatar, root: avatar.root, home, heading: home, target: home, t: Math.random() * 2, phase: i };
  });
  onPropsLoaded(() => {
    for (const a of attractAvatars) a.avatar.refreshProps();
    P.avatar?.refreshProps();
  });
  phase = "menu";
  enterAttract();
  ui.showMenu();
  const auto = pendingStart ?? (AUTOCHAR && CHARACTERS.some((c) => c.id === AUTOCHAR) ? AUTOCHAR : null);
  if (auto) onStart(auto);
});

// ---------- test hook ----------
window.__OHMYGAME_PLAYTEST__ = () => ({
  state: phase === "countdown" ? "countdown" : phase === "ending" ? "playing" : phase === "boot" ? "menu" : ui.state,
  phase,
  usedTouch: input.usedTouch,
  character: G.character?.id ?? null,
  money: Math.round(G.money),
  score: Math.round(G.money),
  timeLeft: +Math.max(0, ROUND - G.elapsed).toFixed(2),
  combo: comboMult(),
  bugs: ents.liveBugs(),
  pickups,
  skillLeft: +skills.skillLeft.toFixed(2),
  skillActive: skills.active,
  shield: skills.shield,
  buffs: hudBuffs.map((b) => b.id),
  loaded: heroInfo.loaded,
  props: propsInfo.loaded,
  animations: heroInfo.animations,
  moving: Math.hypot(P.vx, P.vz) > 0.6,
  player: { x: +P.x.toFixed(2), z: +P.z.toFixed(2) },
  stats: G.stats,
  goal: goalHit,
  frameMs: +frameMs.toFixed(2),
});
