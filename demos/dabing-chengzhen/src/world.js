// The rooftop terrace at dusk: renderer settings, sky, deck with court markings, parapet + glass railing, string
// lights, planters/tables (circle obstacles), neon sign, skyline and Sky Tower, lights, and the "ascend" neon look.
import * as THREE from "three";
import { getProp, onPropsLoaded, canvasTexture, glowTexture } from "./props.js";

/** Half-extents of the arena; the player is clamped to (hx - 0.8, hz - 0.8). */
export const ARENA = { hx: 17, hz: 13 };
export const LIMIT = { x: ARENA.hx - 0.8, z: ARENA.hz - 0.8 };

export function createWorld(renderer) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoftShadowMap was removed in this three.js; PCF is soft-filtered now

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 600);
  const fogBase = new THREE.Color(0x4a3358);
  const fogAscend = new THREE.Color(0x0b0626);
  scene.fog = new THREE.Fog(fogBase.clone(), 60, 230);

  // ---- sky ----
  const skyUniforms = {
    top: { value: new THREE.Color(0x1d1a4f) },
    mid: { value: new THREE.Color(0x7a4a8f) },
    horizon: { value: new THREE.Color(0xff9a5a) },
    bottom: { value: new THREE.Color(0x2a1d3a) },
    sunDir: { value: new THREE.Vector3(-0.35, 0.05, -1).normalize() },
    uAscend: { value: 0 },
    uTime: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 top, mid, horizon, bottom, sunDir; uniform float uAscend, uTime; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 c = mix(horizon, mid, smoothstep(0.0, 0.22, h));
          c = mix(c, top, smoothstep(0.18, 0.65, h));
          c = mix(c, bottom, smoothstep(0.0, -0.25, h));
          float s = max(dot(d, sunDir), 0.0);
          c += vec3(1.0, 0.55, 0.25) * (pow(s, 6.0) * 0.45 + pow(s, 60.0) * 0.9);
          vec3 a = mix(vec3(0.01, 0.0, 0.05), vec3(0.08, 0.02, 0.2), smoothstep(-0.1, 0.6, h));
          float grid = smoothstep(0.96, 1.0, abs(sin(atan(d.z, d.x) * 24.0))) + smoothstep(0.96, 1.0, abs(sin(h * 40.0 - uTime)));
          a += vec3(0.1, 0.9, 1.0) * grid * 0.35 * smoothstep(-0.05, 0.3, h);
          c = mix(c, a, uAscend);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    }),
  );
  sky.renderOrder = -1;
  scene.add(sky);

  // Environment map from the dusk sky (plus a few warm "lamp" panels) so metals and glossy props read well.
  {
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(sky.geometry, sky.material));
    const lamp = new THREE.MeshBasicMaterial({ color: 0xffd0a0 });
    for (const [x, y, z] of [[60, 40, 0], [-60, 30, 40], [0, 80, 0]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(12, 8, 6), lamp);
      m.position.set(x, y, z);
      envScene.add(m);
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    scene.environmentIntensity = 0.55;
    pmrem.dispose();
  }

  // Stars.
  {
    const n = 260;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const y = 0.25 + Math.random() * 0.75;
      const r = Math.sqrt(1 - y * y);
      pos.set([Math.cos(a) * r * 380, y * 380, Math.sin(a) * r * 380], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85, depthWrite: false })));
  }

  // ---- lights ----
  const hemi = new THREE.HemisphereLight(0xa9a4ff, 0x6a3a3a, 1.25);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffb07a, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  const SUN_OFFSET = new THREE.Vector3(-8, 14, -10);
  sun.position.copy(SUN_OFFSET);
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xb8a8ff, 0.9);
  fill.position.set(5, 8, 12);
  scene.add(fill);

  // ---- the building and deck ----
  const facadeTex = canvasTexture(64, 128, (c) => {
    c.fillStyle = "#151726";
    c.fillRect(0, 0, 64, 128);
    for (let y = 4; y < 128; y += 10)
      for (let x = 4; x < 64; x += 10) {
        const lit = Math.random();
        c.fillStyle = lit > 0.55 ? (lit > 0.85 ? "#9fd0ff" : "#ffcf86") : "#23263a";
        c.fillRect(x, y, 6, 6);
      }
  });
  facadeTex.wrapS = facadeTex.wrapT = THREE.RepeatWrapping;
  const own = new THREE.Mesh(
    new THREE.BoxGeometry(ARENA.hx * 2 + 1.2, 60, ARENA.hz * 2 + 1.2),
    new THREE.MeshStandardMaterial({ color: 0x2a2c3e, emissive: 0xffffff, emissiveMap: facadeTex, emissiveIntensity: 0.6, roughness: 0.9 }),
  );
  own.material.emissiveMap.repeat.set(4, 6);
  own.position.y = -30.05;
  scene.add(own);

  const deckMat = new THREE.MeshStandardMaterial({ map: deckTexture(), roughness: 0.82, metalness: 0 });
  const deckBase = new THREE.Color(0xffffff);
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.hx * 2, ARENA.hz * 2), deckMat);
  deck.rotation.x = -Math.PI / 2;
  deck.receiveShadow = true;
  scene.add(deck);

  // Parapet, glass railing, top rail.
  const concrete = new THREE.MeshStandardMaterial({ color: 0x8c8496, roughness: 0.85 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xa8e6ff, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, depthWrite: false });
  const rail = new THREE.MeshStandardMaterial({ color: 0x2c2f3c, metalness: 0.6, roughness: 0.35 });
  const edgeGlowMat = new THREE.LineBasicMaterial({ color: 0x35e0ff, transparent: true, opacity: 0, toneMapped: false });
  const edgePts = [];
  for (const [w, d, x, z] of [
    [ARENA.hx * 2 + 1.2, 0.6, 0, -ARENA.hz - 0.3],
    [ARENA.hx * 2 + 1.2, 0.6, 0, ARENA.hz + 0.3],
    [0.6, ARENA.hz * 2, -ARENA.hx - 0.3, 0],
    [0.6, ARENA.hz * 2, ARENA.hx + 0.3, 0],
  ]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), concrete);
    wall.position.set(x, 0.25, z);
    wall.receiveShadow = wall.castShadow = true;
    const pane = new THREE.Mesh(new THREE.BoxGeometry(w, 0.95, Math.min(d, 0.05)), glass);
    if (d > w) pane.scale.set(0.05 / w, 1, d / Math.min(d, 0.05));
    pane.position.set(x, 0.98, z);
    const top = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.08) > 1 ? w : 0.08, 0.06, d > 1 ? d : 0.08), rail);
    top.position.set(x, 1.48, z);
    scene.add(wall, pane, top);
    const hw = w > 1 ? w / 2 : 0;
    const hd = d > 1 ? d / 2 : 0;
    edgePts.push(x - hw, 0.52, z - hd, x + hw, 0.52, z + hd, x - hw, 1.5, z - hd, x + hw, 1.5, z + hd);
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
  scene.add(new THREE.LineSegments(edgeGeo, edgeGlowMat));

  // Ascend grid on the floor.
  const grid = new THREE.GridHelper(36, 36, 0x35e0ff, 0x35e0ff);
  grid.material.transparent = true;
  grid.material.opacity = 0;
  grid.material.toneMapped = false;
  grid.material.depthWrite = false;
  grid.position.y = 0.02;
  grid.scale.z = (ARENA.hz * 2) / 36;
  grid.scale.x = (ARENA.hx * 2) / 36;
  grid.visible = false;
  scene.add(grid);

  // ---- string lights around the perimeter ----
  const posts = [];
  const px = ARENA.hx - 0.35;
  const pz = ARENA.hz - 0.35;
  for (const [x, z] of [[-px, -pz], [0, -pz], [px, -pz], [px, 0], [px, pz], [0, pz], [-px, pz], [-px, 0]]) posts.push(new THREE.Vector3(x, 3.4, z));
  const postMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.07, 3.4, 6), rail, posts.length);
  const m4 = new THREE.Matrix4();
  posts.forEach((p, i) => postMesh.setMatrixAt(i, m4.makeTranslation(p.x, 1.7, p.z)));
  postMesh.castShadow = true;
  scene.add(postMesh);
  const PER = 12;
  const bulbCount = posts.length * PER;
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }), bulbCount);
  const wirePts = [];
  const glowPos = new Float32Array(bulbCount * 3);
  let bi = 0;
  const tmp = new THREE.Vector3();
  for (let i = 0; i < posts.length; i++) {
    const a = posts[i];
    const b = posts[(i + 1) % posts.length];
    let prev = a.clone();
    for (let k = 1; k <= PER; k++) {
      const t = k / (PER + 1);
      tmp.lerpVectors(a, b, t);
      tmp.y -= Math.sin(t * Math.PI) * 0.75;
      bulbs.setMatrixAt(bi, m4.makeTranslation(tmp.x, tmp.y - 0.1, tmp.z));
      glowPos.set([tmp.x, tmp.y - 0.1, tmp.z], bi * 3);
      bi++;
      wirePts.push(prev.x, prev.y, prev.z, tmp.x, tmp.y, tmp.z);
      prev = tmp.clone();
    }
    wirePts.push(prev.x, prev.y, prev.z, b.x, b.y, b.z);
  }
  scene.add(bulbs);
  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute("position", new THREE.Float32BufferAttribute(wirePts, 3));
  scene.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x1a1a22 })));
  const glowGeo = new THREE.BufferGeometry();
  glowGeo.setAttribute("position", new THREE.BufferAttribute(glowPos, 3));
  const glowMat = new THREE.PointsMaterial({ color: 0xffa94d, size: 1.1, map: glowTexture(), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  scene.add(new THREE.Points(glowGeo, glowMat));

  // ---- neon sign ----
  const neonTex = canvasTexture(1024, 256, (c) => {
    c.clearRect(0, 0, 1024, 256);
    c.fillStyle = "rgba(14,8,30,0.85)";
    c.beginPath();
    c.roundRect(10, 10, 1004, 236, 40);
    c.fill();
    c.font = "bold 112px 'Arial Rounded MT Bold', system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.shadowBlur = 30;
    c.shadowColor = "#ff4fa8";
    c.fillStyle = "#ffd0ea";
    c.fillText("VIBE CODING", 512, 100);
    c.shadowColor = "#35e0ff";
    c.fillStyle = "#d6fbff";
    c.font = "bold 70px system-ui, sans-serif";
    c.fillText("· CLUB ·", 512, 196);
    c.shadowBlur = 0;
    c.strokeStyle = "#ff4fa8";
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(22, 22, 980, 212, 32);
    c.stroke();
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.75), new THREE.MeshBasicMaterial({ map: neonTex, transparent: true, toneMapped: false, fog: false }));
  sign.position.set(-8.5, 3.1, -ARENA.hz - 0.45);
  scene.add(sign);
  for (const sx of [-3, 3]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.08), rail);
    leg.position.set(-8.5 + sx, 1.2, -ARENA.hz - 0.5);
    scene.add(leg);
  }

  // ---- skyline ----
  {
    const n = 150;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    geo.translate(0, 0.5, 0);
    const winTex = canvasTexture(64, 128, (c) => {
      c.fillStyle = "#000";
      c.fillRect(0, 0, 64, 128);
      for (let y = 3; y < 128; y += 8)
        for (let x = 3; x < 64; x += 8) {
          const r = Math.random();
          if (r > 0.6) {
            c.fillStyle = r > 0.92 ? "#a8d8ff" : "#ffc878";
            c.fillRect(x, y, 4, 4);
          }
        }
    });
    winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
    winTex.repeat.set(2, 3);
    const mat = new THREE.MeshStandardMaterial({ color: 0x1c1d33, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: 0.9, roughness: 0.9 });
    const city = new THREE.InstancedMesh(geo, mat, n);
    const col = new THREE.Color();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 45 + Math.pow(Math.random(), 0.7) * 130;
      const far = (r - 45) / 130;
      const topY = -38 + Math.random() * 22 + far * 48 + (far > 0.3 && Math.random() < 0.1 ? 20 : 0);
      p.set(Math.cos(a) * r, -70, Math.sin(a) * r * 0.9);
      s.set(6 + Math.random() * 12, topY + 70, 6 + Math.random() * 12);
      q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, Math.random() * Math.PI);
      city.setMatrixAt(i, m4.compose(p, q, s));
      city.setColorAt(i, col.setHSL(0.68 + Math.random() * 0.08, 0.3, 0.1 + Math.random() * 0.08));
    }
    scene.add(city);
  }
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshBasicMaterial({ color: 0x1a1426 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -70;
  scene.add(ground);

  // ---- props (rebuilt when props.glb arrives) ----
  /** Circle obstacles {x, z, r} that block the player and Bugs. */
  const obstacles = [
    { x: -14.2, z: 9.8, r: 1.05, prop: "Planter" },
    { x: 14.2, z: 9.8, r: 1.05, prop: "Planter" },
    { x: -14.2, z: -9.6, r: 1.05, prop: "Planter" },
    { x: 14.2, z: -9.6, r: 1.05, prop: "Planter" },
    { x: -11.5, z: 1.5, r: 0.85, prop: "Table" },
    { x: 11.5, z: -2, r: 0.85, prop: "Table" },
    { x: 0, z: -13.1, r: 0.5, prop: null },
  ];
  const tableTop = new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 0.5 });
  const decor = new THREE.Group();
  scene.add(decor);
  let tower = null;
  function buildProps() {
    decor.clear();
    for (const o of obstacles) {
      if (o.prop === "Planter") {
        const p = getProp("Planter");
        p.position.set(o.x, 0, o.z);
        if (p.userData.glb) p.scale.setScalar(1.6);
        p.rotation.y = o.x * 0.3;
        decor.add(p);
      } else if (o.prop === "Table") {
        const t = new THREE.Group();
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.06, 24), tableTop);
        top.position.y = 0.9;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.25, 0.9, 10), rail);
        leg.position.y = 0.45;
        top.castShadow = leg.castShadow = true;
        top.receiveShadow = true;
        const lap = getProp("Laptop");
        lap.position.set(0, 0.93, 0.05);
        lap.rotation.y = o.x > 0 ? -2.2 : 2.2;
        t.add(top, leg, lap);
        t.position.set(o.x, 0, o.z);
        decor.add(t);
      }
    }
    const hoop = getProp("Hoop");
    hoop.position.set(0, 0, -ARENA.hz + 0.55);
    decor.add(hoop);
    tower = getProp("SkyTower");
    tower.scale.setScalar(2.2);
    tower.position.set(-30, -28, -95);
    tower.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = false;
    });
    decor.add(tower);
  }
  buildProps();
  onPropsLoaded(buildProps);

  let ascend = 0;
  const hemiBase = hemi.intensity;

  return {
    scene,
    camera,
    sun,
    obstacles,
    /** Pushes a circle at p {x, z} out of obstacles and inside the arena. Returns true if it touched something. */
    resolve(p, r, clampToArena = true) {
      let hit = false;
      for (const o of obstacles) {
        const dx = p.x - o.x;
        const dz = p.z - o.z;
        const min = o.r + r;
        const d2 = dx * dx + dz * dz;
        if (d2 < min * min) {
          const d = Math.sqrt(d2) || 0.001;
          p.x = o.x + (dx / d) * min;
          p.z = o.z + (dz / d) * min;
          hit = true;
        }
      }
      if (clampToArena) {
        const lx = ARENA.hx - 0.4 - r;
        const lz = ARENA.hz - 0.4 - r;
        if (p.x < -lx || p.x > lx || p.z < -lz || p.z > lz) hit = true;
        p.x = Math.max(-lx, Math.min(lx, p.x));
        p.z = Math.max(-lz, Math.min(lz, p.z));
      }
      return hit;
    },
    /** True if a point is free (inside the arena by `margin` and clear of obstacles by `pad`). */
    isFree(x, z, margin = 1.2, pad = 0.6) {
      if (Math.abs(x) > ARENA.hx - margin || Math.abs(z) > ARENA.hz - margin) return false;
      for (const o of obstacles) if ((x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + pad) ** 2) return false;
      return true;
    },
    /** 0..1 blend into 汤圆's higher-dimension neon look. */
    setAscend(k) {
      ascend = k;
      skyUniforms.uAscend.value = k;
      grid.visible = k > 0.01;
      grid.material.opacity = k * 0.85;
      edgeGlowMat.opacity = k;
      scene.fog.color.lerpColors(fogBase, fogAscend, k);
      deckMat.color.copy(deckBase).multiplyScalar(1 - k * 0.7);
      hemi.intensity = hemiBase * (1 - k * 0.5);
      sun.intensity = 2.6 * (1 - k * 0.6);
    },
    /** Moves the shadow camera with the focus point; animates small things. */
    update(dt, fx, fz, time) {
      sun.target.position.set(fx, 0, fz);
      sun.position.set(fx + SUN_OFFSET.x, SUN_OFFSET.y, fz + SUN_OFFSET.z);
      skyUniforms.uTime.value = time;
      glowMat.opacity = 0.62 + Math.sin(time * 2.1) * 0.06;
      if (ascend > 0) grid.position.y = 0.02;
    },
  };
}

