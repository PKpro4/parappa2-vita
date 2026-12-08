/* PaRappa 2 Decomp: Vita effort.
   A field of glowing monoliths grows out of a dark grid, PS2 start-up style. Five of them are
   information towers: click one to open its panel. All copy lives in SECTIONS below; the
   numbers come from progress.json (regenerate with tools/make_progress.py). */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isNarrow = () => innerWidth <= 760;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
const easeIO = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

/* ------------------------------------------------------------------ content */

const REPO = 'https://github.com/parappadev/parappa2';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const code = txt => `<pre><code>${esc(txt)}</code><button type="button" class="copy">Copy</button></pre>`;

const REL = 'https://github.com/PKpro4/parappa2-vita/releases/latest';

const INSTALL = `1. Install the VPK with VitaShell (Install from ux0:Homebrew).
2. Install libshacccg.suprx once if you have not yet (needed for the GPU renderer;
   without it the game falls back to a much slower software renderer).
3. Copy your own game files from the disc to  ux0:data/parappa2/ :
   SCPS_150.17, TAPCTRL.IRX, WAVE2PS2.IRX and the data folders of the disc.
4. Start "PaRappa 2". The launcher opens: Play, or Settings.`;

const PERF = [
  { name: 'Menus and map', v: 60, t: '60 fps' },
  { name: 'Title and loading', v: 60, t: '30-60 fps' },
  { name: 'Gameplay stages', v: 95, t: 'mostly 60 fps' },
  { name: 'Intro cutscenes', v: 45, t: '20-30 fps' }
];

const SHOT = (f, c) => `<figure><img src="screens/new/${f}.jpg" alt="${c}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${c}</figcaption></figure>`;

// x/z: position on the grid, w: width, h: height of the tower
const SECTIONS = [
  { id: 'main', name: 'Play it on Vita', x: 0, z: -9, w: 2.6, h: 12, main: true,
    html: () => `
      <p class="lede">PaRappa the Rapper 2 running natively on a PS Vita. Not an emulator: the game's own code, rebuilt from a matching decompilation, with the PS2 graphics and sound chips re-implemented for the Vita.</p>
      <div class="status">
        <div class="ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="54" fill="none" stroke-width="3"/><circle class="fg" cx="60" cy="60" r="54" fill="none" stroke-width="3" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg><b data-k="pct">v1.0</b></div>
        <dl>
          <dt>Release</dt><dd>v1.0</dd>
          <dt>Gameplay</dt><dd>mostly 60 fps</dd>
          <dt>Menus</dt><dd>60 fps</dd>
        </dl>
      </div>
      <p><a href="${REL}" target="_blank" rel="noopener"><b>Download parappa2-vita-v1.0.vpk</b></a></p>
      <p><b>Only the July 2001 prototype (SCPS-15017) is supported.</b> Some parts are still broken, black or white. Retail discs are not supported yet.</p>
      <h3>Install</h3>
      ${code(INSTALL)}
      <p>You need your own copy of the game. No game files are included or hosted here.</p>` },

  { id: 'shots', name: 'Screenshots', x: -6.2, z: -4, w: 1.3, h: 6.6,
    html: () => `
      <p class="lede">Real frames from the port running the prototype.</p>
      <div class="shots">${SHOT('title','Title screen')}${SHOT('intro','Intro cutscene')}${SHOT('map','Stage map')}${SHOT('hook','Stage 1 intro')}${SHOT('stage1_play','Stage 1, Beard Burger')}${SHOT('stage1_play2','Stage 1, rhythm game')}${SHOT('stageN_play','Another stage')}${SHOT('score','Rating screen')}${SHOT('load','Memory card screen')}${SHOT('loading','Loading')}</div>` },

  { id: 'perf', name: 'Speed', x: 6, z: -4.5, w: 1.3, h: 7.6,
    html: () => `
      <p class="lede">Measured on a real Vita at the launcher's default settings.</p>
      <div class="units" data-k="units"></div>
      <h3>What made it fast</h3>
      <ul>
        <li>The 3D scenes are compiled once into vertex lists and drawn by the GPU, instead of being interpreted from PS2 vector-unit code every frame.</li>
        <li>A second CPU core runs all OpenGL calls, a third core runs sound and loading.</li>
        <li>Draw state is cached, matrices are cached, objects off screen are skipped.</li>
        <li>Resolution scale 100, 75 or 50 percent in the launcher, with the original 4:3 picture.</li>
      </ul>
      <p>Gameplay holds 60 fps most of the time and sometimes drops to 30 in heavy scenes. The intro cutscenes are slower.</p>` },

  { id: 'made', name: 'How it was made', x: -11, z: -12, w: 1.2, h: 5.4,
    html: () => `
      <p class="lede">A decompilation, then a PS2 layer written for the Vita.</p>
      <div class="flow"><span>PS2 game code</span><em>matching decompilation</em><span>C and C++</span><em>port layer</em><span>Vita ARM build</span></div>
      <ul>
        <li><b>The game code</b> comes from the <a href="https://github.com/parappadev/parappa2" target="_blank" rel="noopener">parappadev/parappa2</a> matching decompilation, so the original logic runs unchanged.</li>
        <li><b>Graphics:</b> the PS2 Graphics Synthesizer is re-implemented on vitaGL, plus a native 3D path that replaces the vector-unit microcode.</li>
        <li><b>Sound:</b> the IOP sound modules (sequenced music, streams, effects) run in a software mixer.</li>
        <li><b>Saves:</b> the memory card is a folder on the Vita.</li>
        <li><b>Tools:</b> a desktop simulator, a GS recorder and a profiler were used to find and fix bugs before testing on a device.</li>
      </ul>
      <p>Much of the porting work was done with Claude.</p>` },

  { id: 'help', name: 'Known problems', x: 11, z: -13, w: 1.2, h: 5,
    html: () => `
      <ul>
        <li>Only the prototype (SCPS-15017) is supported.</li>
        <li>Stage cutscene movies (XTR) are not drawn yet: you see black with subtitles. Press START to skip.</li>
        <li>Some effects and backgrounds are approximations and can look white or black.</li>
        <li>The intro runs slower than gameplay.</li>
        <li>Sound can still crackle in places.</li>
      </ul>
      <h3>Tips</h3>
      <ul>
        <li>In Settings set <b>Confirm button</b> to "X in menus" if the Japanese layout confuses you.</li>
        <li>Hold L at start to open the launcher again.</li>
        <li>Send the log from ux0:data/parappa2/log.txt with bug reports.</li>
      </ul>` },

  { id: 'faq', name: 'FAQ and legal', x: 3.5, z: -15, w: 1.2, h: 5,
    html: () => `
      <h3>Do I need the game?</h3><p>Yes. Everything is read from files from your own disc. None are included here.</p>
      <h3>Is this an emulator?</h3><p>No. It runs the game's code directly. Only the PS2 hardware is re-implemented.</p>
      <h3>Is this official?</h3><p>No. It is an unofficial fan project, not affiliated with Sony Interactive Entertainment or NanaOn-Sha. All trademarks belong to their owners.</p>` }
];
SECTIONS.forEach(s => s.title = s.name);

