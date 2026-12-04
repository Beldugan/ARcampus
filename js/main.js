import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/PointerLockControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { RGBELoader } from '../lib/three/jsm/loaders/RGBELoader.js';
import { EffectComposer } from '../lib/three/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '../lib/three/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from '../lib/three/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from '../lib/three/jsm/postprocessing/OutputPass.js';
import { T } from './textures.js';
import { buildBuilding, surfacesAt, ROOMS, LEVEL_H, LIFT, STAIRS, BW, BD, levelOf, LEVEL_NAME, REVISION } from './building.js';
import { CAR_MODEL } from './equipment.js';
import { buildEquipment } from './furnish-r11.js';
import { buildSite, LOT18_CARS } from './site.js';
import { mergeStatic } from './perf.js';

const qs = new URLSearchParams(location.search);
let planView=null, savedTourPose=null;
const EYE = 1.65, RADIUS = 0.28;

// ------------------------------------------------------------ randare
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: qs.has('cam') });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.94;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;   // soarele e fix: umbrele se calculează o singură dată
document.getElementById('app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = T.sky();
scene.fog = new THREE.Fog(0xcfdbe6, 120, 420);
const pmrem = new THREE.PMREMGenerator(renderer);
const ENV_IN = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;   // reflexii interioare (hală / laborator)
let ENV_OUT = ENV_IN;
scene.environment = ENV_IN;
// cer și reflexii exterioare: panoramă HDR reală (Poly Haven „Quarry 01”, CC0)
const SKY = new Promise(res => new RGBELoader().load('textures/sky.hdr', t => {
  t.mapping = THREE.EquirectangularReflectionMapping; scene.background = t; scene.backgroundIntensity = 0.9;
  ENV_OUT = pmrem.fromEquirectangular(t).texture; res();
}, undefined, () => res()));
let envInside = true;
function updateEnv(inside) { if (inside === envInside) return; envInside = inside; scene.environment = inside ? ENV_IN : ENV_OUT; }

const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.05, 600);
camera.rotation.order = 'YXZ';
// Post-processing is optional and allocated only when Q is requested.
let composer = null, HQ = false;
function highQualityComposer() {
  if (composer) return composer;
  const target = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { samples: 0, type: THREE.UnsignedByteType });
  const next = new EffectComposer(renderer, target);
  next.setPixelRatio(1);
  next.addPass(new RenderPass(scene, camera));
  const gtao = new GTAOPass(scene, camera, innerWidth, innerHeight);
  gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.0, scale: 1.2, samples: 12 });
  gtao.blendIntensity = 0.9;
  next.addPass(gtao); next.addPass(new OutputPass());
  composer = next;
  return composer;
}
const draw = () => {
  if (HQ) {
    try { highQualityComposer().render(); return; }
    catch (error) {
      console.error('Efectele avansate au fost dezactivate:', error);
      HQ = false;
      composer?.dispose(); composer = null;
    }
  }
  renderer.render(scene, camera);
};

// lumini
scene.add(new THREE.HemisphereLight(0xdfeaff, 0x817a6e, 0.55));
const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
sun.position.set(-30, 45, 40); sun.target.position.set(10, 0, -10);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 160 });
scene.add(sun, sun.target);
// iluminat artificial: 6 surse care se mută în cele mai apropiate încăperi (număr constant = fără recompilări)
const ROOM_LIGHTS = [];
for (const rm of ROOMS) {
  const [x0, y0, x1, y1] = rm.r; const a = (x1 - x0) * (y1 - y0);
  const n = a > 95 ? 3 : a > 60 ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const yy = n === 1 ? (y0 + y1) / 2 : y0 + (y1 - y0) * (i + 0.5) / n;
    ROOM_LIGHTS.push({ x: (x0 + x1) / 2, y: yy, h: LEVEL_H[rm.lvl] + rm.h - 0.8, lvl: rm.lvl, I: (rm.ceil === 'deck' ? 5.5 : 3.2) * Math.sqrt(a / n) });
  }
}
const PL = [];
for (let i = 0; i < 6; i++) { const L = new THREE.PointLight(0xfffbf3, 0, 0, 2); scene.add(L); PL.push(L); }
function placeLights() {
  const lvl = typeof player !== 'undefined' ? levelOf(player.h) : 0;
  const px = typeof player !== 'undefined' ? player.x : 10, py = typeof player !== 'undefined' ? player.y : 0;
  const sorted = ROOM_LIGHTS.map(l => ({ l, d: Math.hypot(l.x - px, l.y - py) + (l.lvl === lvl ? 0 : 30) })).sort((a, b) => a.d - b.d);
  PL.forEach((L, i) => { const l = sorted[i].l; L.position.set(l.x, l.h, -l.y); L.intensity = l.I; });
}

