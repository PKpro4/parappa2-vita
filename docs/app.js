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
let PROGRESS = { matched: 1186, total: 1429, codePct: 62.2, updated: 'draft numbers', units: [] };

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const code = txt => `<pre><code>${esc(txt)}</code><button type="button" class="copy">Copy</button></pre>`;

const LINUX = `sudo dpkg --add-architecture i386
sudo apt update
sudo apt install gcc-mipsel-linux-gnu binutils-mips-linux-gnu \\
  ninja-build python3-pip python3-venv libc6:i386 libstdc++6:i386

git clone --recurse-submodules ${REPO}.git
cd parappa2
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt requests`;

const BUILD = `mkdir iso                # copy your own game files in here
./tools/setup.py        # dumps debug info and disassembly
./configure.py
ninja`;

// x/z: position on the grid, w: width, h: height of the tower
const SECTIONS = [
  { id: 'main', name: 'Status and install', x: 0, z: -9, w: 2.6, h: 12, main: true,
    html: () => `
      <span class="draft">Draft content. The numbers refresh from progress.json.</span>
      <p class="lede">A matching decompilation of PaRappa the Rapper 2 for the PS2, built so a PS Vita port becomes possible.</p>
      <div class="status">
        <div class="ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="54" fill="none" stroke-width="3"/><circle class="fg" cx="60" cy="60" r="54" fill="none" stroke-width="3" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg><b data-k="pct">0%</b></div>
        <dl>
          <dt>Functions matched</dt><dd><span data-k="matched">0</span> of <span data-k="total">0</span></dd>
          <dt>Code matched</dt><dd><span data-k="code">0</span>%</dd>
          <dt>Last update</dt><dd style="font-size:15px" data-k="updated"></dd>
        </dl>
      </div>
      <h3>Furthest from done</h3>
      <div class="units" data-k="units"></div>
      <p style="margin-top:16px">This site follows the <a href="${REPO}" target="_blank" rel="noopener">parappadev/parappa2</a> project, which targets the July 12th 2001 NTSC-J prototype.</p>

      <h3>Build it yourself</h3>
      <p>You need your own copy of the game. From the disc, copy <code>SCPS_150.17</code>, <code>TAPCTRL.IRX</code>, <code>WAVE2PS2.IRX</code> and every <code>.OLM</code> file in <code>MDL</code> into an <code>iso</code> folder in the repo.</p>
      <div class="tabs" role="tablist" aria-label="Platform">
        <button role="tab" aria-selected="true" data-tab="t-linux">Linux</button>
        <button role="tab" aria-selected="false" data-tab="t-mac">macOS</button>
        <button role="tab" aria-selected="false" data-tab="t-win">Windows</button>
      </div>
      <div class="tabpanel" id="t-linux">${code(LINUX)}${code(BUILD)}
        <p>A good build ends with <code>build/SCPS_150.17.rom: OK</code> and <code>build/WAVE2PS2.IRX.rom: OK</code>.</p></div>
      <div class="tabpanel" id="t-mac" hidden>
        <p>The original compiler only runs on x86 Linux, so use a container. Intel Macs run it at full speed.</p>
        ${code('brew install colima docker      # or: sudo port install colima docker\ncolima start --cpu 4 --memory 6 --disk 40')}
        <p>Then run the Linux steps in an <code>ubuntu:22.04</code> container for <code>linux/amd64</code>, with the repo folder mounted.</p></div>
      <div class="tabpanel" id="t-win" hidden>
        <p>Install WSL 2 with Ubuntu 22.04 and follow the Linux steps inside it. Keep the repo on the Linux file system for speed.</p>
        ${code('wsl --install -d Ubuntu-22.04')}</div>` },

  { id: 'made', name: 'How it was made', x: -6.2, z: -4, w: 1.3, h: 6.6,
    html: () => `
      <span class="draft">Draft content</span>
      <p class="lede">The goal is C code that compiles to the exact same bytes as the original game.</p>
      <div class="flow"><span>Original machine code</span><em>read</em><span>Assembly</span><em>translate</em><span>C and C++</span><em>compile</em><span>Identical bytes</span></div>
      <p>The game was built with an old GCC for the PS2's EE processor, and the project uses that same compiler. A function only counts once its compiled output is identical to the original, instruction for instruction.</p>
      <h3>Tools</h3>
      <ul>
        <li>Debug symbols left in the game give function names, signatures and struct layouts.</li>
        <li>objdiff shows the original and the rebuilt code side by side, with a match percentage.</li>
        <li>decomp.me lets people share work on a single function.</li>
      </ul>
      <h3>The Mac setup</h3>
      <p>The compiler runs in an x86 Linux container (Colima and Docker). A small script rebuilds only what changed and prints a diff for any function that is not identical yet.</p>
      <h3>Working in parallel</h3>
      <p>Several agents work at once, each in its own copy of the repo on different files. Their work is merged into one branch, and a function is only kept when it matches 100%.</p>
      <details><summary>Tricks that decided matches</summary>
        <ul>
          <li>Loading a field into a local variable can reproduce a loop that reuses a register.</li>
          <li>A statement after a call stops the compiler turning it into a tail call.</li>
          <li>If and else blocks come out in the machine code in the order they are written.</li>
          <li>Reaching a global object through a pointer stops the compiler folding its address.</li>
        </ul></details>` },

  { id: 'vita', name: 'PS Vita roadmap', x: 6, z: -4.5, w: 1.3, h: 7.6,
    html: () => `
      <span class="draft">Draft content</span>
      <p class="lede">There is no Vita version yet. This is the plan, in order.</p>
      <ol class="road">
        <li class="now"><b>Finish the decompilation</b>Every function matched, starting with the prototype.</li>
        <li><b>Make the code portable</b>Remove PS2 SDK calls, fixed addresses and inline MIPS assembly.</li>
        <li><b>Replace the renderer</b>The game draws through the PS2's GS and vector units. That has to be rebuilt on vitaGL or GXM.</li>
        <li><b>Audio and input</b>Reimplement the IOP sound modules and map the controls.</li>
        <li><b>Package a VPK</b>Bubble, LiveArea and a data folder for your own game files.</li>
      </ol>
      <h3>How installing will work <span class="tag-planned">planned</span></h3>
      <ul>
        <li>A Vita with custom firmware that can install homebrew. <span class="tag-planned">not available yet</span></li>
        <li>Install the VPK with VitaShell. <span class="tag-planned">not available yet</span></li>
        <li>Copy your own game data to the folder the port asks for. <span class="tag-planned">not available yet</span></li>
      </ul>
      <p>The Vita homebrew toolchain is <a href="https://vitasdk.org" target="_blank" rel="noopener">VitaSDK</a>.</p>` },

  { id: 'help', name: 'Contribute', x: -11, z: -12, w: 1.2, h: 5.4,
    html: () => `
      <span class="draft">Draft content</span>
      <p class="lede">The remaining work is mostly one function at a time, so it is easy to start small.</p>
      <ol>
        <li>Build the project (see Status and install).</li>
        <li>Pick an unmatched function. Short ones in the <code>prlib</code> files are a good start.</li>
        <li>Read its assembly and debug info, write the C, and check the diff.</li>
        <li>When it shows 100%, open a pull request.</li>
      </ol>
      <h3>Links</h3>
      <ul>
        <li><a href="${REPO}/blob/main/docs/build.md" target="_blank" rel="noopener">Build guide</a></li>
        <li><a href="${REPO}/blob/main/docs/decompilation.md" target="_blank" rel="noopener">Decompilation guide</a></li>
        <li><a href="https://decomp.dev/parappadev/parappa2" target="_blank" rel="noopener">Progress on decomp.dev</a></li>
        <li><a href="${REPO}" target="_blank" rel="noopener">The repository</a></li>
      </ul>` },

  { id: 'faq', name: 'FAQ and legal', x: 11, z: -13, w: 1.2, h: 5,
    html: () => `
      <span class="draft">Draft content</span>
      <h3>Can I play it?</h3><p>Not yet. Today the project rebuilds the original game's code exactly. There is no playable PC or Vita version.</p>
      <h3>Do I need the game?</h3><p>Yes. Everything is built from files on your own disc. None are included here.</p>
      <h3>Is this official?</h3><p>No. It is an unofficial fan project, not affiliated with Sony Interactive Entertainment or NanaOn-Sha. All trademarks belong to their owners.</p>
      <h3>Why a Vita?</h3><p>The game suits a handheld, and a matching decompilation is the cleanest route to a faithful port.</p>` }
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
  const pctEl = $('[data-k="pct"]', root);
  if (!pctEl) return;
  const pct = PROGRESS.matched / PROGRESS.total * 100;
  countUp(pctEl, pct, 1500, v => v.toFixed(1) + '%');
  countUp($('[data-k="matched"]', root), PROGRESS.matched, 1500, v => Math.round(v));
  $('[data-k="total"]', root).textContent = PROGRESS.total;
  countUp($('[data-k="code"]', root), PROGRESS.codePct, 1500, v => v.toFixed(1));
  $('[data-k="updated"]', root).textContent = PROGRESS.updated;
  requestAnimationFrame(() => { $('.ring .fg', root).style.strokeDashoffset = String(100 - pct); });
  const u = $('[data-k="units"]', root);
  u.innerHTML = PROGRESS.units.slice(0, 6).map(x =>
    `<div class="unit"><span>${esc(x.name)}</span><div class="bar"><i style="width:0"></i></div><span>${Math.round(x.pct)}%</span></div>`).join('');
  requestAnimationFrame(() => $$('.bar i', u).forEach((el, i) => { el.style.width = Math.max(1, PROGRESS.units[i].pct) + '%'; }));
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

fetch('progress.json', { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null))
  .then(j => { if (j && j.matched) PROGRESS = j; }).catch(() => {});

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