/* ------------------------------------------------------------------ panel and dock */

const dock = $('#dock'), panel = $('#panel'), panelTitle = $('#panel-title'), panelContent = $('#panel-content');
let openId = null;
const scene3d = { ready: false, focus() {}, unfocus() {} };

SECTIONS.forEach(s => {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.id = s.id; b.textContent = s.name;
  b.addEventListener('click', () => openSection(s.id));
  dock.appendChild(b);
});
const setCurrent = id => $$('#dock button').forEach(b => b.setAttribute('aria-current', b.dataset.id === id ? 'true' : 'false'));

function countUp(el, to, dur, fmt) {
  if (reduceMotion) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  (function f(now) { const k = ease((now - t0) / dur); el.textContent = fmt(to * k); if (k < 1) requestAnimationFrame(f); })(t0);
}

function hydrate(root) {
  $$('.tabs', root).forEach(tabs => {
    const btns = $$('button', tabs);
    btns.forEach(b => b.addEventListener('click', () => btns.forEach(x => {
      const on = x === b; x.setAttribute('aria-selected', on); $('#' + x.dataset.tab, root).hidden = !on;
    })));
  });
  $$('pre .copy', root).forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('code', b.parentElement).textContent); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Select and copy'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  }));
  const ring = $('.ring .fg', root);
  if (ring) requestAnimationFrame(() => { ring.style.strokeDashoffset = '0'; });
  const u = $('[data-k="units"]', root);
  if (!u) return;
  u.innerHTML = PERF.map(x =>
    `<div class="unit"><span>${esc(x.name)}</span><div class="bar"><i style="width:0"></i></div><span>${esc(x.t)}</span></div>`).join('');
  requestAnimationFrame(() => $$('.bar i', u).forEach((el, i) => { el.style.width = PERF[i].v + '%'; }));
}