// ------------------------------------------------------------ conținut
buildSite(scene);
const { colliders, doors } = buildBuilding(scene);
// autoturisme parcate în parcarea din spate și pe lotul 18 (obstacole)
for (const [x, y, alongY] of LOT18_CARS) colliders[0].push(alongY ? { x0: x - 1.0, y0: y - 2.3, x1: x + 1.0, y1: y + 2.3 } : { x0: x - 2.3, y0: y - 1.0, x1: x + 2.3, y1: y + 1.0 });
const { items } = buildEquipment(scene);
const eqBoxes = [[], [], []];
const tmpBox = new THREE.Box3();
for (const it of items) {
  if (!it.collide) continue;
  tmpBox.setFromObject(it.obj);
  if (tmpBox.max.y - LEVEL_H[it.lvl] < 0.25 || tmpBox.min.y - LEVEL_H[it.lvl] > 1.5) continue;        // obiecte joase (plăci în pardoseală) – se calcă pe ele
  eqBoxes[it.lvl].push({ x0: tmpBox.min.x, x1: tmpBox.max.x, y0: -tmpBox.max.z, y1: -tmpBox.min.z });
}
// după încărcarea modelului de autoturism: casetele echipamentelor (pentru fișe), apoi comasarea geometriei statice
let sceneReady = false;
let OPT_READY = CAR_MODEL.then(() => new Promise(r => setTimeout(r, 0))).then(() => {
  for (const it of items) it.box = new THREE.Box3().setFromObject(it.obj);
  if (!qs.has('nomerge')) for (const r of scene.children.filter(o => ['cladire', 'echipamente', 'amplasament'].includes(o.name))) mergeStatic(r);
  renderer.shadowMap.needsUpdate = true; dirty = true; window.OPT_DONE = true; sceneReady = true;
});
let dirty = true;

// ------------------------------------------------------------ control
const controls = new PointerLockControls(camera, document.body);
const player = { x: 10, y: -7.5, h: 0, yaw: 0, pitch: 0 };
const START = { x: -10.5, y: -1.5, h: 0, yawDeg: -60, pitch: 0.08 };   // trotuarul străzii de pe latura de vest, privind spre intrare
const keys = {};
let lockMode = false, dragLook = false, lastX = 0, lastY = 0;

function freeSpot(x, y, h) {
  // dacă punctul cade într-un echipament sau perete, caută cel mai apropiat loc liber (spirală)
  if (x < 0 || x > BW || y < 0 || y > BD) return [x, y];
  const lvl = levelOf(h);
  if (!blocked(x, y, lvl)) return [x, y];
  for (let r = 0.2; r < 4; r += 0.2) for (let a = 0; a < 360; a += 20) {
    const nx = x + r * Math.cos(a * Math.PI / 180), ny = y + r * Math.sin(a * Math.PI / 180);
    if (nx > 0.3 && nx < BW - 0.3 && ny > 0.3 && ny < BD - 0.3 && !blocked(nx, ny, lvl)) return [nx, ny];
  }
  return [x, y];
}
function setPose(p) {
  [p.x, p.y] = freeSpot(p.x, p.y, p.h);
  player.x = p.x; player.y = p.y; player.h = p.h;
  camera.position.set(p.x, p.h + EYE, -p.y);
  camera.rotation.set(p.pitch || 0, THREE.MathUtils.degToRad(p.yawDeg ?? 0) || p.yaw || 0, 0);
}
setPose(START);

