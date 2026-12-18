// Pickups and enemies: pooled coins (field formations, rain, lucky/bug coins), nesting dolls (套娃) that pop open and
// hop out a smaller doll, and Bugs (crawlers + 「需求变更」 dashers) with a spawn director. Payouts go through G hooks.
import * as THREE from "three";
import { getProp, ownMaterial, onPropsLoaded, glowTexture } from "./props.js";
import { ARENA } from "./world.js";
import { COLORS } from "./fx.js";

export const TUNING = {
  fieldCoins: 15,
  coinValue: 20_000,
  coinRespawn: [10, 14],
  coinY: 0.62,
  magnet: 1.8,
  dolls: 2,
  dollValues: [25_000, 50_000, 100_000, 200_000, 250_000],
  dollRespawn: 42,
  dollScale: 0.72,
  bugFirst: 4,
  bugMax: 10,
  bugSpeed: 0.64, // × player base speed
  dasherFrom: 40, // seconds into a 90 s round (scaled)
  dasherEvery: 9,
};
const DOLL_COLORS = [0xe23b3b, 0x2f7de1, 0x2fbf71, 0x9b5de5, 0xffb627];
const COIN_POOL = 110;
const DOLL_POOL = 10;
const BUG_POOL = 18;

export function createEntities(G) {
  const { scene, world, fx } = G;
  const coins = [];
  const dolls = [];
  const bugs = [];
  const goldGlow = new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd24a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const greenGlow = new THREE.SpriteMaterial({ map: glowTexture(), color: 0x50ff9a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const warnMat = new THREE.MeshBasicMaterial({ color: 0xff3040, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const laneMat = new THREE.MeshBasicMaterial({ color: 0xc040ff, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const warnGeo = new THREE.RingGeometry(0.55, 0.8, 32).rotateX(-Math.PI / 2);
  const laneGeo = new THREE.PlaneGeometry(1.4, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false });
  const shadowGeo = new THREE.CircleGeometry(0.5, 20).rotateX(-Math.PI / 2);

  // ---------- pools ----------
  function coinVisual(c) {
    c.obj?.removeFromParent();
    c.obj = getProp("Coin");
    c.glow = new THREE.Sprite(goldGlow);
    c.glow.scale.setScalar(1.6);
    c.glow.visible = false;
    c.obj.add(c.glow);
    c.obj.visible = c.active;
    scene.add(c.obj);
  }
  for (let i = 0; i < COIN_POOL; i++) {
    const c = { obj: null, glow: null, active: false, state: "idle", x: 0, z: 0, y: 0, vy: 0, value: 0, kind: "normal", field: false, t: 0, phase: Math.random() * 6, by: null, sx: 0, sz: 0, sy: 0 };
    coinVisual(c);
    coins.push(c);
  }
  function dollVisual(d) {
    d.obj?.removeFromParent();
    d.obj = getProp("Doll");
    d.paint = ownMaterial(d.obj, "DollPaint");
    d.top = d.obj.getObjectByName("DollTop");
    d.bottom = d.obj.getObjectByName("DollBottom");
    d.topY = d.top ? d.top.position.y : 0;
    d.mats = [];
    d.obj.traverse((o) => {
      if (o.isMesh) {
        o.material = [].concat(o.material).map((m) => (m === d.paint ? m : m.clone()));
        if (o.material.length === 1) o.material = o.material[0];
        for (const m of [].concat(o.material)) {
          m.transparent = true;
          if (!d.mats.includes(m)) d.mats.push(m);
        }
      }
    });
    d.shadow = new THREE.Mesh(shadowGeo, shadowMat);
    d.shadow.position.y = 0.02;
    d.obj.visible = d.active;
    scene.add(d.obj);
  }
  for (let i = 0; i < DOLL_POOL; i++) {
    const d = { obj: null, active: false, state: "idle", level: 0, x: 0, z: 0, y: 0, s: 1, t: 0, fx: 0, fz: 0, tx: 0, tz: 0, dur: 0.6 };
    dollVisual(d);
    dolls.push(d);
  }
  function bugVisual(b) {
    b.obj?.removeFromParent();
    b.obj = getProp("Bug");
    b.shell = ownMaterial(b.obj, "BugShell");
    b.obj.visible = b.active;
    scene.add(b.obj);
  }
  for (let i = 0; i < BUG_POOL; i++) {
    const b = { obj: null, shell: null, active: false, type: "bug", state: "warn", x: 0, z: 0, y: 0, vx: 0, vz: 0, heading: 0, t: 0, speed: 0, phase: 0, blockedId: -1, dx: 0, dz: 0, scale: 1, warn: null, lane: null };
    bugVisual(b);
    b.warn = new THREE.Mesh(warnGeo, warnMat);
    b.lane = new THREE.Mesh(laneGeo, laneMat);
    b.warn.visible = b.lane.visible = false;
    b.warn.renderOrder = b.lane.renderOrder = 2;
    scene.add(b.warn, b.lane);
    bugs.push(b);
  }
  onPropsLoaded(() => {
    for (const c of coins) coinVisual(c);
    for (const d of dolls) {
      dollVisual(d);
      if (d.active) d.paint?.color.setHex(DOLL_COLORS[d.level % DOLL_COLORS.length]);
    }
    for (const b of bugs) {
      bugVisual(b);
      tintBug(b);
    }
  });

  let coinSpawnCount = 0;
  const respawns = []; // seconds until a field coin may come back
  const dollRespawns = [];
  let bugClock = 0;
  let dashClock = 0;

  // ---------- coins ----------
  /** Activates a pooled coin. opts: value, kind ("normal"|"gold"|"bug"), fall (drop from the sky), field. */
  function spawnCoin(x, z, value = TUNING.coinValue, kind = "normal", fall = false, field = false) {
    const c = coins.find((k) => !k.active);
    if (!c) return null;
    if (kind === "normal" && G.passive === "newbie" && ++coinSpawnCount % 6 === 0) {
      kind = "gold";
      value *= 3;
    }
    Object.assign(c, { active: true, state: fall ? "fall" : "pop", x, z, y: fall ? 7 + Math.random() * 3 : 0.1, vy: fall ? 0 : 4, value, kind, field, t: 0, by: null });
    c.obj.visible = true;
    c.glow.visible = kind !== "normal";
    c.glow.material = kind === "bug" ? greenGlow : goldGlow;
    c.obj.scale.setScalar(kind === "gold" ? 1.4 : 1);
    c.obj.position.set(x, c.y, z);
    return c;
  }
  /** n field coins in an arc, line or cluster somewhere open (not too close to the player). */
  function spawnFormation(n) {
    let cx = 0;
    let cz = 0;
    for (let tries = 0; tries < 20; tries++) {
      cx = (Math.random() * 2 - 1) * (ARENA.hx - 3);
      cz = (Math.random() * 2 - 1) * (ARENA.hz - 3);
      if (world.isFree(cx, cz, 2, 1.5) && (cx - G.player.x) ** 2 + (cz - G.player.z) ** 2 > 16) break;
    }
    const shape = Math.floor(Math.random() * 3);
    const dir = Math.random() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      let x;
      let z;
      if (shape === 0) {
        const o = (i - (n - 1) / 2) * 1.05;
        x = cx + Math.cos(dir) * o;
        z = cz + Math.sin(dir) * o;
      } else if (shape === 1) {
        const a = dir + (i - (n - 1) / 2) * 0.42;
        x = cx + Math.cos(a) * 2.6;
        z = cz + Math.sin(a) * 2.6;
      } else {
        const a = (i / Math.max(1, n - 1)) * Math.PI * 2;
        const r = i === 0 ? 0 : 1.0;
        x = cx + Math.cos(a) * r;
        z = cz + Math.sin(a) * r;
      }
      const p = { x, z };
      world.resolve(p, 0.5);
      spawnCoin(p.x, p.z, TUNING.coinValue, "normal", false, true);
    }
  }
  function fieldCount() {
    let n = 0;
    for (const c of coins) if (c.active && c.field) n++;
    return n;
  }

  // ---------- dolls ----------
  function maxLevel() {
    return G.passive === "deepnest" ? 5 : 4;
  }
  function freeSpot(nearX, nearZ, minR, maxR) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = minR + Math.random() * (maxR - minR);
      const x = nearX + Math.cos(a) * r;
      const z = nearZ + Math.sin(a) * r;
      if (world.isFree(x, z, 1.5, 0.9)) return { x, z };
    }
    return { x: THREE.MathUtils.clamp(nearX, -ARENA.hx + 2, ARENA.hx - 2), z: THREE.MathUtils.clamp(nearZ, -ARENA.hz + 2, ARENA.hz - 2) };
  }
  /** A doll of `level`; hopping from (fx,fz) if given, otherwise dropping in from the sky. */
  function spawnDoll(level, x, z, fromX = null, fromZ = null) {
    const d = dolls.find((k) => !k.active);
    if (!d) return null;
    const s = Math.pow(TUNING.dollScale, level);
    Object.assign(d, { active: true, level, x, z, s, t: 0, state: "hop", tx: x, tz: z, fx: fromX ?? x, fz: fromZ ?? z, dur: fromX == null ? 0.7 : 0.6, drop: fromX == null });
    d.paint?.color.setHex(DOLL_COLORS[level % DOLL_COLORS.length]);
    if (d.top) {
      d.top.position.y = d.topY;
      d.top.rotation.set(0, 0, 0);
    }
    for (const m of d.mats) m.opacity = 1;
    d.obj.scale.setScalar(s);
    d.obj.visible = true;
    return d;
  }
  function spawnFreshDoll() {
    const p = freeSpot(0, 0, 3, 11);
    spawnDoll(0, p.x, p.z);
  }
  /** Opens a doll (called when a collector touches it): pays via G.onDoll and hops out the next one. */
  function openDoll(d, collector) {
    d.state = "open";
    d.t = 0;
    G.onDoll(d, collector);
    if (d.level + 1 < maxLevel()) {
      const p = freeSpot(d.x, d.z, 3, 5);
      spawnDoll(d.level + 1, p.x, p.z, d.x, d.z);
    } else {
      fx.confetti(d.x, 1, d.z, 80);
      fx.ring(d.x, d.z, 0xffd34d, 4, 0.7);
      dollRespawns.push(TUNING.dollRespawn);
    }
  }

  // ---------- bugs ----------
  function tintBug(b) {
    if (!b.shell) return;
    b.shell.color.setHex(b.type === "dash" ? 0x9b3cff : 0xe0262b);
    b.shell.emissive?.setHex(b.type === "dash" ? 0x30006a : 0x3a0000);
  }
  function edgePoint(out) {
    for (let i = 0; i < 12; i++) {
      const side = Math.floor(Math.random() * 4);
      const t = Math.random() * 2 - 1;
      if (side < 2) {
        out.x = t * (ARENA.hx - 2);
        out.z = side ? ARENA.hz - 0.3 : -ARENA.hz + 0.3;
      } else {
        out.x = side === 2 ? ARENA.hx - 0.3 : -ARENA.hx + 0.3;
        out.z = t * (ARENA.hz - 2);
      }
      if ((out.x - G.player.x) ** 2 + (out.z - G.player.z) ** 2 > 64) return out;
    }
    return out;
  }
  const tmpP = { x: 0, z: 0 };
  /** A crawler ("bug") or a dasher ("dash"); dashers aim through (tx,tz) (default: the player). */
  function spawnBug(type = "bug", speedMul = 1, tx = null, tz = null) {
    const b = bugs.find((k) => !k.active);
    if (!b) return null;
    edgePoint(tmpP);
    const base = G.character?.stats.speed ?? 8.6;
    Object.assign(b, { active: true, type, state: "warn", x: tmpP.x, z: tmpP.z, y: 1.0, vx: 0, vz: 0, t: 0, phase: Math.random() * 6, blockedId: -1, scale: type === "dash" ? 1.5 : 1 });
    b.speed = type === "dash" ? 17 * speedMul : base * TUNING.bugSpeed * (0.95 + Math.random() * 0.12) * speedMul;
    const aimX = tx ?? G.player.x;
    const aimZ = tz ?? G.player.z;
    const l = Math.hypot(aimX - b.x, aimZ - b.z) || 1;
    b.dx = (aimX - b.x) / l;
    b.dz = (aimZ - b.z) / l;
    b.heading = Math.atan2(b.dx, b.dz);
    tintBug(b);
    b.obj.scale.setScalar(b.scale);
    b.obj.visible = false;
    b.warn.position.set(b.x, 0.05, b.z);
    b.warn.visible = true;
    b.warnDur = type === "dash" ? 1.3 : 0.9;
    if (type === "dash") {
      b.lane.position.set(b.x, 0.04, b.z);
      b.lane.rotation.y = b.heading;
      b.lane.scale.set(1, 1, 60);
      b.lane.visible = true;
    }
    return b;
  }
  function killBug(b) {
    b.active = false;
    b.obj.visible = b.warn.visible = b.lane.visible = false;
  }
  /** Pops a bug into particles (smashed / converted / consumed). */
  function popBug(b, palette = COLORS.red) {
    fx.burst(b.x, 0.4, b.z, 26, palette, { speed: 5, up: 4, size: 0.35, life: 0.6 });
    fx.burst(b.x, 0.4, b.z, 12, COLORS.red, { speed: 4, up: 5, size: 0.18, life: 0.9, solid: true, gravity: 12 });
    killBug(b);
  }
  function liveBugs() {
    let n = 0;
    for (const b of bugs) if (b.active) n++;
    return n;
  }

  // ---------- update ----------
  const scratch = { x: 0, z: 0 };
  function update(dt, time, playing) {
    const P = G.player;
    const collectors = G.collectors;
    const attract = G.attract; // {x, z} while 画个大饼 is up, else null

    // Field coin respawns.
    if (playing) {
      let ready = 0;
      for (let i = 0; i < respawns.length; i++) if ((respawns[i] -= dt) <= 0) ready++;
      if (ready >= 4 || (ready > 0 && fieldCount() < TUNING.fieldCoins - 8)) {
        const n = Math.min(ready, 7);
        let removed = 0;
        for (let i = respawns.length - 1; i >= 0 && removed < n; i--)
          if (respawns[i] <= 0) {
            respawns.splice(i, 1);
            removed++;
          }
        spawnFormation(n);
      }
      for (let i = dollRespawns.length - 1; i >= 0; i--)
        if ((dollRespawns[i] -= dt) <= 0) {
          dollRespawns.splice(i, 1);
          spawnFreshDoll();
        }
    }

    // Coins.
    for (const c of coins) {
      if (!c.active) continue;
      c.t += dt;
      if (c.state === "pop") {
        c.vy -= 18 * dt;
        c.y += c.vy * dt;
        if (c.y <= TUNING.coinY && c.vy < 0) {
          c.y = TUNING.coinY;
          c.state = "idle";
        }
      } else if (c.state === "fall") {
        c.vy -= 22 * dt;
        c.y += c.vy * dt;
        if (c.y <= TUNING.coinY) {
          c.y = TUNING.coinY;
          c.state = "idle";
          fx.burst(c.x, 0.2, c.z, 4, COLORS.gold, { speed: 2, up: 2, size: 0.25, life: 0.35 });
        }
      } else if (c.state === "collect") {
        const k = Math.min(1, c.t / 0.16);
        const by = c.by;
        c.x += (by.x - c.x) * k;
        c.z += (by.z - c.z) * k;
        c.y += (by.y + 1.0 - c.y) * k;
        c.obj.scale.setScalar((c.kind === "gold" ? 1.4 : 1) * (1 - k * 0.7));
        if ((Math.floor(c.t * 60) & 1) === 0) fx.trail(c.x, c.y, c.z, COLORS.gold[1], 0.35, 0.3);
        if (k >= 1) {
          c.active = false;
          c.obj.visible = false;
          if (c.field) respawns.push(TUNING.coinRespawn[0] + Math.random() * (TUNING.coinRespawn[1] - TUNING.coinRespawn[0]));
          G.onCoin(c, by);
        }
      }
      if (c.state === "idle" && playing) {
        if (attract) {
          const dx = attract.x - c.x;
          const dz = attract.z - c.z;
          const d = Math.hypot(dx, dz) || 1;
          const sp = Math.min(26, 6 + attract.t * 12);
          c.x += (dx / d) * Math.min(d, sp * dt);
          c.z += (dz / d) * Math.min(d, sp * dt);
          if ((Math.floor(c.t * 30 + c.phase) & 3) === 0) fx.trail(c.x, c.y, c.z, COLORS.gold[0], 0.3, 0.35);
        }
        for (let i = 0; i < collectors.length; i++) {
          const k = collectors[i];
          if (!k.active) continue;
          const dx = k.x - c.x;
          const dz = k.z - c.z;
          const d2 = dx * dx + dz * dz;
          if (d2 < k.r * k.r) {
            c.state = "collect";
            c.t = 0;
            c.by = k;
            break;
          }
          if (k.magnet && d2 < k.r * k.r * TUNING.magnet * TUNING.magnet) {
            const d = Math.sqrt(d2);
            const sp = (9 * dt) / d;
            c.x += dx * Math.min(1, sp);
            c.z += dz * Math.min(1, sp);
          }
        }
      }
      if (c.state !== "collect") {
        const bob = c.state === "idle" ? Math.sin(time * 3 + c.phase) * 0.1 : 0;
        c.obj.position.set(c.x, c.y + bob, c.z);
        c.obj.rotation.y = time * 3 + c.phase;
      } else c.obj.position.set(c.x, c.y, c.z);
    }

    // Dolls.
    for (const d of dolls) {
      if (!d.active) continue;
      d.t += dt;
      if (d.state === "hop") {
        const k = Math.min(1, d.t / d.dur);
        d.x = d.fx + (d.tx - d.fx) * k;
        d.z = d.fz + (d.tz - d.fz) * k;
        d.y = d.drop ? (1 - k * k) * 8 : Math.sin(k * Math.PI) * 1.8;
        d.obj.rotation.y = d.drop ? 0 : k * Math.PI * 2;
        if (k >= 1) {
          d.state = "idle";
          d.y = 0;
          d.t = 0;
          fx.ring(d.x, d.z, DOLL_COLORS[d.level % DOLL_COLORS.length], 1.4 * d.s + 0.4, 0.35);
          fx.burst(d.x, 0.1, d.z, 8, COLORS.white, { speed: 2.5, up: 1.5, size: 0.3, life: 0.4 });
        }
        d.obj.scale.setScalar(d.s);
      } else if (d.state === "idle") {
        // Wobble so it reads as alive, plus a landing squash.
        const sq = Math.max(0, 0.25 - d.t) * 1.2;
        d.obj.scale.set(d.s * (1 + sq), d.s * (1 - sq), d.s * (1 + sq));
        d.obj.rotation.z = Math.sin(time * 4 + d.x) * 0.08;
        d.obj.rotation.y += dt * 0.6;
        if (playing) {
          if (attract) {
            const dx = attract.x - d.x;
            const dz = attract.z - d.z;
            const l = Math.hypot(dx, dz) || 1;
            const sp = Math.min(20, 5 + attract.t * 10);
            d.x += (dx / l) * Math.min(l, sp * dt);
            d.z += (dz / l) * Math.min(l, sp * dt);
          }
          const reach = 0.35 + 0.35 * d.s;
          for (let i = 0; i < collectors.length; i++) {
            const k = collectors[i];
            if (!k.active) continue;
            const r = k.r + reach;
            if ((k.x - d.x) ** 2 + (k.z - d.z) ** 2 < r * r) {
              openDoll(d, k);
              break;
            }
          }
        }
      } else if (d.state === "open") {
        const k = Math.min(1, d.t / 0.55);
        if (d.top) {
          d.top.position.y = d.topY + k * 1.6;
          d.top.rotation.z = k * 2.4;
        }
        for (const m of d.mats) m.opacity = 1 - k * k;
        if (k >= 1) {
          d.active = false;
          d.obj.visible = false;
        }
      }
      d.obj.position.set(d.x, d.y, d.z);
    }

    // Bugs.
    if (playing) {
      const elapsed = G.elapsed;
      const scale = G.roundLength / 90;
      if (elapsed > TUNING.bugFirst * scale) {
        const progress = Math.min(1, elapsed / G.roundLength);
        const target = Math.round(1 + (TUNING.bugMax - 1) * Math.pow(progress, 0.85));
        bugClock -= dt;
        if (bugClock <= 0 && liveBugs() < target) {
          spawnBug("bug");
          bugClock = 1.3;
        }
        if (elapsed > TUNING.dasherFrom * scale) {
          dashClock -= dt;
          if (dashClock <= 0) {
            spawnBug("dash");
            dashClock = TUNING.dasherEvery * (0.8 + Math.random() * 0.4);
          }
        }
      }
    }
    const pr = 0.38;
    for (const b of bugs) {
      if (!b.active) continue;
      b.t += dt;
      if (b.state === "warn") {
        const pulse = 0.8 + Math.sin(b.t * 18) * 0.2;
        b.warn.scale.setScalar(pulse * b.scale);
        if (b.type === "dash") laneMat.opacity = 0.18 + Math.abs(Math.sin(b.t * 10)) * 0.3;
        if (b.t >= b.warnDur) {
          b.state = "climb";
          b.t = 0;
          b.warn.visible = false;
          b.obj.visible = true;
          fx.burst(b.x, 0.8, b.z, 10, b.type === "dash" ? COLORS.purple : COLORS.red, { speed: 2, up: 2, size: 0.3, life: 0.4 });
        }
      } else if (b.state === "climb") {
        // Hop over the parapet into the arena.
        const k = Math.min(1, b.t / 0.4);
        b.y = 0.9 * (1 - k) + Math.sin(k * Math.PI) * 0.6;
        b.x += b.dx * 3 * dt;
        b.z += b.dz * 3 * dt;
        if (k >= 1) {
          b.state = b.type === "dash" ? "dash" : "chase";
          b.y = 0;
          b.vx = b.dx * (b.type === "dash" ? b.speed : 2);
          b.vz = b.dz * (b.type === "dash" ? b.speed : 2);
          if (b.type === "dash") {
            b.lane.visible = false;
            fx.addShake(0.15);
          }
        }
      } else if (b.state === "chase") {
        let tx = P.x - b.x;
        let tz = P.z - b.z;
        const l = Math.hypot(tx, tz) || 1;
        tx /= l;
        tz /= l;
        const w = Math.sin(time * 2.6 + b.phase) * 0.55;
        let dx = tx - tz * w;
        let dz = tz + tx * w;
        for (const o of bugs) {
          if (o === b || !o.active || o.state !== "chase") continue;
          const ox = b.x - o.x;
          const oz = b.z - o.z;
          const d2 = ox * ox + oz * oz;
          if (d2 < 1.6 && d2 > 0.0001) {
            dx += (ox / d2) * 0.5;
            dz += (oz / d2) * 0.5;
          }
        }
        const dl = Math.hypot(dx, dz) || 1;
        const sp = b.speed * (1 + Math.min(0.12, G.elapsed / G.roundLength * 0.12));
        const k = 1 - Math.exp(-dt * 3.5);
        b.vx += ((dx / dl) * sp - b.vx) * k;
        b.vz += ((dz / dl) * sp - b.vz) * k;
      }
      if (b.state === "chase" || b.state === "dash") {
        b.x += b.vx * dt;
        b.z += b.vz * dt;
        if (b.state === "chase") {
          scratch.x = b.x;
          scratch.z = b.z;
          world.resolve(scratch, 0.4);
          b.x = scratch.x;
          b.z = scratch.z;
        } else if (Math.abs(b.x) > ARENA.hx + 1 || Math.abs(b.z) > ARENA.hz + 1) {
          killBug(b);
          continue;
        }
        // Contract barriers keep bugs out.
        for (const bl of G.blockers) {
          if (!bl.active) continue;
          const ox = b.x - bl.x;
          const oz = b.z - bl.z;
          const d = Math.hypot(ox, oz) || 0.001;
          const edge = bl.r + 0.45 * b.scale;
          if (d < edge) {
            b.x = bl.x + (ox / d) * edge;
            b.z = bl.z + (oz / d) * edge;
            const vn = (b.vx * ox + b.vz * oz) / d;
            if (vn < 0) {
              b.vx -= (1.8 * vn * ox) / d;
              b.vz -= (1.8 * vn * oz) / d;
            }
            if (b.blockedId !== bl.id) {
              b.blockedId = bl.id;
              bl.onBlock(b);
            }
          }
        }
        const sp2 = b.vx * b.vx + b.vz * b.vz;
        if (sp2 > 0.01) {
          const h = Math.atan2(b.vx, b.vz);
          let dh = h - b.heading;
          dh = Math.atan2(Math.sin(dh), Math.cos(dh));
          b.heading += dh * Math.min(1, dt * 10);
        }
        // Touching the player.
        if (playing && P.y < 0.8) {
          const r = pr + 0.42 * b.scale;
          if ((P.x - b.x) ** 2 + (P.z - b.z) ** 2 < r * r) G.onBugTouch(b);
        }
      }
      if (!b.active) continue;
      b.obj.position.set(b.x, b.y + Math.abs(Math.sin(b.t * 14)) * 0.05, b.z);
      b.obj.rotation.set(0, b.heading, Math.sin(b.t * 14) * 0.06);
    }
  }

  function reset() {
    for (const c of coins) {
      c.active = false;
      c.obj.visible = false;
    }
    for (const d of dolls) {
      d.active = false;
      d.obj.visible = false;
    }
    for (const b of bugs) killBug(b);
    respawns.length = dollRespawns.length = 0;
    coinSpawnCount = 0;
    bugClock = 0;
    dashClock = 0;
  }
  /** Fresh field: coins in formations and dolls. */
  function populate() {
    let n = 0;
    while (n < TUNING.fieldCoins) {
      const k = Math.min(TUNING.fieldCoins - n, 5 + Math.floor(Math.random() * 3));
      spawnFormation(k);
      n += k;
    }
    for (let i = 0; i < TUNING.dolls; i++) spawnFreshDoll();
  }

  return { coins, dolls, bugs, spawnCoin, spawnFormation, spawnDoll, spawnBug, popBug, killBug, update, reset, populate, liveBugs };
}