function openSection(id, fromScene) {
  const s = SECTIONS.find(x => x.id === id); if (!s) return;
  openId = id; setCurrent(id);
  panelTitle.textContent = s.title;
  panelContent.innerHTML = s.html();
  hydrate(panelContent);
  $('.panel-body', panel).scrollTop = 0;
  panel.hidden = false; document.body.classList.add('panel-open');
  requestAnimationFrame(() => panel.classList.add('open'));
  scene3d.focus(id);
  if (!fromScene) panelTitle.focus({ preventScroll: true });
}
function closePanel() {
  if (!openId) return;
  const id = openId; openId = null; setCurrent(null);
  panel.classList.remove('open'); document.body.classList.remove('panel-open');
  setTimeout(() => { if (!openId) panel.hidden = true; }, 420);
  scene3d.unfocus();
  const b = $(`#dock button[data-id="${id}"]`); if (b && !isNarrow()) b.focus({ preventScroll: true });
}
function step(d) {
  const i = SECTIONS.findIndex(x => x.id === openId);
  openSection(SECTIONS[(i + d + SECTIONS.length) % SECTIONS.length].id);
}
$('#close').addEventListener('click', closePanel);
$('#prev').addEventListener('click', () => step(-1));
$('#next').addEventListener('click', () => step(1));

/* ------------------------------------------------------------------ intro state */

let introDone = false;
function endIntro() {
  if (introDone) return;
  introDone = true; document.body.classList.remove('booting');
  const q = /[?&]open=(\w+)/.exec(location.search); if (q) setTimeout(() => openSection(q[1], true), 500);
}
$('#skip').addEventListener('click', () => skipIntro());
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!introDone) skipIntro(); else closePanel(); }
});
let skipIntro = endIntro;

/* ------------------------------------------------------------------ WebGL */

let renderer;
const canvas = $('#gl');
try {
  if (!window.THREE) throw new Error('three.js did not load');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  document.body.classList.add('nogl'); endIntro(); openSection('main', true);
  return;
}
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.setClearColor(0x01020a, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x01020a, 0.034);
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

/* floor: a fine grid plus a soft pool of light under the main tower */
{
  const grid = new THREE.GridHelper(160, 160, 0x2a50e6, 0x0d1c5c);
  grid.material.transparent = true; grid.material.opacity = 0.5; scene.add(grid);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float time; varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; float a=pow(max(0.,1.-d),2.5)*(.32+.05*sin(time*.8)); gl_FragColor=vec4(.2,.38,1.,1.)*a; }'
  }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.01, -7); scene.add(pool); scene.userData.pool = pool;
}