const overlay = null;   // fără ecran de start: turul pornește direct, privirea se face cu clic + tragere
document.body.classList.add('free');
renderer.domElement.addEventListener('mousedown', e => { if (!lockMode && planView===null) { dragLook = true; lastX = e.clientX; lastY = e.clientY; } });
addEventListener('mouseup', () => dragLook = false);
addEventListener('mousemove', e => {
  if (!dragLook || lockMode) return;
  camera.rotation.y -= (e.clientX - lastX) * 0.004; camera.rotation.x -= (e.clientY - lastY) * 0.004;
  camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x, -1.45, 1.45); lastX = e.clientX; lastY = e.clientY;
});
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'KeyE') useLift();
  if (e.code === 'KeyM') document.getElementById('minimap').classList.toggle('hidden');
  if (e.code === 'KeyH') document.getElementById('keys').classList.toggle('hidden');
  const n = parseInt(e.key, 10); if (!isNaN(n) && TP[n - 1]) teleport(TP[n - 1]);
});
addEventListener('keyup', e => keys[e.code] = false);

// ------------------------------------------------------------ puncte de teleportare
const LV=[0,LEVEL_H[1],LEVEL_H[2]];
const tp=(name,x,y,l=0,yaw=0)=>({name,x,y,h:LV[l],yaw});
const TP=[
 tp('Exterior · stradă · intrarea principală',-5.5,2.6,0,-90),tp('P.01 · Hol intrare + recepție',2.2,3.0,0,-90),
 tp('P.03 · Laborator motoare PCMAI + CCMAI',6.0,9.4,0,0),tp('P.14 · Hală service – 2 posturi',16.4,9.0,0,0),
 tp('P.15 · Linie ITP clasa a II-a',23.4,9.8,0,-90),tp('E.06 · Lab. Mecatronică, SAA, Diagnosticare',11.0,7.0,1,180),
 tp('E.07 · Lab. HEV',22.0,6.9,1,180),tp('E.11 · Lab. CCA – Caroserii și Dinamică',22.0,14.0,1,-90),tp('E2.10 · Sală multimedia 50 locuri',18.4,13.6,2,-90),
 tp('E.09 · Sală seminar 50 locuri',1.0,15.2,1,-90),tp('E.10 · Lab. CAD + imprimare 3D',15.8,16.4,1,90),
 tp('E2.06 · Lab. Transporturi Inteligente',15.2,3.3,2,90),tp('E2.07 · Lab. Aerodinamică, Propulsie, Integrare UAV',22.0,4.7,2,180),
 tp('E2.09 · Arenă de zbor – Sisteme Autonome',12.6,14.8,2,90),tp('E2.11 · Regie AV',15.3,16.6,2,-90),
 tp('E.08 · Coridor etaj 1',14.0,8.8,1,-90),tp('E2.08 · Coridor etaj 2',14.0,8.8,2,-90),
 tp('P.05 · Sală protocol',8.15,4.6,0,180),tp('S1 · Scara exterioară vest',-1.4,8.6,0,0),tp('S2 · Scara exterioară est',29.8,8.6,0,0),
 tp('Platformă de manevră + parcare lot 18',20.0,21.5,0,180)
];
const tpList = document.getElementById('tplist');
TP.forEach((t, i) => { const b = document.createElement('button'); b.textContent = (i < 9 ? (i + 1) + '. ' : '') + t.name; b.onclick = () => teleport(t); tpList.appendChild(b); });
function teleport(t) { if(planView!==null)setPlanView(null);setPose({ x: t.x, y: t.y, h: t.h, yawDeg: t.yaw, pitch: -0.05 }); }

function useLift(){
 if(planView!==null)setPlanView(null);
 const l=levelOf(player.h),[x,y]=LIFT.approach[l];
 if(Math.hypot(player.x-x,player.y-y)>2.2){flash('Liftul PMR (P.02 / E.01 / E2.01) se accesează din holul de intrare sau din coridorul etajului.');return;}
 const n=(l+1)%3,[nx,ny]=LIFT.approach[n];setPose({x:nx,y:ny,h:LEVEL_H[n],yawDeg:n?0:180,pitch:0});flash('Lift · '+LEVEL_NAME[n]);
}