/** Warm wooden deck with painted lines: border, half basketball court at -Z, half-court line and a big 「大饼成真」. */
function deckTexture() {
  const PX = 48;
  const W = ARENA.hx * 2 * PX;
  const H = ARENA.hz * 2 * PX;
  const tex = canvasTexture(W, H, (c) => {
    const X = (x) => (x + ARENA.hx) * PX;
    const Z = (z) => (z + ARENA.hz) * PX;
    const tones = ["#7a543b", "#6f4b35", "#83593d", "#6a4632", "#77503a"];
    const plank = 0.32 * PX;
    for (let y = 0, row = 0; y < H; y += plank, row++) {
      let x = -((row * 37) % 150);
      while (x < W) {
        const len = (2.2 + ((row * 13 + x) % 5) * 0.6) * PX;
        c.fillStyle = tones[(row * 7 + Math.floor(x / 50)) % tones.length];
        c.fillRect(x, y, len, plank);
        c.fillStyle = "rgba(20,10,5,0.45)";
        c.fillRect(x, y, 2, plank);
        x += len;
      }
      c.fillStyle = "rgba(20,10,5,0.5)";
      c.fillRect(0, y, W, 2);
    }
    // Soft vignette toward the edges.
    const v = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.6);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(10,0,20,0.35)");
    c.fillStyle = v;
    c.fillRect(0, 0, W, H);

    const line = (w = 0.09) => {
      c.strokeStyle = "rgba(255,248,235,0.85)";
      c.lineWidth = w * PX;
    };
    // Paint (key).
    const basket = -ARENA.hz + 1.6;
    c.fillStyle = "rgba(139,92,246,0.42)";
    c.fillRect(X(-2.45), Z(-ARENA.hz), 4.9 * PX, 5.8 * PX);
    line();
    c.strokeRect(X(-2.45), Z(-ARENA.hz), 4.9 * PX, 5.8 * PX);
    c.beginPath();
    c.arc(X(0), Z(-ARENA.hz + 5.8), 1.8 * PX, 0, Math.PI * 2);
    c.stroke();
    // Three-point line.
    c.beginPath();
    c.moveTo(X(-6.6), Z(-ARENA.hz));
    c.lineTo(X(-6.6), Z(basket));
    c.arc(X(0), Z(basket), 6.6 * PX, Math.PI, 0, true);
    c.lineTo(X(6.6), Z(-ARENA.hz));
    c.stroke();
    // Half-court line and centre circle.
    c.beginPath();
    c.moveTo(X(-ARENA.hx + 0.6), Z(1.5));
    c.lineTo(X(ARENA.hx - 0.6), Z(1.5));
    c.stroke();
    c.beginPath();
    c.arc(X(0), Z(1.5), 1.8 * PX, 0, Math.PI * 2);
    c.stroke();
    // Border.
    line(0.12);
    c.strokeRect(X(-ARENA.hx + 0.6), Z(-ARENA.hz + 0.6), (ARENA.hx * 2 - 1.2) * PX, (ARENA.hz * 2 - 1.2) * PX);
    // Big floor title.
    c.fillStyle = "rgba(255,214,120,0.16)";
    c.font = `900 ${3.2 * PX}px system-ui, 'PingFang SC', sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("大饼成真", X(0), Z(7.2));
    c.font = `800 ${1.1 * PX}px system-ui, sans-serif`;
    c.fillText("$5,000,000 NZD", X(0), Z(9.9));
  });
  tex.anisotropy = 8;
  return tex;
}