/* towers */
const towerVS = `
  varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vY;
  void main(){
    vUv = uv; vN = normalize(normalMatrix * normal);
    vec4 w = modelMatrix * vec4(position, 1.); vY = w.y;
    vec4 mv = viewMatrix * w; vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const towerFS = `
  uniform vec3 tint; uniform float time; uniform float boost; uniform float seed;
  varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vY;
  void main(){
    float rim = pow(1. - abs(dot(vN, vV)), 2.);
    float grad = .05 + .55 * pow(vUv.y, 1.5);
    float band = mod(time * 2.2 + seed * 13., 30.) - 3.;
    float sweep = exp(-pow((vY - band) * 1.3, 2.));
    float a = (grad + rim * .55 + sweep * .55) * boost;
    gl_FragColor = vec4(tint * (.5 + rim + sweep * .9) * boost, a * .58);
  }`;
const boxGeo = new THREE.BoxGeometry(1, 1, 1); boxGeo.translate(0, 0.5, 0);
const boxEdges = new THREE.EdgesGeometry(boxGeo);
const towerMat = (color, seed) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { tint: { value: new THREE.Color(color) }, time: { value: 0 }, boost: { value: 1 }, seed: { value: seed } },
  vertexShader: towerVS, fragmentShader: towerFS
});
const bgMat = towerMat(0x3563ff, 0.3);
const bgLine = new THREE.LineBasicMaterial({ color: 0x8fc8ff, transparent: true, opacity: 0.28 });
const towers = [];

function addTower(x, z, w, d, h, mat, line, delay, info) {
  const g = new THREE.Group();
  const mesh = new THREE.Mesh(boxGeo, mat);
  g.add(mesh, new THREE.LineSegments(boxEdges, line));
  g.position.set(x, 0, z);
  g.scale.set(w, 0.001, d);
  g.userData = { h, delay, dur: 2.2 + rnd() * 1.2, ph: rnd() * 6.28, grow: 1, info, mesh };
  scene.add(g); towers.push(g);
  return g;
}

// background field, leaving a clearing for the info towers
for (let i = 0; i < 90; i++) {
  let x, z;
  do { x = (rnd() - .5) * 70; z = 8 - rnd() * 70; } while (Math.abs(x) < 15 && z > -19 && z < 4);
  const w = 0.5 + rnd() * 1.8;
  addTower(x, z, w, w * (0.6 + rnd() * .8), 2 + Math.pow(rnd(), 1.7) * 20, bgMat, bgLine, rnd() * 1.8, null);
}

// information towers
const infoTowers = SECTIONS.map((s, i) => {
  const mat = towerMat(s.main ? 0x5a86ff : 0x4a78ff, i * 1.7 + .5);
  const line = new THREE.LineBasicMaterial({ color: 0xcdeaff, transparent: true, opacity: 0.85 });
  const g = addTower(s.x, s.z, s.w, s.w, s.h, mat, line, 1.4 + i * .18, s);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.5, .56, 64), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: .0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(s.x, 0.02, s.z); scene.add(ring);
  g.userData.ring = ring; g.userData.boost = 1;
  return g;
});

// rising dust
const dust = (() => {
  const N = 700, pos = new Float32Array(N * 3), spd = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (rnd() - .5) * 50; pos[i * 3 + 1] = rnd() * 22; pos[i * 3 + 2] = 8 - rnd() * 50; spd[i] = .2 + rnd() * .5; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xb8dcff, size: 0.05, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(p); return { p, pos, spd };
})();

/* labels above the info towers */
const labelsEl = $('#labels');
const tags = SECTIONS.map(s => { const t = document.createElement('div'); t.className = 'tag' + (s.main ? ' main' : ''); t.textContent = s.name; labelsEl.appendChild(t); return t; });

/* ------------------------------------------------------------------ camera rig */

// orbit around a target; everything eases toward "want" values each frame
const cam = { tx: 0, ty: 3, tz: -6, yaw: 0, elev: 1.2, r: 24 };
const want = { tx: 0, ty: 4.2, tz: -6, yaw: 0, elev: 2.2, r: 18 };
const HOME = { tx: 0, ty: 4.2, tz: -6, elev: 2.2, r: 18 };
let yawUser = 0, yawVel = 0, focusedId = null, hovered = null;

const right = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
scene3d.focus = id => {
  const t = infoTowers.find(g => g.userData.info.id === id); if (!t) return;
  const s = t.userData.info;
  focusedId = id;
  const r = s.h * 0.9 + 7;
  // frame the tower in the part of the screen the panel leaves free
  const yaw = Math.atan2(s.x, 14) * .35;
  right.set(Math.cos(yaw), 0, -Math.sin(yaw));
  const halfH = Math.tan(camera.fov * Math.PI / 360) * r, halfW = halfH * camera.aspect;
  let ox = 0, oy = 0;
  if (isNarrow()) oy = -0.42 * halfH; else ox = (Math.min(500, innerWidth) / innerWidth) * halfW;
  Object.assign(want, { tx: s.x + right.x * ox, ty: s.h * .55 + oy, tz: s.z + right.z * ox, elev: 1.2, r: isNarrow() ? r * 1.25 : r });
  yawUser = yaw; yawVel = 0;
};
scene3d.unfocus = () => { focusedId = null; Object.assign(want, HOME); };
scene3d.ready = true;

/* ------------------------------------------------------------------ input */

const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let dragging = false, moved = 0, lastX = 0, lastY = 0;
const pointers = new Map(); let pinch0 = 0, pinchR0 = 0;

function pickAt(cx, cy) {
  ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(infoTowers.map(g => g.userData.mesh), false)[0];
  return hit ? hit.object.parent.userData.info.id : null;
}
canvas.addEventListener('pointerdown', e => {
  if (!introDone) { skipIntro(); return; }
  canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); pinchR0 = want.r; }
});
canvas.addEventListener('pointermove', e => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; want.r = clamp(pinchR0 * pinch0 / Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), 9, 30); return; }
  if (dragging) {
    const dx = e.clientX - lastX, dy = e.clientY - lastY; moved += Math.abs(dx) + Math.abs(dy);
    lastX = e.clientX; lastY = e.clientY;
    yawVel = -dx * 0.0035; want.elev = clamp(want.elev + dy * 0.02, 0.4, 9);
  } else if (introDone) {
    hovered = pickAt(e.clientX, e.clientY);
    canvas.style.cursor = hovered ? 'pointer' : '';
  }
});
const endDrag = e => {
  pointers.delete(e.pointerId);
  if (!dragging || pointers.size) return;
  dragging = false;
  if (moved < 6) { const id = pickAt(e.clientX, e.clientY); if (id) openSection(id, true); else if (openId) closePanel(); }
};
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => { hovered = null; });
canvas.addEventListener('wheel', e => { e.preventDefault(); want.r = clamp(want.r + e.deltaY * 0.01, 9, 30); }, { passive: false });
addEventListener('keydown', e => {
  if (!introDone) { if (e.key !== 'Escape' && e.key !== 'Tab') skipIntro(); return; }
  if (e.target.closest && e.target.closest('#panel')) return;
  if (e.key === 'ArrowLeft') yawVel = 0.03; else if (e.key === 'ArrowRight') yawVel = -0.03;
});

/* ------------------------------------------------------------------ main loop */

const clock = new THREE.Clock();
let t = 0, timeShift = 0;
const INTRO = reduceMotion ? 0 : 5.2;
skipIntro = () => { if (introDone) return; timeShift = Math.max(timeShift, INTRO - t); endIntro(); };
if (reduceMotion || /[?&]skip/.test(location.search)) skipIntro();

const v = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  t += dt; const T = t + timeShift;            // T drives growth; skip jumps it forward
  if (!introDone && T >= INTRO) endIntro();

  bgMat.uniforms.time.value = t; scene.userData.pool.material.uniforms.time.value = t;

  // growth
  towers.forEach(g => {
    const u = g.userData, k = easeIO((T - u.delay) / u.dur);
    let h = u.h * Math.max(0.001, k) * (1 + .025 * Math.sin(t * .6 + u.ph));
    if (u.info) {
      const hot = hovered === u.info.id || focusedId === u.info.id;
      u.grow += ((hot ? 1.08 : 1) - u.grow) * Math.min(1, dt * 7); h *= u.grow;
      u.boost += ((hot ? 1.9 : 1.15) - u.boost) * Math.min(1, dt * 7);
      const m = u.mesh.material; m.uniforms.time.value = t; m.uniforms.boost.value = u.boost;
      const ring = u.ring, rp = (t * .45 + u.info.x * .1) % 1;
      ring.scale.setScalar(u.info.w * (1 + rp * 2.2)); ring.material.opacity = (1 - rp) * .5 * k * (hot ? 1.6 : 1);
    }
    g.scale.y = h;
  });

  // dust
  for (let i = 0; i < dust.spd.length; i++) { const j = i * 3 + 1; dust.pos[j] += dt * dust.spd[i]; if (dust.pos[j] > 22) dust.pos[j] = 0; }
  dust.p.geometry.attributes.position.needsUpdate = true;

  // camera: intro dolly, then user orbit with inertia and a slow idle sway
  if (!dragging) yawVel *= 0.93;
  yawUser = clamp(yawUser + yawVel, -1.1, 1.1);
  const sway = (!reduceMotion && !focusedId && !dragging) ? Math.sin(t * .07) * .12 : 0;
  want.yaw = yawUser + sway;
  if (!introDone) { const k = easeIO(T / INTRO); want.r = 30 - 12 * k; want.elev = .6 + 1.6 * k; want.ty = 2 + 2.2 * k; }
  const f = Math.min(1, dt * (introDone ? 2.6 : 4));
  for (const key of ['tx', 'ty', 'tz', 'yaw', 'elev', 'r']) cam[key] += (want[key] - cam[key]) * f;
  camera.position.set(cam.tx + Math.sin(cam.yaw) * cam.r, cam.ty + cam.elev, cam.tz + Math.cos(cam.yaw) * cam.r);
  camera.lookAt(cam.tx, cam.ty, cam.tz);

  // labels
  infoTowers.forEach((g, i) => {
    const s = g.userData.info, tag = tags[i];
    v.set(s.x, g.scale.y + .35, s.z).project(camera);
    const vis = v.z < 1 && introDone;
    tag.style.transform = `translate(${(v.x * .5 + .5) * innerWidth}px,${(-v.y * .5 + .5) * innerHeight}px) translate(-50%,-100%)`;
    tag.style.opacity = vis ? (focusedId && focusedId !== s.id ? .3 : 1) : 0;
    tag.classList.toggle('hot', hovered === s.id || focusedId === s.id);
  });

  renderer.render(scene, camera);
}
frame();
})();