// ------------------------------------------------------------ deplasare + coliziuni
const clock = new THREE.Clock();
function blocked(x, y, lvl) {
  for (const list of [colliders[lvl], eqBoxes[lvl]]) for (const b of list) {
    if (x + RADIUS > b.x0 && x - RADIUS < b.x1 && y + RADIUS > b.y0 && y - RADIUS < b.y1) return true;
  }
  return false;
}
function update(dt) {
  if(planView!==null)return;
  if (overlay && !overlay.classList.contains('hidden')) return;
  const fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
  const side = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  const turn = (keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0);
  camera.rotation.y += turn * dt * 1.8;
  if (keys.PageUp) camera.rotation.x = Math.min(1.4, camera.rotation.x + dt);
  if (keys.PageDown) camera.rotation.x = Math.max(-1.4, camera.rotation.x - dt);
  const speed = (keys.ShiftLeft || keys.ShiftRight ? 4.2 : 1.9) * dt;
  if (fwd || side) {
    const yaw = camera.rotation.y;
    const dxp = (-Math.sin(yaw) * fwd + Math.cos(yaw) * side) * speed;   // plan x
    const dyp = (Math.cos(yaw) * fwd + Math.sin(yaw) * side) * speed;    // plan y (= -z)
    const lvl = levelOf(player.h);
    const tryMove = (nx, ny) => {
      // pereții (cu golurile de uși/porți) și echipamentele blochează atât din interior, cât și din exterior
      if (blocked(nx, ny, lvl)) return false;
      // suprafața de călcat: cea mai înaltă la care se poate urca un pas (trepte) sau coborî
      let best = null;
      for (const hs of surfacesAt(nx, ny)) if (hs <= player.h + 0.45 && hs >= player.h - 0.6 && (best === null || hs > best)) best = hs;
      if (best === null) return false;
      const insideNext = nx > 0 && nx < BW && ny > 0 && ny < BD;
      if (!insideNext) {
        if (best > 0.3 && !STAIRS.some(S => nx > S.x0 - 0.05 && nx < S.x1 + 0.05)) return false;   // în afara clădirii doar pe scări / podeste
        if (best <= 0.3 && blockedOutside(nx, ny)) return false;
      }
      player.x = nx; player.y = ny; player.h = best; return true;
    };
    if (!tryMove(player.x + dxp, player.y + dyp)) { tryMove(player.x + dxp, player.y) || tryMove(player.x, player.y + dyp); }
  }
  camera.position.set(player.x, player.h + EYE, -player.y);
}
function blockedOutside(x,y){return false;} // stair surfaces and guard boundaries constrain movement
// ------------------------------------------------------------ uși cu deschidere automată
function updateDoors(dt) {
  let moving = false;
  for (const d of doors) {
    const lvlD = d.lvl, lvlP = levelOf(player.h);
    const near = lvlD === lvlP && Math.hypot(player.x - d.cx, player.y - d.cy) < 1.7;
    if (near && d.ang < 0.02) d.side = (d.along === 'x' ? player.y : player.x) < d.mid ? 1 : -1;   // se deschide dinspre tine
    const target = near ? 1 : 0;
    const step = Math.sign(target - d.ang) * Math.min(Math.abs(target - d.ang), dt * 1.6); if (step) moving = true; d.ang += step;
    const delta = d.ang * Math.PI / 2 * (d.along === 'x' ? d.side : -d.side) * (d.mirror ? -1 : 1);
    if(d.sliding){d.pivot.position.copy(d.closedPosition);if(d.along==='x')d.pivot.position.x-=d.ang*d.travel;else d.pivot.position.z+=d.ang*d.travel;}else d.pivot.rotation.y = d.baseRot + delta;
  }
  return moving;
}

