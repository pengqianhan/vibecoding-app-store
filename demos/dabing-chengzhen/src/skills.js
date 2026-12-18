// The 8 character skills and passives. Each skill runs as a set of timed "effects" (update → false when done,
// cleanup on finish or reset), so restarting a round mid-skill leaves nothing behind. Cooldown starts when the
// skill's effect ends. Modifiers (speed, pickup, invulnerability, income, combo floor, hover) are recomputed per frame.
import * as THREE from "three";
import { getProp, canvasTexture, glowTexture } from "./props.js";
import { createAvatar } from "./avatar.js";
import { COLORS } from "./fx.js";
import { formatMoney } from "./characters.js";

const TAROT = [
  { id: "sun", name: "太阳", icon: "☀️", toast: "塔罗 · 太阳 ☀️ 6 秒收入翻倍" },
  { id: "wheel", name: "命运之轮", icon: "🎡", toast: "塔罗 · 命运之轮 🎡 全场 Bug 变金币" },
  { id: "star", name: "星星", icon: "⭐", toast: "塔罗 · 星星 ⭐ 金币雨" },
  { id: "fool", name: "愚者", icon: "🃏", toast: "塔罗 · 愚者 🃏 5 秒无敌加速" },
];

/** A camera-facing text label (canvas texture). Caller disposes via disposeSprite. */
export function textSprite(text, { color = "#fff", glow = "#000", height = 0.6, font = "bold 64px ui-monospace, Menlo, monospace" } = {}) {
  const probe = document.createElement("canvas").getContext("2d");
  probe.font = font;
  const w = Math.ceil(probe.measureText(text).width) + 48;
  const tex = canvasTexture(w, 96, (c) => {
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.shadowColor = glow;
    c.shadowBlur = 16;
    c.lineWidth = 8;
    c.strokeStyle = "rgba(0,0,0,0.55)";
    c.strokeText(text, w / 2, 50);
    c.fillStyle = color;
    c.fillText(text, w / 2, 50);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
  s.scale.set((height * w) / 96, height, 1);
  s.renderOrder = 10;
  return s;
}
function disposeSprite(s) {
  s.removeFromParent();
  s.material.map.dispose();
  s.material.dispose();
}

export function createSkills(G) {
  const { scene, fx, world } = G;
  const S = {
    active: false,
    activeLeft: 0,
    cooldownLeft: 0,
    skillLeft: 0,
    shield: 0,
    // per-frame modifiers
    speedMul: 1,
    pickupMul: 1,
    incomeMul: 1,
    comboFloor: 1,
    invuln: false,
    hover: 0,
    lockMove: false,
    tank: false,
  };
  let ch = null;
  let effects = [];
  let shieldRecharge = 0;
  let lastCard = -1;
  let sleepy = 0; // seconds of grogginess left (ZZ)
  let awake = false;
  let blockerId = 0;
  let cat = null;
  let ascendK = 0;
  let ghosts = null;
  let pie = null; // persistent pie prop
  const tmp = new THREE.Vector3();

  function addEffect(e) {
    effects.push(e);
    return e;
  }
  function inScene(obj) {
    scene.add(obj);
    return obj;
  }

  // ---------- 1. 韩朋谦 暴力灌篮 ----------
  function dunk() {
    const P = G.player;
    let dx = Math.sin(P.heading);
    let dz = Math.cos(P.heading);
    // Aim assist: charge at the nearest Bug within reach, so the dunk lands on something.
    let near = 10 * 10;
    for (const b of G.ents.bugs) {
      if (!b.active || b.state === "warn") continue;
      const d2 = (b.x - P.x) ** 2 + (b.z - P.z) ** 2;
      if (d2 < near && d2 > 0.01) {
        near = d2;
        const d = Math.sqrt(d2);
        dx = (b.x - P.x) / d;
        dz = (b.z - P.z) / d;
      }
    }
    P.heading = Math.atan2(dx, dz);
    const ball = inScene(getProp("Basketball"));
    ball.scale.setScalar(1.8);
    let t = 0;
    const DASH = 0.35;
    const smashed = new Set();
    const smashNear = (r) => {
      for (const b of G.ents.bugs) {
        if (!b.active || b.state === "warn" || smashed.has(b)) continue;
        if ((b.x - P.x) ** 2 + (b.z - P.z) ** 2 < r * r) {
          smashed.add(b);
          G.smashBug(b, 50_000);
        }
      }
    };
    fx.fovKick += 6;
    return addEffect({
      dur: 0.6,
      update(dt) {
        t += dt;
        if (t < DASH) {
          S.lockMove = true;
          S.invuln = true;
          P.x += dx * (8 / DASH) * dt;
          P.z += dz * (8 / DASH) * dt;
          world.resolve(P, 0.4);
          const k = t / DASH;
          S.hover = Math.sin(k * Math.PI) * 1.6;
          ball.position.set(P.x + dx * 0.6, P.y + 1.4 + S.hover * 0.3, P.z + dz * 0.6);
          ball.rotation.x += dt * 25;
          fx.trail(P.x, 1 + S.hover * 0.6, P.z, COLORS.orange[i3()], 0.7, 0.5);
          fx.trail(ball.position.x, ball.position.y, ball.position.z, COLORS.orange[1], 0.5, 0.35);
          smashNear(1.5);
          return true;
        }
        if (!this.slammed) {
          this.slammed = true;
          S.hover = 0;
          smashNear(4);
          fx.ring(P.x, P.z, 0xff8a20, 4.2, 0.5);
          fx.ring(P.x, P.z, 0xffffff, 3.0, 0.35);
          fx.burst(P.x, 0.3, P.z, 50, COLORS.orange, { speed: 9, up: 3, size: 0.5, life: 0.6 });
          fx.addShake(0.7);
          fx.hitstop = 0.07;
          fx.fovKick += 5;
          G.audio.sfx("smash");
          G.player.avatar.squash(0.5);
          ball.position.set(P.x + dx * 0.6, 0.4, P.z + dz * 0.6);
        }
        S.lockMove = t < 0.5;
        ball.position.y = 0.4 + Math.abs(Math.sin((t - DASH) * 12)) * 0.8 * (1 - (t - DASH) / 0.25);
        return t < this.dur;
      },
      cleanup() {
        ball.removeFromParent();
        S.lockMove = false;
      },
    });
  }
  let i3c = 0;
  const i3 = () => (i3c = (i3c + 1) % 3);

  // ---------- 2. WPZ 套个娃 ----------
  function subagent() {
    spawnAgent(0.7, 8, true, G.player.x, G.player.z, "子 Agent");
    G.addBuff("subagent", "🪆", "子 Agent", 8);
    return addEffect({ dur: 8, t: 0, update(dt) { return (this.t += dt) < this.dur; } });
  }
  function spawnAgent(scale, life, parent, x, z, label) {
    const av = createAvatar(ch, { scale });
    scene.add(av.root);
    const col = { x, z, y: 0, r: 0.85, active: true, magnet: false, kind: "clone", label };
    G.collectors.push(col);
    const tag = textSprite(label, { color: "#fff1d6", glow: "#f0983a", height: 0.32, font: "bold 52px system-ui, sans-serif" });
    tag.position.y = 1.9 * scale + 0.3;
    av.root.add(tag);
    fx.confetti(x, 1, z, 30);
    fx.ring(x, z, 0xf0983a, 1.8, 0.4);
    G.audio.sfx("doll", { level: parent ? 1 : 2 });
    let t = 0;
    let heading = G.player.heading;
    let vx = 0;
    let vz = 0;
    let spawned = !parent;
    let target = null;
    let retarget = 0;
    return addEffect({
      update(dt) {
        t += dt;
        if (!spawned && t > 1.5) {
          spawned = true;
          spawnAgent(0.5, 6, false, col.x, col.z, "孙 Agent");
        }
        retarget -= dt;
        if (!target || retarget <= 0 || !target.active || (target.state !== "idle" && target.state !== "pop" && target.state !== "fall")) {
          target = nearestPickup(col.x, col.z);
          retarget = 0.4;
        }
        let mx = 0;
        let mz = 0;
        if (target) {
          mx = target.x - col.x;
          mz = target.z - col.z;
          const l = Math.hypot(mx, mz) || 1;
          mx /= l;
          mz /= l;
        }
        const sp = 9.5 * (0.8 + scale * 0.3);
        const k = 1 - Math.exp(-dt * 10);
        vx += (mx * sp - vx) * k;
        vz += (mz * sp - vz) * k;
        col.x += vx * dt;
        col.z += vz * dt;
        world.resolve(col, 0.3);
        const speed = Math.hypot(vx, vz);
        if (speed > 0.5) heading = turnToward(heading, Math.atan2(vx, vz), dt * 12);
        av.root.position.set(col.x, 0, col.z);
        av.root.rotation.y = heading;
        av.setMoving(speed > 0.5, speed);
        // Pop in / pop out.
        const s = Math.min(1, t * 5) * Math.min(1, (life - t) * 4);
        av.root.scale.setScalar(Math.max(0.01, s));
        av.update(dt, speed, 0, 0);
        return t < life;
      },
      cleanup() {
        fx.burst(col.x, 0.8, col.z, 20, COLORS.confetti, { speed: 3, up: 3, size: 0.3, life: 0.5 });
        col.active = false;
        const i = G.collectors.indexOf(col);
        if (i >= 0) G.collectors.splice(i, 1);
        disposeSprite(tag);
        av.dispose();
      },
    });
  }
  function nearestPickup(x, z, maxR = 1e9, onlyCoins = false) {
    let best = null;
    let bd = maxR * maxR;
    for (const c of G.ents.coins) {
      if (!c.active || c.state !== "idle") continue;
      const d = (c.x - x) ** 2 + (c.z - z) ** 2;
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    if (!onlyCoins)
      for (const d of G.ents.dolls) {
        if (!d.active || d.state !== "idle") continue;
        const dd = (d.x - x) ** 2 + (d.z - z) ** 2;
        if (dd < bd) {
          bd = dd;
          best = d;
        }
      }
    return best;
  }

  // ---------- 3. Vivian 画个大饼 ----------
  function bigpie() {
    G.addBuff("pie", "🫓", "画个大饼", 4);
    pie ??= (() => {
      const g = new THREE.Group();
      const p = getProp("Pie");
      p.scale.setScalar(2.2);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffb54a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      halo.scale.setScalar(9);
      g.add(halo, p);
      g.userData.pie = p;
      return g;
    })();
    scene.add(pie);
    let t = 0;
    const attract = { x: 0, z: 0, t: 0 };
    G.attract = attract;
    fx.addShake(0.2);
    return addEffect({
      dur: 4,
      update(dt) {
        t += dt;
        const P = G.player;
        const rise = Math.min(1, t / 0.5) * Math.min(1, (this.dur - t) / 0.4);
        pie.position.set(P.x, 2.4 + rise * 2.6, P.z);
        pie.scale.setScalar(Math.max(0.01, rise));
        pie.userData.pie.rotation.y += dt * 2.5;
        pie.userData.pie.rotation.x = 0.35;
        attract.x = P.x;
        attract.z = P.z;
        attract.t = t;
        if ((i3c++ & 1) === 0) fx.trail(P.x + (Math.random() - 0.5) * 4, 4.8, P.z + (Math.random() - 0.5) * 4, COLORS.gold[1], 0.6, 0.6);
        return t < this.dur;
      },
      cleanup() {
        pie.removeFromParent();
        if (G.attract === attract) G.attract = null;
      },
    });
  }

  // ---------- 4. ZJL To B 签约 ----------
  function contract() {
    const P = G.player;
    const cx = P.x;
    const cz = P.z;
    const R = 3.8;
    const N = 12;
    const group = inScene(new THREE.Group());
    group.position.set(cx, 0, cz);
    const barriers = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const b = getProp("Barrier");
      b.position.set(Math.cos(a) * R, -1.2, Math.sin(a) * R);
      b.rotation.y = -a + Math.PI / 2;
      group.add(b);
      barriers.push(b);
    }
    const ringGeo = new THREE.RingGeometry(R - 0.35, R - 0.1, 96, 1);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc02a, transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.05;
    const base = new THREE.Mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffb000, transparent: true, opacity: 0.12, depthWrite: false }));
    base.position.y = 0.03;
    group.add(ring, base);
    const id = ++blockerId;
    let blocked = 0;
    const blocker = {
      id,
      x: cx,
      z: cz,
      r: R,
      active: true,
      onBlock(bug) {
        blocked++;
        fx.burst(bug.x, 0.6, bug.z, 10, COLORS.gold, { speed: 3, up: 2, size: 0.35, life: 0.4 });
        fx.popup("挡住！", bug.x, 1.2, bug.z, "skill");
        G.audio.sfx("shield");
      },
    };
    G.blockers.push(blocker);
    // Bugs already inside get shoved out.
    for (const b of G.ents.bugs) {
      if (!b.active) continue;
      const dx = b.x - cx;
      const dz = b.z - cz;
      const d = Math.hypot(dx, dz) || 1;
      if (d < R + 0.5) {
        b.x = cx + (dx / d) * (R + 0.6);
        b.z = cz + (dz / d) * (R + 0.6);
        b.blockedId = id;
        blocked++;
      }
    }
    G.addBuff("contract", "🏗️", "工地施工中", 6);
    let t = 0;
    return addEffect({
      dur: 6,
      update(dt) {
        t += dt;
        const up = Math.min(1, t / 0.45);
        const down = t > this.dur - 0.01 ? 1 : 0;
        barriers.forEach((b, i) => {
          const k = Math.min(1, Math.max(0, up * 1.4 - i * 0.03));
          b.position.y = -1.2 + (1 - Math.pow(1 - k, 3)) * 1.2 - down;
        });
        const prog = Math.min(1, t / this.dur);
        ringGeo.setDrawRange(0, Math.floor(prog * 96) * 6);
        ringMat.opacity = 0.7 + Math.sin(t * 8) * 0.2;
        return t < this.dur;
      },
      cleanup() {
        blocker.active = false;
        const i = G.blockers.indexOf(blocker);
        if (i >= 0) G.blockers.splice(i, 1);
        if (t >= this.dur) {
          const amount = 300_000 + 60_000 * blocked;
          G.grant(amount, cx, cz, `甲方打款 +${formatMoney(amount)}`);
          fx.confetti(cx, 1.2, cz, 70);
          fx.ring(cx, cz, 0xffc02a, 5, 0.6);
          G.audio.sfx("gold");
          for (let k = 0; k < 10; k++) fx.burst(cx + (Math.random() - 0.5) * 6, 1, cz + (Math.random() - 0.5) * 6, 4, COLORS.gold, { speed: 2, up: 5, size: 0.4, life: 0.8 });
        }
        group.removeFromParent();
        ringGeo.dispose();
        ringMat.dispose();
        base.geometry.dispose();
        base.material.dispose();
      },
    });
  }

  // ---------- 5. Gracie 抽一张塔罗 ----------
  function tarot() {
    let pick = Math.floor(Math.random() * 4);
    if (pick === lastCard) pick = (pick + 1 + Math.floor(Math.random() * 3)) % 4;
    lastCard = pick;
    const card = TAROT[pick];
    const obj = inScene(getProp("TarotCard"));
    const label = textSprite(`${card.icon} ${card.name}`, { color: "#f7d774", glow: "#8b5cf6", height: 0.5, font: "bold 60px system-ui, sans-serif" });
    label.visible = false;
    scene.add(label);
    let t = 0;
    let fired = false;
    const FLIP = 0.8;
    const extra = card.id === "sun" ? 6 : card.id === "fool" ? 5 : 0.6;
    return addEffect({
      dur: FLIP + extra,
      update(dt) {
        t += dt;
        const P = G.player;
        const show = Math.min(1, t / 0.2) * (t < FLIP + 0.9 ? 1 : Math.max(0, 1 - (t - FLIP - 0.9) / 0.3));
        obj.position.set(P.x, 3.1 + Math.min(t, 0.6) * 0.5, P.z);
        obj.scale.setScalar(Math.max(0.01, show * (obj.userData.glb ? 1.9 : 1.4)));
        obj.rotation.y = t < FLIP ? (t / FLIP) * Math.PI * 5 : Math.PI * 5;
        obj.visible = show > 0.01;
        label.position.set(P.x, 4.6, P.z);
        label.material.opacity = show;
        if (!fired && t >= FLIP) {
          fired = true;
          label.visible = true;
          G.ui.toast(card.toast, "epic");
          G.audio.sfx("buff");
          fx.burst(P.x, 3.3, P.z, 30, COLORS.purple, { speed: 4, up: 2, size: 0.4, life: 0.6, gravity: 0 });
          applyCard(card.id);
        }
        return t < this.dur;
      },
      cleanup() {
        obj.removeFromParent();
        disposeSprite(label);
      },
    });
  }
  function applyCard(id) {
    const P = G.player;
    if (id === "sun") G.addBuff("sun", "☀️", "太阳 收入×2", 6);
    else if (id === "fool") G.addBuff("fool", "🃏", "愚者 无敌加速", 5);
    else if (id === "wheel") {
      let n = 0;
      for (const b of G.ents.bugs) if (b.active) {
        G.convertBug(b, 2, 20_000);
        n++;
      }
      if (!n) for (let i = 0; i < 4; i++) G.ents.spawnCoin(P.x + (Math.random() - 0.5) * 6, P.z + (Math.random() - 0.5) * 6, 20_000, "normal", true);
    } else if (id === "star") {
      for (let i = 0; i < 20; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 1.5 + Math.random() * 4.5;
        const p = { x: P.x + Math.cos(a) * r, z: P.z + Math.sin(a) * r };
        world.resolve(p, 0.5);
        const c = G.ents.spawnCoin(p.x, p.z, 20_000, "normal", true);
        if (c) c.y += i * 0.4;
      }
    }
  }
  function startCat() {
    const obj = inScene(getProp("Cat"));
    obj.scale.setScalar(1.25);
    const col = { x: G.player.x - 1, z: G.player.z + 1, y: 0, r: 0.6, active: true, magnet: false, kind: "cat", label: "猫" };
    G.collectors.push(col);
    let heading = 0;
    let target = null;
    let t = 0;
    cat = addEffect({
      passive: true,
      update(dt) {
        t += dt;
        const P = G.player;
        if (!target || !target.active || target.state !== "idle") {
          target = null;
          const c = nearestPickup(col.x, col.z, 6, true);
          if (c && (c.x - P.x) ** 2 + (c.z - P.z) ** 2 < 100) target = c;
        }
        let gx;
        let gz;
        let sp;
        if (target) {
          gx = target.x;
          gz = target.z;
          sp = 7.5;
        } else {
          gx = P.x - Math.sin(P.heading) * 1.3 + Math.cos(P.heading) * 0.8;
          gz = P.z - Math.cos(P.heading) * 1.3 - Math.sin(P.heading) * 0.8;
          sp = Math.min(11, Math.hypot(gx - col.x, gz - col.z) * 3);
        }
        const dx = gx - col.x;
        const dz = gz - col.z;
        const d = Math.hypot(dx, dz);
        let moving = false;
        if (d > 0.15) {
          const step = Math.min(d, sp * dt);
          col.x += (dx / d) * step;
          col.z += (dz / d) * step;
          heading = turnToward(heading, Math.atan2(dx, dz), dt * 10);
          moving = step / dt > 1;
        }
        world.resolve(col, 0.3);
        obj.position.set(col.x, moving ? Math.abs(Math.sin(t * 16)) * 0.12 : 0, col.z);
        obj.rotation.y = heading;
        return true;
      },
      cleanup() {
        obj.removeFromParent();
        const i = G.collectors.indexOf(col);
        if (i >= 0) G.collectors.splice(i, 1);
      },
    });
  }

  // ---------- 6. 汤圆 升维 ----------
  function ascend() {
    G.addBuff("ascend", "🛸", "升维", 4.5);
    const av = G.player.avatar;
    if (!ghosts) {
      ghosts = [];
      for (let i = 0; i < 7; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: i % 2 ? 0x35e0ff : 0xff4fd8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
        const g = new THREE.Group();
        g.add(av.ghost(mat));
        g.visible = false;
        scene.add(g);
        ghosts.push({ g, mat, life: 0 });
      }
    }
    fx.ring(G.player.x, G.player.z, 0x35e0ff, 6, 0.6);
    fx.burst(G.player.x, 1, G.player.z, 60, COLORS.cyan, { speed: 6, up: 6, size: 0.4, life: 0.8, gravity: 0 });
    fx.fovKick += 8;
    let t = 0;
    let gi = 0;
    let spawn = 0;
    return addEffect({
      dur: 4.5,
      update(dt) {
        t += dt;
        spawn -= dt;
        if (spawn <= 0) {
          spawn = 0.07;
          const gh = ghosts[gi];
          gi = (gi + 1) % ghosts.length;
          gh.g.position.copy(av.root.position);
          gh.g.position.y += av.body.position.y;
          gh.g.rotation.copy(av.root.rotation);
          gh.g.scale.copy(av.body.scale).multiplyScalar(av.size);
          gh.life = 0.45;
          gh.g.visible = true;
        }
        if ((i3c++ & 1) === 0) fx.trail(G.player.x, 1.2 + S.hover, G.player.z, COLORS.cyan[i3()], 0.5, 0.6);
        return t < this.dur;
      },
      cleanup() {},
    });
  }

  // ---------- 7. SX Hello World ----------
  function helloworld() {
    const P = G.player;
    const cx = P.x;
    const cz = P.z;
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x50ff8a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
    const ring = inScene(new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 72).rotateX(-Math.PI / 2), ringMat));
    ring.position.set(cx, 0.08, cz);
    const disc = inScene(new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x40ff80, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false })));
    disc.position.set(cx, 0.05, cz);
    const label = inScene(textSprite('print("Hello World")', { color: "#7dff9b", glow: "#20ff60", height: 0.55 }));
    fx.addShake(0.25);
    let t = 0;
    const R = 7;
    const done = new Set();
    return addEffect({
      dur: 1.6,
      update(dt) {
        t += dt;
        const k = Math.min(1, t / 0.7);
        const r = R * (1 - Math.pow(1 - k, 2));
        ring.scale.setScalar(Math.max(0.01, r));
        disc.scale.setScalar(Math.max(0.01, r));
        ringMat.opacity = t < 0.7 ? 0.95 : Math.max(0, 0.95 - (t - 0.7) * 1.5);
        disc.material.opacity = ringMat.opacity * 0.18;
        label.position.set(G.player.x, 2.6 + t * 0.9, G.player.z);
        label.material.opacity = Math.min(1, (this.dur - t) * 2);
        if (t < 0.75) {
          for (const b of G.ents.bugs) {
            if (!b.active || done.has(b)) continue;
            if ((b.x - cx) ** 2 + (b.z - cz) ** 2 < (r + 0.4) ** 2) {
              done.add(b);
              G.convertBug(b, 1, 20_000, "bug");
            }
          }
          const a = Math.random() * Math.PI * 2;
          fx.trail(cx + Math.cos(a) * r, 0.3, cz + Math.sin(a) * r, COLORS.green[i3()], 0.5, 0.5);
        }
        return t < this.dur;
      },
      cleanup() {
        ring.removeFromParent();
        disc.removeFromParent();
        ring.geometry.dispose();
        ringMat.dispose();
        disc.geometry.dispose();
        disc.material.dispose();
        disposeSprite(label);
      },
    });
  }

  // ---------- 8. ZZ 复利 ----------
  function compound() {
    const P = G.player;
    const gain = Math.max(120_000, G.money * 0.15);
    G.grant(gain, P.x, P.z, `复利 +${formatMoney(gain)}`);
    G.audio.sfx("gold");
    const g = inScene(new THREE.Group());
    g.position.set(P.x, 0, P.z);
    const green = new THREE.MeshBasicMaterial({ color: 0x3dff8a, transparent: true, toneMapped: false, depthWrite: false });
    const bars = [];
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1, 0.28), green);
      b.position.set(-1.2 + i * 0.6, 0, -0.6);
      g.add(b);
      bars.push(b);
    }
    const shape = new THREE.Shape();
    shape.moveTo(-0.12, 0);
    shape.lineTo(0.12, 0);
    shape.lineTo(0.12, 1.6);
    shape.lineTo(0.4, 1.6);
    shape.lineTo(0, 2.2);
    shape.lineTo(-0.4, 1.6);
    shape.lineTo(-0.12, 1.6);
    const arrow = new THREE.Mesh(new THREE.ShapeGeometry(shape), green);
    arrow.rotation.z = -0.6;
    arrow.position.set(-1.4, 0.2, -0.5);
    g.add(arrow);
    const label = textSprite("+15% 📈", { color: "#7dffb0", glow: "#00ff80", height: 0.7, font: "bold 64px system-ui, sans-serif" });
    g.add(label);
    fx.burst(P.x, 1, P.z, 40, COLORS.green, { speed: 4, up: 7, size: 0.45, life: 0.9, gravity: 2 });
    fx.ring(P.x, P.z, 0x3dff8a, 4, 0.6);
    let t = 0;
    return addEffect({
      dur: 1.5,
      update(dt) {
        t += dt;
        g.position.set(G.player.x, 0, G.player.z);
        const k = Math.min(1, t / 0.6);
        bars.forEach((b, i) => {
          const h = Math.max(0.01, (0.4 + i * 0.45) * Math.min(1, k * 1.5 - i * 0.1));
          b.scale.y = Math.max(0.01, h);
          b.position.y = 1.2 + h / 2;
        });
        arrow.position.y = 1.2 + k * 1.2;
        arrow.scale.setScalar(0.5 + k);
        label.position.y = 3.3 + t * 0.6;
        green.opacity = Math.min(1, (this.dur - t) * 2.5);
        label.material.opacity = green.opacity;
        return t < this.dur;
      },
      cleanup() {
        g.removeFromParent();
        for (const b of bars) b.geometry.dispose();
        arrow.geometry.dispose();
        green.dispose();
        disposeSprite(label);
      },
    });
  }

  // ---------- passives ----------
  function startSleepy() {
    sleepy = 5;
    awake = false;
    G.addBuff("sleepy", "😴", "刚起床…", 5);
    G.ui.toast("刚起床…", "info");
    let zt = 0;
    const zs = [];
    for (let i = 0; i < 3; i++) {
      const z = textSprite("Z", { color: "#bfe3ff", glow: "#3b82f6", height: 0.4 + i * 0.12, font: "bold 64px system-ui, sans-serif" });
      scene.add(z);
      zs.push({ z, t: i * 0.6 });
    }
    addEffect({
      passive: true,
      update(dt) {
        zt += dt;
        for (const o of zs) {
          o.t = (o.t + dt) % 1.8;
          o.z.position.set(G.player.x + 0.4 + o.t * 0.4, 2.0 + o.t * 0.8, G.player.z);
          o.z.material.opacity = sleepy > 0 ? Math.sin((o.t / 1.8) * Math.PI) : 0;
        }
        return sleepy > 0 || zt < 5.5;
      },
      cleanup() {
        for (const o of zs) disposeSprite(o.z);
      },
    });
  }

  const SKILLS = { dunk, subagent, bigpie, contract, tarot, ascend, helloworld, compound };

  function turnToward(h, target, k) {
    let d = target - h;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return h + d * Math.min(1, k);
  }

  // ---------- public ----------
  S.reset = () => {
    for (const e of effects) e.cleanup?.();
    effects = [];
    cat = null;
    if (ghosts) {
      for (const gh of ghosts) {
        gh.g.removeFromParent();
        gh.mat.dispose();
      }
      ghosts = null;
    }
    pie?.removeFromParent();
    G.attract = null;
    G.blockers.length = 0;
    Object.assign(S, { active: false, activeLeft: 0, cooldownLeft: 0, skillLeft: 0, shield: 0, speedMul: 1, pickupMul: 1, incomeMul: 1, comboFloor: 1, invuln: false, hover: 0, lockMove: false, tank: false });
    shieldRecharge = 0;
    sleepy = 0;
    awake = false;
    ascendK = 0;
    world.setAscend(0);
    lastCard = -1;
    ch = null;
  };
  /** Sets up a round for the character (call after S.reset and after the player avatar exists). */
  S.start = (character) => {
    ch = character;
    const p = ch.passive.id;
    S.tank = p === "tank";
    S.comboFloor = p === "silicon" ? 1.5 : 1;
    S.shield = p === "newbie" ? 3 : p === "hardhat" ? 1 : 0;
  };
  /** Passives that begin when play begins (after the countdown). */
  S.begin = () => {
    if (!ch) return;
    if (ch.passive.id === "cat") startCat();
    if (ch.passive.id === "sleepy") startSleepy();
  };
  S.activate = () => {
    if (!ch || S.active || S.cooldownLeft > 0) return false;
    const run = SKILLS[ch.skill.id];
    if (!run) return false;
    S.active = true;
    S.current = run();
    S.activeLeft = S.current.dur ?? 0;
    G.ui.toast(`${ch.skill.icon} ${ch.skill.name}`, "good");
    G.audio.sfx("skill");
    G.player.avatar.squash(0.35);
    G.stats.skills++;
    return true;
  };
  /** Absorbs a bug hit with a shield charge if any. */
  S.absorbHit = () => {
    if (S.shield <= 0) return false;
    S.shield--;
    if (ch.passive.id === "hardhat") shieldRecharge = 15;
    return true;
  };
  S.update = (dt) => {
    // Modifiers are rebuilt every frame; effects may override (dash).
    S.invuln = false;
    S.lockMove = false;
    S.hover = 0; // the dunk effect sets it during its jump
    for (let i = 0; i < effects.length; i++) {
      const e = effects[i];
      if (!e.update(dt)) {
        e.cleanup?.();
        effects.splice(i--, 1);
        if (e === S.current) {
          S.current = null;
          S.active = false;
          S.cooldownLeft = ch.skill.cooldown;
        }
      }
    }
    if (S.active && S.current) S.activeLeft = Math.max(0, S.activeLeft - dt);
    else if (S.cooldownLeft > 0) S.cooldownLeft = Math.max(0, S.cooldownLeft - dt);
    S.skillLeft = S.active ? 1 : ch ? S.cooldownLeft / ch.skill.cooldown : 0;

    // Passives.
    if (ch?.passive.id === "hardhat" && S.shield === 0 && shieldRecharge > 0) {
      shieldRecharge -= dt;
      if (shieldRecharge <= 0) {
        S.shield = 1;
        G.audio.sfx("shield");
        fx.popup("🛡️ 安全帽就绪", G.player.x, 2.4, G.player.z, "skill");
      }
    }
    let speed = 1;
    if (ch?.passive.id === "sleepy") {
      if (sleepy > 0) {
        sleepy -= dt;
        speed *= 0.6;
        if (sleepy <= 0) {
          awake = true;
          G.ui.toast("睡饱了！", "good");
          G.audio.sfx("buff");
          fx.burst(G.player.x, 1.5, G.player.z, 30, COLORS.cyan, { speed: 4, up: 4, size: 0.4, life: 0.6 });
        }
      } else if (awake) speed *= 1.12;
    }
    const asc = G.hasBuff("ascend");
    const fool = G.hasBuff("fool");
    if (asc) speed *= 1.7;
    if (fool) speed *= 1.5;
    S.speedMul = speed;
    S.pickupMul = asc ? 2.2 : 1;
    S.incomeMul = G.hasBuff("sun") ? 2 : 1;
    if (asc || fool) S.invuln = true;
    if (asc) S.hover = 1.5;
    // Ascend world blend + afterimages.
    ascendK += ((asc ? 1 : 0) - ascendK) * (1 - Math.exp(-dt * 6));
    if (ascendK < 0.002) ascendK = 0;
    world.setAscend(ascendK);
    if (ghosts)
      for (const gh of ghosts) {
        if (gh.life <= 0) continue;
        gh.life -= dt;
        gh.mat.opacity = Math.max(0, gh.life / 0.45) * 0.45;
        if (gh.life <= 0) gh.g.visible = false;
      }
  };
  return S;
}
