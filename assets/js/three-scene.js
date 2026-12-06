/* =========================================================
   AURELLE – three-scene.js
   "The Floating Atelier": procedurally modelled hair accessories
   (claw clips, satin scrunchie, pearl pins, bow, crystal comb,
   flower clip, butterfly clip, hair stick), satin ribbons,
   pearls and golden dust. One shared renderer.
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const A = (window.AURELLE = window.AURELLE || {});
const canvas = document.getElementById('heroCanvas');
const hero = document.querySelector('.hero');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const V3 = THREE.Vector3;

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (_) { return false; }
}

if (!canvas || !webglAvailable()) {
  document.documentElement.classList.add('no-webgl');
} else {
  try { init(); } catch (err) {
    console.warn('[AURELLE] 3D scene disabled:', err);
    document.documentElement.classList.add('no-webgl');
    canvas.remove();
  }
}

/* ======================================================= */
function init() {
  const isMobile = () => innerWidth <= 768;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile(), alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x1c120d, 12, 32);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  pmrem.dispose();

  /* ---------- lights: champagne key, blush rim ---------- */
  scene.add(new THREE.HemisphereLight(0xffe9cc, 0x2a160e, 0.55));
  const key = new THREE.DirectionalLight(0xffd6a0, 2.6); key.position.set(5, 6, 7); scene.add(key);
  const rim = new THREE.DirectionalLight(0xe8b8b3, 1.8); rim.position.set(-7, 2, -4); scene.add(rim);
  const warm = new THREE.PointLight(0xd6b477, 40, 22, 2); warm.position.set(3, 0, 5); scene.add(warm);

  /* ---------- procedural textures ---------- */
  const tex = (draw, size = 512) => {
    const c = document.createElement('canvas'); c.width = c.height = size;
    draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy ? Math.min(4, renderer.capabilities.getMaxAnisotropy()) : 1;
    return t;
  };
  const blob = (x, cx, cy, r, rgb, a) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
  };
  const marbleMap = tex((x, s) => {
    x.fillStyle = '#efe2cc'; x.fillRect(0, 0, s, s);
    x.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      x.strokeStyle = Math.random() > .5 ? 'rgba(214,190,150,.35)' : 'rgba(255,250,240,.6)';
      x.lineWidth = 4 + Math.random() * 18;
      x.beginPath(); x.moveTo(Math.random() * s, 0);
      x.bezierCurveTo(Math.random() * s, s * .3, Math.random() * s, s * .7, Math.random() * s, s); x.stroke();
    }
    for (let i = 0; i < 30; i++) blob(x, Math.random() * s, Math.random() * s, 20 + Math.random() * 60, '255,252,245', .4);
  });
  const dotSprite = tex((x, s) => {
    const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,244,220,1)'); g.addColorStop(.25, 'rgba(240,206,140,.6)'); g.addColorStop(1, 'rgba(214,180,119,0)');
    x.fillStyle = g; x.fillRect(0, 0, s, s);
  }, 64);

  /* ---------- materials ---------- */
  const M = {
    gold: new THREE.MeshPhysicalMaterial({ color: 0xdcb36e, metalness: 1, roughness: 0.17, clearcoat: 0.4, clearcoatRoughness: 0.1 }),
    pearl: new THREE.MeshPhysicalMaterial({ color: 0xf7efe3, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color(0xffd9e0), iridescence: 0.55, iridescenceIOR: 1.3 }),
    satin: new THREE.MeshPhysicalMaterial({ color: 0xd8968a, roughness: 0.36, metalness: 0.05, sheen: 1, sheenRoughness: 0.3, sheenColor: new THREE.Color(0xffd6cc), clearcoat: 0.25, clearcoatRoughness: 0.4 }),
    marble: new THREE.MeshPhysicalMaterial({ map: marbleMap, roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 }),
    crystal: new THREE.MeshPhysicalMaterial({ color: 0xfaf6ff, metalness: 0.85, roughness: 0.02, flatShading: true, clearcoat: 1, envMapIntensity: 2.2 }),
    petal: new THREE.MeshPhysicalMaterial({ color: 0xf3e5cc, roughness: 0.42, sheen: 0.9, sheenColor: new THREE.Color(0xfff1d6), clearcoat: 0.3, clearcoatRoughness: 0.3 }),
    blush: new THREE.MeshPhysicalMaterial({ color: 0xe6a79c, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.88, side: THREE.DoubleSide, iridescence: 0.4 }),
  };

  /* ---------- geometry helpers ---------- */
  const pearlGeo = new THREE.SphereGeometry(1, 32, 20);
  const crystalGeo = new THREE.OctahedronGeometry(1, 0);
  const prep = (geo, m) => { if (m) geo.applyMatrix4(m); return geo.index ? geo.toNonIndexed() : geo; };
  const mat4 = (pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) =>
    new THREE.Matrix4().compose(new V3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new V3(...scl));
  const merged = (list) => mergeGeometries(list.map(([g, m]) => prep(g, m)));
  const mesh = (geo, mat, pos, rot, scl) => {
    const m = new THREE.Mesh(geo, mat);
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    if (scl) (typeof scl === 'number' ? m.scale.setScalar(scl) : m.scale.set(...scl));
    return m;
  };
  const pearl = (r, pos) => mesh(pearlGeo, M.pearl, pos, null, r);
  const roundedRect = (w, h, r, PathType = THREE.Shape) => {
    const s = new PathType(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };

  /* ---------- 2. satin scrunchie with real folds ---------- */
  function makeScrunchie() {
    const R = 1.05, geo = new THREE.TorusGeometry(R, .46, 56, 220);
    const p = geo.attributes.position, v = new V3(), c = new V3(), d = new V3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const u = Math.atan2(v.y, v.x);
      c.set(Math.cos(u) * R, Math.sin(u) * R, 0);
      d.copy(v).sub(c);
      const radial = d.x * Math.cos(u) + d.y * Math.sin(u);
      const w = Math.atan2(d.z, radial);
      const f = 1 + .2 * Math.sin(u * 26 + Math.sin(w) * .9) + .07 * Math.sin(u * 11 + w * 3) + .04 * Math.sin(w * 5 + u * 7);
      d.multiplyScalar(f); d.z *= .82;
      v.copy(c).add(d);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const g = new THREE.Group(); g.add(mesh(geo, M.satin));
    return g;
  }

  /* ---------- 3. pearl slide hair pin ---------- */
  function makePearlPin() {
    const g = new THREE.Group();
    g.add(mesh(new RoundedBoxGeometry(3.6, .09, .16, 2, .04), M.gold));
    g.add(mesh(new RoundedBoxGeometry(3.3, .06, .1, 2, .03), M.gold, [.12, -.17, -.02], [0, 0, .025]));
    for (let i = 0; i < 13; i++) g.add(pearl(.135, [-1.56 + i * .26, .19, 0]));
    return g;
  }

  /* ---------- 4. pearl floral barrette ---------- */
  function makeFloral() {
    const g = new THREE.Group();
    g.add(mesh(new RoundedBoxGeometry(2.9, .12, .14, 2, .05), M.gold));
    [-.75, .8].forEach((fx, k) => {
      g.add(pearl(.17, [fx, .18, .12]));
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + k; g.add(pearl(.13, [fx + Math.cos(a) * .3, .18 + Math.sin(a) * .3, .06])); }
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + .4 + k;
        g.add(mesh(crystalGeo, M.crystal, [fx + Math.cos(a) * .62, .18 + Math.sin(a) * .5, 0], [0, 0, a], [.24, .09, .07]));
      }
    });
    g.add(pearl(.09, [0, .26, .05])); g.add(pearl(.07, [1.35, .1, .05])); g.add(pearl(.07, [-1.35, .12, .05]));
    return g;
  }

  /* ---------- 5. golden bow ---------- */
  function makeBow() {
    const loop = new THREE.Curve();
    loop.getPoint = (t, out = new V3()) => { const a = t * Math.PI * 2; return out.set(1.35 * Math.sin(a), .72 * Math.sin(2 * a), .18 * Math.sin(a) * Math.cos(a)); };
    const loopGeo = new THREE.TubeGeometry(loop, 240, .1, 12, true); loopGeo.scale(1, 1, .38);
    const tail = (s) => {
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(0, 0, 0), new V3(.38 * s, -.62, .1), new V3(.58 * s, -1.25, 0), new V3(.5 * s, -1.62, -.06)]), 60, .095, 12, false);
      geo.scale(1, 1, .38); return geo;
    };
    const g = new THREE.Group();
    g.add(mesh(loopGeo, M.gold)); g.add(mesh(tail(-1), M.gold)); g.add(mesh(tail(1), M.gold));
    g.add(mesh(new THREE.CapsuleGeometry(.17, .22, 8, 16), M.gold, [0, 0, .02], null, [1, 1, .7]));
    return g;
  }

  /* ---------- 6. crystal garden hair comb ---------- */
  function makeComb() {
    const g = new THREE.Group();
    const spine = new THREE.CatmullRomCurve3([new V3(-1.75, 0, 0), new V3(0, .16, 0), new V3(1.75, 0, 0)]);
    const parts = [[new THREE.TubeGeometry(spine, 40, .075, 10, false)]];
    for (let i = 0; i < 14; i++) {
      const t = i / 13, p = spine.getPoint(t * .92 + .04);
      parts.push([new THREE.CylinderGeometry(.034, .018, 1.55, 8), mat4([p.x, p.y - .78, 0])]);
    }
    const vine = new THREE.CatmullRomCurve3([new V3(-1.8, .1, .1), new V3(-1, .5, .14), new V3(-.2, .3, .16), new V3(.6, .6, .14), new V3(1.5, .25, .1), new V3(1.95, .45, .06)]);
    parts.push([new THREE.TubeGeometry(vine, 80, .035, 8, false)]);
    g.add(mesh(merged(parts), M.gold));
    for (let i = 0; i < 16; i++) {
      const t = i / 15, p = vine.getPoint(t), side = i % 2 ? 1 : -1;
      g.add(mesh(crystalGeo, M.crystal, [p.x + .05 * side, p.y + .2 * side, p.z + .05], [Math.random(), Math.random(), side * .9 + Math.random() * .4], [.26, .1, .08]));
      if (i % 2 === 0) g.add(pearl(.07 + Math.random() * .06, [p.x, p.y + .02, p.z + .12]));
    }
    [[-1.1, .55], [.25, .45], [1.2, .5]].forEach(([x, y]) => {
      g.add(pearl(.12, [x, y, .24]));
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.add(mesh(crystalGeo, M.crystal, [x + Math.cos(a) * .22, y + Math.sin(a) * .22, .2], [0, 0, a], [.17, .07, .06])); }
    });
    return g;
  }

  /* ---------- 7. ivory flower clip ---------- */
  function makeFlower() {
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const pivot = new THREE.Group(); pivot.rotation.z = i / 5 * Math.PI * 2;
      pivot.add(mesh(pearlGeo, M.petal, [.55, 0, .05], [0, -.45, 0], [.62, .36, .1]));
      g.add(pivot);
    }
    g.add(pearl(.11, [0, 0, .2]));
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; g.add(pearl(.075, [Math.cos(a) * .16, Math.sin(a) * .16, .16])); }
    g.add(mesh(new RoundedBoxGeometry(1.7, .14, .08, 2, .03), M.gold, [0, -.05, -.18]));
    return g;
  }

  /* ---------- 8. ivory marble rectangle claw ---------- */
  function makeRectClaw() {
    const shape = roundedRect(2.0, 1.25, .38);
    shape.holes.push(roundedRect(1.15, .5, .2, THREE.Path));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: .2, bevelEnabled: true, bevelThickness: .07, bevelSize: .07, bevelSegments: 5, curveSegments: 20 });
    geo.center();
    const g = new THREE.Group();
    g.add(mesh(geo, M.marble, [0, .05, .26], [-.38, 0, 0]));
    g.add(mesh(geo, M.marble, [0, -.05, -.26], [.38, 0, 0]));
    g.add(mesh(new THREE.CylinderGeometry(.07, .07, 1.7, 12), M.gold, [0, .62, 0], [0, 0, Math.PI / 2]));
    return g;
  }

  /* ---------- 9. pearl-topped hair stick ---------- */
  function makeStick() {
    const g = new THREE.Group();
    g.add(mesh(new THREE.CylinderGeometry(.075, .028, 3.6, 18), M.gold));
    g.add(pearl(.24, [0, 1.98, 0]));
    g.add(mesh(new THREE.TorusGeometry(.12, .035, 10, 24), M.gold, [0, 1.78, 0], [Math.PI / 2, 0, 0]));
    g.add(pearl(.1, [0, 2.3, 0]));
    return g;
  }

  /* ---------- 10. butterfly clip ---------- */
  function makeButterfly() {
    const up = new THREE.Shape(); up.moveTo(0, 0); up.bezierCurveTo(.25, .95, 1.35, 1.25, 1.25, .42); up.bezierCurveTo(1.2, .1, .6, -.02, 0, 0);
    const lo = new THREE.Shape(); lo.moveTo(0, 0); lo.bezierCurveTo(.65, -.08, 1.05, -.45, .82, -.85); lo.bezierCurveTo(.6, -1.05, .12, -.62, 0, 0);
    const opts = { depth: .05, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 3, curveSegments: 24 };
    const wingGeo = mergeGeometries([prep(new THREE.ExtrudeGeometry(up, opts)), prep(new THREE.ExtrudeGeometry(lo, opts))]);
    const g = new THREE.Group();
    const r = mesh(wingGeo, M.blush, [.04, 0, 0], [0, -.35, 0]);
    const l = mesh(wingGeo, M.blush, [-.04, 0, 0], [0, .35, 0], [-1, 1, 1]);
    g.add(r, l);
    g.add(mesh(new THREE.CapsuleGeometry(.08, .9, 6, 12), M.gold, [0, 0, .05]));
    g.add(pearl(.08, [0, .55, .1]));
    return g;
  }

  /* ---------- assemble ---------- */
  const root = new THREE.Group(); scene.add(root);
  // [desktop x,y,z,scale] , [mobile x,y,z,scale]
  const defs = [
    { make: makeScrunchie, d: [6.3, 2.5, -1.6, .95], m: [1.6, 4.3, -2, .55], rot: [.6, .4, 0] },
    { make: makePearlPin,  d: [2.3, -2.6, 1.3, .92], m: [-.9, 1.25, 1, .55], rot: [.2, .3, -.35] },
    { make: makeFloral,    d: [4.9, -.35, 2.1, .85], m: [1.4, 1.5, 1.2, .52], rot: [.25, -.3, .3] },
    { make: makeBow,       d: [7.1, -1.6, -.6, .9],  m: [2.0, 2.6, -1, .5],  rot: [.1, -.4, -.15] },
    { make: makeComb,      d: [5.5, -3.3, -1.8, .92], m: [-1.6, 3.8, -3, .52], rot: [.35, .2, .2] },
    { make: makeFlower,    d: [.7, 3.15, -3.2, .95], m: [-1.8, 2.5, -1, .52], rot: [.3, .4, 0] },
    { make: makeRectClaw,  d: [-6.9, 3.1, -6.5, .95], m: [2.4, .6, -4, .5],  rot: [.4, .6, .2] },
    { make: makeStick,     d: [-5.4, -3.2, -5.2, .9], m: [-2.4, .4, -4, .55], rot: [.2, 0, .9] },
    { make: makeButterfly, d: [-.6, -3.7, -2.4, .85], m: [.2, 5.0, -4, .45], rot: [.3, .3, .15] },
  ];
  const items = defs.map((def, i) => {
    const obj = def.make();
    const pivot = new THREE.Group(); pivot.add(obj); root.add(pivot);
    obj.rotation.set(...def.rot);
    return {
      def, pivot, obj,
      base: new V3(), scale: 1,
      off: new V3(), vel: new V3(),
      phase: Math.random() * Math.PI * 2,
      spin: new V3((Math.random() - .5) * .25, (Math.random() - .5) * .45 + .15, (Math.random() - .5) * .15),
      intro: reduced ? 1 : 0,
      extraSpin: 0,
    };
  });

  /* ---------- satin ribbons ---------- */
  const ribbons = [
    { color: 0xe3a89c, sheen: 0xffd8cf, w: 1.05, len: 30, amp: 1.5, phase: 0, pos: [1, -.6, -2.2], rz: -.32, op: .5 },
    { color: 0xd6b477, sheen: 0xfff0cc, w: .7, len: 30, amp: 1.1, phase: 2.1, pos: [2, 1.4, -4.2], rz: .18, op: .42 },
    { color: 0xf0cfc4, sheen: 0xffffff, w: .55, len: 28, amp: 1.3, phase: 4.2, pos: [-1, -2.6, -1], rz: -.08, op: .35 },
  ].map((r) => {
    const segs = innerWidth <= 768 ? 120 : 220;
    const geo = new THREE.PlaneGeometry(r.len, r.w, segs, 1);
    const mat = new THREE.MeshPhysicalMaterial({ color: r.color, roughness: .32, metalness: .15, sheen: 1, sheenRoughness: .3, sheenColor: new THREE.Color(r.sheen), side: THREE.DoubleSide, transparent: true, opacity: r.op, depthWrite: false, clearcoat: .4 });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...r.pos); m.rotation.z = r.rz;
    scene.add(m);
    const basePos = Float32Array.from(geo.attributes.position.array);
    return { ...r, mesh: m, geo, basePos };
  });
  const updateRibbons = (t) => {
    for (const r of ribbons) {
      const p = r.geo.attributes.position, b = r.basePos;
      for (let i = 0; i < p.count; i++) {
        const x = b[i * 3], yo = b[i * 3 + 1];
        const ang = x * .2 + t * .35 + r.phase;
        const cy = Math.sin(x * .22 + t * .5 + r.phase) * r.amp + Math.sin(x * .07 + t * .22) * .8;
        const cz = Math.cos(x * .17 + t * .4 + r.phase) * 1.7;
        p.setXYZ(i, x, cy + Math.cos(ang) * yo, cz + Math.sin(ang) * yo);
      }
      p.needsUpdate = true;
      r.geo.computeVertexNormals();
    }
  };

  /* ---------- golden dust ---------- */
  const DUST = innerWidth <= 768 ? 260 : 650;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST * 3), dustSpd = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - .5) * 26; dustPos[i * 3 + 1] = (Math.random() - .5) * 16; dustPos[i * 3 + 2] = -12 + Math.random() * 16;
    dustSpd[i] = .1 + Math.random() * .35;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: .12, map: dotSprite, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xf0d29a, sizeAttenuation: true, opacity: .85 }));
  scene.add(dust);

  /* ---------- floating pearls (instanced) ---------- */
  const PN = innerWidth <= 768 ? 16 : 34;
  const pearls = new THREE.InstancedMesh(pearlGeo, M.pearl, PN);
  const pearlData = Array.from({ length: PN }, () => ({ p: new V3((Math.random() - .3) * 18, (Math.random() - .5) * 10, -8 + Math.random() * 10), s: .05 + Math.random() * .16, ph: Math.random() * 6.28, sp: .3 + Math.random() * .6 }));
  scene.add(pearls);
  const dummy = new THREE.Object3D();

  /* ---------- click burst (pearls + dust) ---------- */
  const burstPool = Array.from({ length: 36 }, () => { const m = pearl(.1, [0, 0, 0]); m.visible = false; scene.add(m); return { m, v: new V3(), life: 0, s: .1 }; });
  const raycaster = new THREE.Raycaster(), plane = new THREE.Plane(new V3(0, 0, 1), -1), hit = new V3();
  function burstAt(nx, ny) {
    raycaster.setFromCamera({ x: nx, y: ny }, camera);
    if (!raycaster.ray.intersectPlane(plane, hit)) return;
    let n = 0;
    for (const b of burstPool) {
      if (b.life > 0) continue;
      b.m.position.copy(hit); b.m.visible = true;
      b.v.set((Math.random() - .5), Math.random() * .8 + .2, (Math.random() - .5)).normalize().multiplyScalar(3 + Math.random() * 4);
      b.life = 1; b.s = .05 + Math.random() * .11;
      if (++n >= 14) break;
    }
    items.forEach((it) => { it.extraSpin += 2.5; });
  }

  /* ---------- layout ---------- */
  let aspect = 1, mobileLayout = false;
  function layout() {
    const w = hero.clientWidth, h = hero.clientHeight;
    aspect = w / h;
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    camera.fov = aspect < 1 ? 45 : 35;
    camera.updateProjectionMatrix();
    mobileLayout = aspect < 1;
    items.forEach((it) => {
      const L = mobileLayout ? it.def.m : it.def.d;
      it.base.set(L[0], L[1], L[2]);
      it.scale = L[3];
    });
  }
  layout();
  addEventListener('resize', () => { layout(); if (!running) tick(0); });

  /* ---------- input ---------- */
  const pointer = { x: 0, y: 0, active: false };
  const cam = { x: 0, y: 0 };
  if (!reduced) {
    addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      if (e.clientY > r.bottom) { pointer.active = false; return; }
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointer.active = e.pointerType === 'mouse';
    }, { passive: true });
    hero.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      const r = hero.getBoundingClientRect();
      burstAt(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    });
    hero.addEventListener('pointerleave', () => (pointer.active = false));
  }

  /* ---------- intro ---------- */
  const startIntro = () => {
    if (reduced) return;
    items.forEach((it, i) => {
      if (window.gsap) gsap.to(it, { intro: 1, duration: 2.4, delay: .1 + i * .09, ease: 'expo.out' });
      else it.intro = 1;
    });
  };
  if (A.ready) startIntro(); else addEventListener('aurelle:ready', startIntro, { once: true });

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  const tmp = new V3();
  let running = false, visible = true, t = 0;

  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    tick(Math.min(clock.getDelta(), .05));
  }

  function tick(dt) {
    t += dt;
    const vel = Math.min(Math.abs(A.scrollVelocity || 0), 60);
    const boost = 1 + vel * .05;
    const prog = A.heroProgress || 0;

    // camera parallax
    cam.x += ((pointer.x || 0) * .9 - cam.x) * .04;
    cam.y += ((pointer.y || 0) * .55 - cam.y) * .04;
    camera.position.set(cam.x, cam.y, 14);
    camera.lookAt(mobileLayout ? 0 : 1.2, mobileLayout ? 1.2 : 0, 0);

    root.position.y = prog * (mobileLayout ? 5 : 7);
    root.rotation.y = prog * .25;

    items.forEach((it) => {
      // float
      const fy = Math.sin(t * .8 + it.phase) * .22, fx = Math.cos(t * .55 + it.phase) * .12;
      // cursor repulsion (screen-space)
      if (pointer.active) {
        tmp.copy(it.pivot.position).add(root.position).project(camera);
        const dx = (tmp.x - pointer.x) * aspect, dy = tmp.y - pointer.y;
        const dist = Math.hypot(dx, dy), R = .42;
        if (dist < R && dist > 1e-4) {
          const f = (1 - dist / R) * 26 * dt;
          it.vel.x += (dx / dist) * f; it.vel.y += (dy / dist) * f;
          it.extraSpin += f * .6;
        }
      }
      // spring back
      it.vel.addScaledVector(it.off, -5 * dt);
      it.vel.multiplyScalar(1 - 3.2 * dt);
      it.off.addScaledVector(it.vel, dt * 3);

      const k = it.intro;
      it.pivot.position.set(it.base.x + fx + it.off.x, it.base.y + fy + it.off.y - (1 - k) * 3, it.base.z + it.off.z - (1 - k) * 22);
      it.pivot.scale.setScalar(Math.max(.0001, it.scale * (.2 + .8 * k)));
      it.extraSpin *= .96;
      const sp = boost + it.extraSpin;
      it.obj.rotation.x += it.spin.x * dt * sp;
      it.obj.rotation.y += it.spin.y * dt * sp;
      it.obj.rotation.z = it.def.rot[2] + Math.sin(t * .5 + it.phase) * .15;
    });

    updateRibbons(t);

    // dust drift
    const dp = dustGeo.attributes.position;
    for (let i = 0; i < DUST; i++) {
      let y = dp.getY(i) + dustSpd[i] * dt * (1 + vel * .04);
      if (y > 8) y = -8;
      dp.setY(i, y);
      dp.setX(i, dp.getX(i) + Math.sin(t * .3 + i) * .002);
    }
    dp.needsUpdate = true;
    dust.rotation.y = cam.x * .05;

    // instanced pearls
    pearlData.forEach((d, i) => {
      dummy.position.set(d.p.x + Math.sin(t * d.sp + d.ph) * .3, d.p.y + Math.sin(t * d.sp * .8 + d.ph) * .5 + prog * 4, d.p.z);
      dummy.scale.setScalar(d.s);
      dummy.updateMatrix();
      pearls.setMatrixAt(i, dummy.matrix);
    });
    pearls.instanceMatrix.needsUpdate = true;

    // burst
    for (const b of burstPool) {
      if (b.life <= 0) continue;
      b.life -= dt * .9;
      b.v.y -= 5.5 * dt;
      b.m.position.addScaledVector(b.v, dt);
      b.m.scale.setScalar(Math.max(.0001, b.s * Math.min(1, b.life * 1.6)));
      if (b.life <= 0) b.m.visible = false;
    }

    warm.position.x = 3 + Math.sin(t * .4) * 2;
    renderer.render(scene, camera);
  }

  const start = () => { if (running || reduced) return; running = true; clock.getDelta(); frame(); };
  const stop = () => { running = false; };
  const sync = () => (visible && !document.hidden ? start() : stop());

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', sync);

  // first frame immediately (positions, ribbons, instanced pearls) so the canvas is never empty
  tick(0);
  if (!reduced) sync();

  canvas.classList.add('is-ready');
}