// ------------------------------------------------------------ informații la privire
const ray = new THREE.Raycaster(); ray.far = 6;
const card = document.getElementById('card');
let lastInfo = null;
const _hit = new THREE.Vector3();
function pick() {
  ray.setFromCamera(new THREE.Vector2(0, 0), camera);
  const r = ray.ray, lvl = levelOf(player.h);
  // peretele cel mai apropiat pe direcția privirii (coliziunile 2D ale nivelului) – fișele din spatele lui nu se afișează
  let wallT = ray.far; const ox = r.origin.x, oy = -r.origin.z, dx = r.direction.x, dy = -r.direction.z;
  for (const b of colliders[lvl]) {
    let t0 = 0, t1 = wallT, ok = true;
    for (const [o, d, lo, hi] of [[ox, dx, b.x0, b.x1], [oy, dy, b.y0, b.y1]]) {
      if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) { ok = false; break; } continue; }
      let a = (lo - o) / d, c = (hi - o) / d; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) { ok = false; break; }
    }
    if (ok && t0 > 0.05) wallT = Math.min(wallT, t0);
  }
  let info = null, best = Infinity, bestVol = Infinity;
  for (const it of items) {
    if (!it.info || !it.box || it.lvl !== lvl) continue;
    if (!r.intersectBox(it.box, _hit)) continue;
    const t = _hit.distanceTo(r.origin); if (t > wallT || t > ray.far) continue;
    const v = it.box.getSize(_hit).x * _hit.y * _hit.z;
    if (t < best - 0.15 || (t < best + 0.15 && v < bestVol)) { best = Math.min(best, t); bestVol = v; info = it.info; }
  }
  if (info !== lastInfo) {
    lastInfo = info;
    if (!info) { card.classList.add('hidden'); return; }
    card.innerHTML = `<h3>${info.name}</h3><div class="disc">${info.disc}</div>` +
      (info.desc ? `<p>${info.desc}</p>` : '') +
      (info.lucrari?.length ? `<ul>${info.lucrari.map(l => `<li>${l}</li>`).join('')}</ul>` : '') +
      `<div class="src">Sursa: ${info.sursa}</div>`;
    card.classList.remove('hidden');
  }
}

// ------------------------------------------------------------ HUD: încăpere + minimap
const roomEl = document.getElementById('room');
function setPlanView(level){
 if(level===null){
  planView=null;renderer.clippingPlanes=[];renderer.shadowMap.enabled=true;
  if(savedTourPose)setPose(savedTourPose);savedTourPose=null;
 }else{
  if(planView===null)savedTourPose={x:player.x,y:player.y,h:player.h,yaw:camera.rotation.y,pitch:camera.rotation.x};
  planView=level;renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,-1,0),LEVEL_H[level]+1.15)];renderer.shadowMap.enabled=false;
  player.h=LEVEL_H[level];camera.position.set(BW/2,LEVEL_H[level]+34,-BD/2);camera.lookAt(BW/2,LEVEL_H[level],-BD/2);
 }
 for(const button of document.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String(button.dataset.view===(level===null?'tour':String(level))));
 renderer.shadowMap.needsUpdate=true;dirty=true;
}
for(const button of document.querySelectorAll('[data-view]'))button.addEventListener('click',()=>setPlanView(button.dataset.view==='tour'?null:Number(button.dataset.view)));

function currentRoom() {
  if(planView!==null)return 'PLAN '+LEVEL_NAME[planView]+' · '+REVISION+' · rev. C · vedere secționată la +1,15 m';
  const lvl = levelOf(player.h);
  for (const r of ROOMS) if (r.lvl === lvl && player.x >= r.r[0] && player.x <= r.r[2] && player.y >= r.r[1] && player.y <= r.r[3]) return r.name;
  for (const S of STAIRS) if (player.x > S.x0 - 0.1 && player.x < S.x1 + 0.1 && player.y > 7.3 && player.y < 15.7) return `Scara exterioară ${S.id} (${S.id === 'S1' ? 'vest' : 'est'}) · ${player.h.toFixed(2).replace('.', ',')} m`;
  if (player.x < -16.9) return 'Trotuar vest';
  if (player.x < -6.9) return 'Strada de acces (vest)';
  if (player.x < -3.55) return 'Trotuar · acces pietonal spre intrarea principală';
  if (player.y > 17.6 && player.y < 25.72 && player.x > 11.6 && player.x < 28.2) return 'Platformă de manevră · acces porți service / ITP';
  if (player.y > 17.6) return 'Lotul 18 · parcare (16 locuri, din care 1 PMR)';
  if (player.y < 0) return 'Alee pavată sud';
  if (player.x > BW) return 'Alee pavată est';
  return 'Lotul 21 · exterior';
}
function currentKey() {
  const lvl = levelOf(player.h);
  for (const r of ROOMS) if (r.lvl === lvl && player.x >= r.r[0] && player.x <= r.r[2] && player.y >= r.r[1] && player.y <= r.r[3]) return r.id;
  return player.y > BD ? 'SPATE' : 'EXT';
}
// ------------------------------------------------------------ imagini concept (referință vizuală pe încăpere)
const CONCEPT = {
  EXT: [['ext-fata', 'Fațada principală – concept'], ['ext-spate', 'Fațada posterioară și parcarea – concept']],
  SPATE: [['ext-spate', 'Fațada posterioară și parcarea – concept'], ['ext-fata', 'Fațada principală – concept']],
  'P.15': [['itp-1', 'Linie ITP · vedere de ansamblu'], ['itp-2', 'Linie ITP · echipamente de verificare'], ['itp-3', 'Linie ITP · intrare']],
  'P.14': [['srv-1', 'Service didactic · două posturi'], ['srv-2', 'Service didactic · bancuri și scule'], ['srv-3', 'Service didactic · elevator']],
  'P.03': [['p03', 'PCMAI + CCMAI']], 'E.06': [['e01', 'Diagnosticare + Mecatronică']], 'E.07': [['e05', 'HEV – hibrid / electric'], ['e05-2', 'HEV – lucru la bateria de tracțiune']],
  'E.11': [['e02', 'CCA'], ['e03', 'Dinamică'], ['e04', 'Caroserii']], 'E.10': [['sala', 'Sală cu posturi PC']],
};
const cEl = document.getElementById('concept'), cImg = cEl.querySelector('img'), cCap = cEl.querySelector('.cap');
let cKey = '', cIdx = 0;
function showConcept(key) {
  const list = CONCEPT[key]; if (!list) { cEl.classList.add('hidden'); cKey = key; return; }
  if (key !== cKey) { cKey = key; cIdx = 0; }
  const [f, t] = list[cIdx % list.length];
  if (!cImg.src.endsWith(f + '.jpg')) cImg.src = 'img/concept/' + f + '.jpg';
  cCap.textContent = 'Concept · ' + t + (list.length > 1 ? `  (${cIdx % list.length + 1}/${list.length} · tasta N)` : '');
  cEl.classList.remove('hidden');
}
cEl.addEventListener('click', () => cEl.classList.toggle('big'));
addEventListener('keydown', e => {
  if (e.code === 'KeyC') cEl.classList.toggle('big');
  if (e.code === 'KeyN') { cIdx++; cKey && showConcept(cKey); }
});
const mm = document.getElementById('minimap'); const mctx = mm.getContext('2d');
const COL = r => r.lift ? '#9fc0d6' : r.wc ? '#ececec' : r.hall ? '#f3efe4' : r.id === 'E2.10' ? '#d7b8cf' : ['P.14', 'P.15'].includes(r.id) ? '#f6e0cb' : '#d9e5f5';
function drawMap() {
  const W = mm.width, s = W / 36, ox = (W - BW * s) / 2, oy = W / 2 + BD * s / 2;
  const X = x => ox + x * s, Y = y => oy - y * s;
  mctx.clearRect(0, 0, W, W); mctx.fillStyle = 'rgba(20,30,40,0.82)'; mctx.fillRect(0, 0, W, W);
  const lvl = planView ?? levelOf(player.h);
  for (const r of ROOMS.filter(r => r.lvl === lvl)) {
    mctx.fillStyle = COL(r); mctx.fillRect(X(r.r[0]), Y(r.r[3]), (r.r[2] - r.r[0]) * s, (r.r[3] - r.r[1]) * s);
    mctx.fillStyle = '#1d2b3a'; mctx.font = `${Math.max(8, s * 0.62)}px Arial`; mctx.textAlign = 'center';
    if ((r.r[2] - r.r[0]) > 3.2 && (r.r[3] - r.r[1]) > 2.4) mctx.fillText(r.id, X((r.r[0] + r.r[2]) / 2), Y((r.r[1] + r.r[3]) / 2) + 4);
  }
  mctx.strokeStyle = '#fff'; mctx.lineWidth = 1; mctx.strokeRect(X(0), Y(BD), BW * s, BD * s);
  mctx.strokeStyle = '#e8742b'; for (const S of STAIRS) mctx.strokeRect(X(S.x0), Y(15.55), (S.x1 - S.x0) * s, (15.55 - 7.40) * s);
  mctx.fillStyle = '#fff'; mctx.font = 'bold 11px Arial'; mctx.textAlign = 'left'; mctx.fillText(LEVEL_NAME[lvl], 6, 14);
  mctx.fillText('← stradă (vest) · N ↑', 6, W - 6);
  const px = X(player.x), py = Y(player.y), yaw = camera.rotation.y;
  mctx.save(); mctx.translate(px, py); mctx.rotate(-yaw); mctx.fillStyle = '#e53935';
  mctx.beginPath(); mctx.moveTo(0, -9); mctx.lineTo(6, 7); mctx.lineTo(0, 3); mctx.lineTo(-6, 7); mctx.closePath(); mctx.fill(); mctx.restore();
}
let flashT = 0; const flashEl = document.getElementById('flash');
function flash(t) { flashEl.textContent = t; flashEl.classList.remove('hidden'); flashT = 2.5; }

// ------------------------------------------------------------ bucla
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); composer?.setSize(innerWidth, innerHeight); dirty = true; });
addEventListener('keydown', e => { if (e.code === 'KeyQ') { HQ = !HQ; flash(HQ ? 'Calitate înaltă (umbre de contact)' : 'Calitate rapidă'); dirty = true; } });
if (qs.has('cam')) {   // mod captură (pentru imagini statice): ?cam=x,y,h,yawDeg,pitchDeg
  const [x, y, h, yw, pt] = qs.get('cam').split(',').map(Number);
  setPose({ x, y, h, yawDeg: yw, pitch: THREE.MathUtils.degToRad(pt || 0) });
  document.body.classList.add('capture'); card.style.display = 'none';
  Promise.all([CAR_MODEL, SKY, OPT_READY]).then(() => { const p = player; updateEnv(p.x > 0 && p.x < BW && p.y > 0 && p.y < BD); placeLights(); draw(); window.READY = true; });
} else {
  let frame = 0, lastPose = '', idle = 0, hqDone = false;
  renderer.setAnimationLoop(() => {
    if (!sceneReady || renderer.getContext().isContextLost()) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    update(dt); const doorsMoving = updateDoors(dt);
    const pose = camera.position.x.toFixed(3) + ',' + camera.position.y.toFixed(3) + ',' + camera.position.z.toFixed(3) + ',' + camera.rotation.x.toFixed(4) + ',' + camera.rotation.y.toFixed(4);
    const moved = pose !== lastPose; lastPose = pose;
    if (frame++ % 6 === 0) { pick(); roomEl.textContent = currentRoom(); drawMap(); showConcept(currentKey()); }
    if (flashT > 0) { flashT -= dt; if (flashT <= 0) flashEl.classList.add('hidden'); }
    if (moved || doorsMoving || dirty) {
      if (moved && frame % 10 === 1) placeLights();
      updateEnv(player.x > 0 && player.x < BW && player.y > 0 && player.y < BD);
      renderer.render(scene, camera);          // în mișcare: randare directă, fără post-procesare
      idle = 0; hqDone = false; dirty = false;
    } else if (!hqDone) {
      idle += dt;
      if (idle > 0.25) { placeLights(); draw(); hqDone = true; }   // pe loc: un cadru de calitate (ocluzie ambientală)
    }
  });
}
// acces pentru testare automată (fără efect în utilizare)
window.APP = { player, keys, update, updateDoors, useLift, setPose, camera, blocked, ROOMS, items, colliders, eqBoxes, doors, scene, surfacesAt, teleport, TP, setPlanView };
OPT_READY.then(() => { const status = document.getElementById('render-status'); if (status?.getAttribute('role') === 'status') status.remove(); }).catch(window.reportRenderError);
window.PERF = () => { const c = {}; scene.traverse(o => { if (o.isMesh) { let r = o; while (r.parent && r.parent !== scene) r = r.parent; c[r.name || r.type] = (c[r.name || r.type] || 0) + 1; } }); renderer.render(scene, camera); return { meshes: c, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, progs: renderer.info.programs.length, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; };
