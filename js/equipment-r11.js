// R11 · machete didactice, aparatură și mobilier noi pentru planșele rev. C (etaj 2: drone + sală multimedia;
// parter / etaj 1: stațiile desenate în A03/A04). Convenție: obiectul are fața utilizatorului spre +z, baza la y = 0.
import * as THREE from 'three';
import { labelTex, screenTex, T } from './textures.js';

const C = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.1 }, o));
const M = {
  frame: C(0x3b4045, { metalness: 0.5, roughness: 0.45 }), alu: C(0xc9ced2, { metalness: 0.8, roughness: 0.3 }), steel: C(0xb4bbc1, { metalness: 0.8, roughness: 0.3 }),
  dark: C(0x24292e, { roughness: 0.5 }), black: C(0x111214), white: C(0xf3f3f1, { roughness: 0.5 }), grey: C(0x8a939b, { metalness: 0.5, roughness: 0.4 }),
  red: C(0xc0392b, { roughness: 0.4, metalness: 0.3 }), yellow: C(0xf2b705, { roughness: 0.5 }), orange: C(0xff7a00, { roughness: 0.5 }), blue: C(0x1f5fa8, { roughness: 0.4, metalness: 0.3 }),
  green: C(0x2e7d32), pcb: C(0x13612e, { roughness: 0.5 }), rubber: C(0x1a1a1a, { roughness: 0.9 }), copper: C(0xb87333, { metalness: 0.8, roughness: 0.3 }),
  granite: C(0x2b2d30, { roughness: 0.25, metalness: 0.1 }), wood: new THREE.MeshStandardMaterial({ map: T.wood([1, 1]), roughness: 0.6 }),
  walnut: new THREE.MeshStandardMaterial({ map: T.wood([1, 1]), color: 0x8a5a36, roughness: 0.42 }), brass: C(0xc8a24a, { metalness: 0.9, roughness: 0.25 }),
  velvet: new THREE.MeshStandardMaterial({ color: 0x5b2346, roughness: 0.95 }), velvetDark: new THREE.MeshStandardMaterial({ color: 0x3f1631, roughness: 1 }),
  net: new THREE.MeshStandardMaterial({ color: 0x1d2a33, transparent: true, opacity: 0.32, roughness: 0.9, side: THREE.DoubleSide, depthWrite: false }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x9fbfd6, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false }),
  fabric: C(0xd8cdb8, { roughness: 0.95 }), led: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 1.6 }),
  chair: C(0x2f3a45, { roughness: 0.7 }), lipo: C(0xd4a017, { roughness: 0.45, metalness: 0.3 }),
};
const scr = (kind, seed) => new THREE.MeshBasicMaterial({ map: screenTex(kind, seed) });
function B(g, w, h, d, mat, x = 0, y = 0, z = 0, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; g.add(m); return m; }
function Cy(g, r, h, mat, x = 0, y = 0, z = 0, axis = 'y', seg = 20, r2) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r2 ?? r, h, seg), mat);
  if (axis === 'x') { m.rotation.z = Math.PI / 2; m.position.set(x, y, z); } else if (axis === 'z') { m.rotation.x = Math.PI / 2; m.position.set(x, y, z); } else m.position.set(x, y + h / 2, z);
  m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
function screen(g, w, h, kind, seed, x, y, z, ry = 0) { B(g, w + 0.03, h + 0.03, 0.03, M.black, x, y - 0.015, z, ry); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), scr(kind, seed)); s.position.set(x + Math.sin(ry) * 0.017, y + h / 2, z + Math.cos(ry) * 0.017); s.rotation.y = ry; g.add(s); return s; }
function plate(g, lines, w, x, y, z, ry = 0, bg = '#1d2b3a') { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({ map: labelTex(lines, { bg }), roughness: 0.6 })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; }
function tube(g, a, b, r, mat) { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, p.distanceTo(q), 10), mat); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); m.castShadow = true; g.add(m); return m; }

// ------------------------------------------------------------------ mobilier comun
export function table(w, d, h = 0.75, top = M.wood) {
  const g = new THREE.Group(); B(g, w, 0.035, d, top, 0, h - 0.035, 0);
  for (const [x, z] of [[-w / 2 + 0.04, -d / 2 + 0.04], [w / 2 - 0.04, -d / 2 + 0.04], [-w / 2 + 0.04, d / 2 - 0.04], [w / 2 - 0.04, d / 2 - 0.04]]) B(g, 0.04, h - 0.035, 0.04, M.frame, x, 0, z);
  return g;
}
export function stool() { const g = new THREE.Group(); Cy(g, 0.16, 0.035, M.dark, 0, 0.62, 0); Cy(g, 0.022, 0.6, M.steel, 0, 0.02, 0); Cy(g, 0.2, 0.02, M.steel, 0, 0, 0); Cy(g, 0.15, 0.012, M.steel, 0, 0.28, 0); return g; }
export function officeChair(col = M.chair) {
  const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; tube(g, [0, 0.06, 0], [Math.cos(a) * 0.3, 0.04, Math.sin(a) * 0.3], 0.015, M.dark); Cy(g, 0.025, 0.03, M.rubber, Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3); }
  Cy(g, 0.025, 0.36, M.steel, 0, 0.06, 0); B(g, 0.48, 0.07, 0.46, col, 0, 0.44, 0); B(g, 0.46, 0.55, 0.06, col, 0, 0.55, -0.22); return g;
}
export function teacherDesk(w = 1.2, d = 0.6) {   // catedră: blat, panou frontal, laptop, scaun
  const g = new THREE.Group(); B(g, w, 0.035, d, M.wood, 0, 0.74, 0); B(g, w, 0.7, 0.02, M.grey, 0, 0.04, d / 2 - 0.02);
  for (const x of [-w / 2 + 0.03, w / 2 - 0.03]) B(g, 0.03, 0.74, d, M.grey, x, 0, 0);
  const lp = new THREE.Group(); B(lp, 0.33, 0.015, 0.23, M.dark); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.2), scr('cad', 3)); s.position.set(0, 0.11, -0.11); s.rotation.x = -0.25; lp.add(s); lp.position.set(0, 0.775, 0); g.add(lp);
  const c = officeChair(); c.position.set(0, 0, -d / 2 - 0.35); g.add(c); return g;
}
export function seminarChair() {   // scaun cu pupitru rabatabil (A04: 50 scaune + 1 loc PMR); privește spre +z
  const g = new THREE.Group(); B(g, 0.44, 0.05, 0.42, M.chair, 0, 0.45, 0); B(g, 0.42, 0.4, 0.04, M.chair, 0, 0.5, -0.2);
  for (const [x, z] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) B(g, 0.025, 0.45, 0.025, M.steel, x, 0, z);
  B(g, 0.3, 0.02, 0.24, M.wood, 0.12, 0.7, 0.2); B(g, 0.02, 0.25, 0.02, M.steel, 0.22, 0.45, 0.05); return g;
}
export function velvetArmchair(n = 1) {   // fotoliu de sală de spectacol, catifea aubergine, cotiere nuc cu plăcuță de alamă
  const g = new THREE.Group();
  B(g, 0.5, 0.12, 0.46, M.velvet, 0, 0.36, 0.02); B(g, 0.52, 0.66, 0.1, M.velvet, 0, 0.42, -0.22); B(g, 0.46, 0.58, 0.04, M.velvetDark, 0, 0.44, -0.28);
  for (const x of [-0.29, 0.29]) { B(g, 0.06, 0.66, 0.52, M.walnut, x, 0, -0.02); B(g, 0.065, 0.02, 0.12, M.brass, x, 0.5, 0.2); }
  B(g, 0.08, 0.02, 0.05, M.brass, 0, 0.9, -0.28); return g;
}
export function whiteboardWall(w = 3.6) { const g = new THREE.Group(); B(g, w, 1.2, 0.03, C(0xfafafa, { roughness: 0.15 }), 0, 0.9, 0); B(g, w, 0.05, 0.1, M.alu, 0, 0.85, 0.03); return g; }
export function screenWall(w = 2.7) { const g = new THREE.Group(); B(g, w + 0.1, 0.1, 0.12, M.white, 0, 2.85, 0); B(g, w, w * 0.5625, 0.005, C(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.15 }), 0, 2.8 - w * 0.5625, 0.04); return g; }
export function wallDisplay(w = 1.6, kind = 'cad', seed = 4, h = 1.2) { const g = new THREE.Group(); screen(g, w, w * 0.5625, kind, seed, 0, h, 0.03); B(g, 0.3, 0.2, 0.03, M.dark, 0, h + w * 0.28 - 0.1, 0); return g; }

// ------------------------------------------------------------------ parter
export function receptionDesk(len = 2.1) {
  const g = new THREE.Group(); B(g, len, 1.08, 0.35, M.walnut, 0, 0, 0.15); B(g, len + 0.05, 0.03, 0.42, M.white, 0, 1.08, 0.15); B(g, len, 0.72, 0.6, M.white, 0, 0, -0.2); B(g, len, 0.03, 0.62, M.walnut, 0, 0.72, -0.2);
  screen(g, 0.52, 0.3, 'cad', 9, -0.4, 0.78, -0.3); plate(g, ['RECEPȚIE · INFO'], 0.6, 0, 0.75, 0.33, 0, '#157c83'); const c = officeChair(); c.position.set(0, 0, -0.75); g.add(c); return g;
}
export function infoTotem() { const g = new THREE.Group(); B(g, 0.5, 0.06, 0.4, M.dark); B(g, 0.06, 1.1, 0.06, M.steel, 0, 0.06, 0); screen(g, 0.55, 0.98, 'cad', 11, 0, 1.0, 0.04); return g; }
export function accessReader() { const g = new THREE.Group(); B(g, 0.12, 1.05, 0.12, M.steel); B(g, 0.1, 0.14, 0.04, M.dark, 0, 1.05, 0.03); return g; }
export function graniteTable(w = 2.2, d = 0.9) {   // masă de măsurare cu placă de granit și trusa de metrologie
  const g = new THREE.Group(); B(g, w, 0.72, d, C(0x6b747c, { metalness: 0.5 }), 0, 0, 0); B(g, w, 0.12, d, M.granite, 0, 0.72, 0);
  const ix = (x, z) => { Cy(g, 0.03, 0.22, M.steel, x, 0.84, z); B(g, 0.12, 0.03, 0.03, M.steel, x + 0.05, 1.0, z); Cy(g, 0.03, 0.02, M.white, x + 0.1, 1.0, z + 0.02, 'z'); };
  ix(-0.7, 0); ix(0.2, -0.15);
  B(g, 0.3, 0.02, 0.06, M.steel, -0.2, 0.84, 0.2); B(g, 0.15, 0.05, 0.08, M.red, 0.6, 0.84, 0.2); Cy(g, 0.05, 0.14, M.steel, 0.8, 0.84, -0.2);
  plate(g, ['Metrologie MAI', 'micrometre · comparatoare · calibre'], 0.6, 0, 0.5, d / 2 + 0.005); return g;
}
export function carCutawayPlinth(carObj) { const g = new THREE.Group(); B(g, 4.0, 0.14, 1.75, M.dark); if (carObj) { carObj.position.y = 0.14; carObj.rotation.y = 0; g.add(carObj); } B(g, 2.0, 0.6, 0.02, C(0xb3261e, { roughness: 0.45 }), 0.4, 0.5, 0.92); plate(g, ['Autoturism didactic secționat'], 0.8, -1.4, 0.4, 0.88); return g; }
export function alignerTower() { const g = new THREE.Group(); B(g, 0.7, 0.06, 0.5, M.dark); B(g, 0.12, 2.2, 0.12, M.grey, 0, 0.06, 0); B(g, 2.6, 0.12, 0.14, M.grey, 0, 2.1, 0); for (const x of [-1.2, 1.2]) B(g, 0.2, 0.16, 0.2, M.dark, x, 2.0, 0.05); screen(g, 0.6, 0.36, 'diag', 5, 0, 1.2, 0.08); return g; }
export function scissorLift(carObj) { const g = new THREE.Group(); for (const x of [-0.55, 0.55]) { B(g, 0.5, 0.12, 4.4, M.red, x, 0.62, 0); B(g, 0.6, 0.2, 4.0, M.dark, x, 0, 0); tube(g, [x, 0.2, -1.4], [x, 0.62, 1.4], 0.04, M.steel); tube(g, [x, 0.2, 1.4], [x, 0.62, -1.4], 0.04, M.steel); for (const z of [-1.55, 1.55]) Cy(g, 0.17, 0.02, M.alu, x, 0.74, z); } if (carObj) { carObj.rotation.y = Math.PI / 2; carObj.position.y = 0.74; g.add(carObj); } return g; }
export function flammableCabinet(w = 0.9, label = 'Uleiuri / deșeuri EI60') { const g = new THREE.Group(); B(g, w, 1.9, 0.6, M.yellow); B(g, 0.02, 1.7, 0.01, M.dark, 0, 0.1, 0.3); plate(g, [label], w * 0.8, 0, 1.55, 0.305, 0, '#b3261e'); return g; }
export function lockerBank(n = 8) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { B(g, 0.4, 1.8, 0.5, C(0x5b7c99, { metalness: 0.4 }), -((n - 1) * 0.4) / 2 + i * 0.4, 0.1, 0); B(g, 0.02, 0.15, 0.01, M.dark, -((n - 1) * 0.4) / 2 + i * 0.4 + 0.12, 1.1, 0.25); } return g; }
export function showerCabin() { const g = new THREE.Group(); B(g, 0.9, 0.06, 0.9, M.white); B(g, 0.9, 2.0, 0.02, M.glass, 0, 0.06, 0.44); B(g, 0.02, 2.0, 0.9, M.glass, -0.44, 0.06, 0); Cy(g, 0.012, 1.1, M.steel, 0.3, 1.0, -0.4); Cy(g, 0.09, 0.02, M.steel, 0.3, 2.1, -0.3); return g; }
export function metalShelf(len = 3.4, d = 0.5) { const g = new THREE.Group(); for (const x of [-len / 2 + 0.03, len / 2 - 0.03]) for (const z of [-d / 2 + 0.03, d / 2 - 0.03]) B(g, 0.04, 2.0, 0.04, M.blue, x, 0, z); for (let k = 0; k < 5; k++) { B(g, len, 0.03, d, M.grey, 0, 0.1 + k * 0.45, 0); for (let i = 0; i < 6; i++) B(g, 0.35, 0.22, 0.3, [M.orange, M.blue, M.dark][(i + k) % 3], -len / 2 + 0.35 + i * (len - 0.7) / 5, 0.13 + k * 0.45, 0); } return g; }
export function inverterPanel() { const g = new THREE.Group(); B(g, 0.6, 0.8, 0.22, M.white, 0, 1.0, 0); screen(g, 0.14, 0.08, 'diag', 7, 0, 1.55, 0.115); plate(g, ['Invertor PV'], 0.4, 0, 1.25, 0.115); return g; }
export function electricBoard() { const g = new THREE.Group(); B(g, 0.85, 1.9, 0.35, C(0xd5d8da, { metalness: 0.3 })); B(g, 0.01, 1.6, 0.02, M.dark, 0, 0.15, 0.18); plate(g, ['TE · tablou general'], 0.5, 0, 1.6, 0.18, 0, '#b3261e'); return g; }
export function archiveCabinet(len = 1.85) { const g = new THREE.Group(); B(g, len, 2.0, 0.55, C(0xb9bec3, { metalness: 0.3 })); for (let i = 0; i < Math.round(len / 0.46); i++) for (let k = 0; k < 4; k++) B(g, 0.08, 0.02, 0.01, M.dark, -len / 2 + 0.23 + i * 0.46, 0.3 + k * 0.48, 0.28); return g; }
export function wcStallDoor() { const g = new THREE.Group(); B(g, 0.6, 1.8, 0.03, C(0xd9dcdf), 0, 0.15, 0); return g; }
export function urinal() { const g = new THREE.Group(); B(g, 0.38, 0.6, 0.32, M.white, 0, 0.55, 0); return g; }
export function slopSink(len = 1.9) { const g = new THREE.Group(); B(g, len, 0.85, 0.45, M.steel); B(g, 0.6, 0.25, 0.4, M.white, -0.5, 0.6, 0.02); B(g, 0.06, 1.2, 0.06, M.steel, 0.7, 0.85, -0.15); return g; }

// ------------------------------------------------------------------ etaj 1: standuri pe mese 160×80 (A04)
// Stand didactic: dulap-bază 1,6 × 0,8 m cu panou vertical și componente reale; plăcuță cu disciplina.
export function didacticStand(title, sub, kind = 'inj', w = 1.6, d = 0.8) {
  const g = new THREE.Group(); B(g, w, 0.8, d, C(0x3d4852, { metalness: 0.3 }), 0, 0, 0); B(g, w, 0.04, d, M.steel, 0, 0.8, 0);
  B(g, w - 0.1, 0.95, 0.04, M.frame, 0, 0.84, -d / 2 + 0.08); const pan = B(g, w - 0.16, 0.85, 0.01, C(0xe9ecee), 0, 0.89, -d / 2 + 0.105);
  const top = 0.84, zf = -d / 2 + 0.12;
  const comp = (x, y, w2, h2, mat) => B(g, w2, h2, 0.06, mat, x, y, zf + 0.03);
  if (kind === 'inj') { for (let i = 0; i < 4; i++) { Cy(g, 0.02, 0.14, M.dark, -0.45 + i * 0.12, top + 0.45, zf + 0.05); Cy(g, 0.03, 0.08, M.red, -0.45 + i * 0.12, top + 0.62, zf + 0.05); } comp(0.35, top + 0.35, 0.3, 0.2, M.dark); comp(0.35, top + 0.62, 0.22, 0.12, M.alu); Cy(g, 0.11, 0.24, M.steel, -0.1, top + 0.05, 0.05, 'x'); }
  if (kind === 'abs') { Cy(g, 0.17, 0.03, M.steel, -0.4, top + 0.25, 0.05, 'z'); B(g, 0.12, 0.1, 0.1, M.red, -0.25, top + 0.25, 0.05); comp(0.25, top + 0.3, 0.32, 0.22, M.alu); for (let i = 0; i < 4; i++) Cy(g, 0.012, 0.08, M.dark, 0.1 + i * 0.1, top + 0.65, zf + 0.04, 'z'); }
  if (kind === 'can') { for (let i = 0; i < 5; i++) { comp(-0.6 + i * 0.3, top + 0.55, 0.2, 0.14, M.pcb); B(g, 0.02, 0.01, 0.01, M.green, -0.6 + i * 0.3, top + 0.7, zf + 0.06); } tube(g, [-0.65, top + 0.4, zf + 0.06], [0.65, top + 0.4, zf + 0.06], 0.006, M.orange); tube(g, [-0.65, top + 0.38, zf + 0.06], [0.65, top + 0.38, zf + 0.06], 0.006, M.green); }
  if (kind === 'sens') { for (let i = 0; i < 6; i++) Cy(g, 0.025, 0.08, [M.dark, M.blue, M.alu][i % 3], -0.55 + i * 0.22, top + 0.55, zf + 0.06, 'z'); comp(0.3, top + 0.2, 0.25, 0.2, M.dark); Cy(g, 0.06, 0.12, M.alu, -0.3, top + 0.04, 0.1); }
  if (kind === 'hsd') { Cy(g, 0.2, 0.3, M.steel, -0.3, top + 0.22, 0.05, 'x'); Cy(g, 0.14, 0.25, M.orange, 0.15, top + 0.18, 0.05, 'x'); comp(0.45, top + 0.45, 0.3, 0.25, M.dark); tube(g, [0.2, top + 0.25, 0.1], [0.45, top + 0.55, zf + 0.06], 0.012, M.orange); }
  if (kind === 'bms') { for (let i = 0; i < 8; i++) B(g, 0.1, 0.18, 0.12, M.blue, -0.5 + i * 0.12, top, 0.1); comp(0.45, top + 0.5, 0.3, 0.2, M.pcb); tube(g, [-0.5, top + 0.2, 0.1], [0.45, top + 0.5, zf + 0.06], 0.008, M.orange); }
  if (kind === 'iso') { B(g, 0.32, 0.16, 0.24, M.yellow, -0.3, top, 0.1); screen(g, 0.14, 0.08, 'scope', 7, -0.3, top + 0.09, 0.225); B(g, 0.9, 0.01, 0.5, C(0xb02020), 0.25, top, 0.05); B(g, 0.12, 0.12, 0.05, M.dark, 0.15, top + 0.01, 0.0); }
  if (kind === 'ev') { B(g, 0.32, 0.55, 0.15, M.white, -0.35, top + 0.25, zf + 0.08); Cy(g, 0.02, 0.6, M.dark, -0.1, top + 0.2, zf + 0.12); B(g, 0.45, 0.3, 0.3, M.dark, 0.35, top, 0.05); screen(g, 0.2, 0.12, 'diag', 8, 0.35, top + 0.32, 0.21); }
  if (kind === 'daq') { const lp = new THREE.Group(); B(lp, 0.33, 0.015, 0.23, M.dark); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.2), scr('scope', 12)); s.position.set(0, 0.11, -0.11); s.rotation.x = -0.25; lp.add(s); lp.position.set(-0.3, top + 0.005, 0.1); g.add(lp); B(g, 0.17, 0.05, 0.13, M.blue, 0.1, top, 0.1); for (let i = 0; i < 4; i++) B(g, 0.04, 0.04, 0.04, M.orange, 0.3 + i * 0.08, top, 0.15); Cy(g, 0.16, 0.05, M.dark, 0.5, top + 0.1, -0.05, 'z'); }
  if (kind === 'x431') { B(g, 0.3, 0.2, 0.06, M.dark, -0.4, top, 0.05); screen(g, 0.26, 0.15, 'diag', 13, -0.4, top + 0.03, 0.085); B(g, 0.35, 0.12, 0.25, C(0x7a8288, { metalness: 0.5 }), 0.15, top, 0.0); for (let i = 0; i < 3; i++) B(g, 0.03, 0.02, 0.03, M.dark, 0.05 + i * 0.08, top + 0.12, 0.08); comp(0.45, top + 0.45, 0.25, 0.3, M.pcb); }
  if (kind === 'scope') { B(g, 0.34, 0.17, 0.15, C(0xd9dcdf), -0.35, top, 0.0); screen(g, 0.17, 0.11, 'scope', 5, -0.41, top + 0.03, 0.08); B(g, 0.22, 0.13, 0.25, M.dark, 0.05, top, 0.0); B(g, 0.5, 0.3, 0.06, M.dark, 0.45, top + 0.3, zf + 0.05); screen(g, 0.44, 0.24, 'diag', 6, 0.45, top + 0.33, zf + 0.085); }
  plate(g, [title, sub], 0.7, 0, 0.55, d / 2 + 0.006); return g;
}
export function partsTable(title, sub, items, w = 1.9, d = 0.9) {   // masă cu subansamble secționate (CCA)
  const g = new THREE.Group(); B(g, w, 0.82, d, C(0x6b747c, { metalness: 0.5 })); B(g, w, 0.03, d, C(0x1e2226), 0, 0.82, 0);
  items.forEach((f, i) => { const o = f(); o.scale.setScalar(1.15); o.position.set(-w / 2 + w * (i + 0.5) / items.length, 0.85, -0.05); g.add(o); });
  plate(g, [title, sub], 0.7, 0, 0.5, d / 2 + 0.006); return g;
}
export function tallCabinets(len = 6.8, label = 'Componente / senzori') { const g = new THREE.Group(), n = Math.round(len / 0.85); for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n; B(g, len / n - 0.01, 2.0, 0.55, C(0xb9bec3, { metalness: 0.3 }), x, 0, 0); B(g, 0.01, 1.8, 0.01, M.dark, x, 0.1, 0.28); B(g, 0.02, 0.14, 0.02, M.dark, x + 0.05, 1.0, 0.29); } plate(g, [label], 0.8, 0, 2.1, 0.28); return g; }
export function dielectricMat(w, d) { const g = new THREE.Group(); B(g, w, 0.006, d, C(0x2a2d30, { roughness: 0.95 })); return g; }
export function printerBench() { const g = table(1.7, 0.7, 0.75, M.grey); for (const x of [-0.42, 0.42]) { B(g, 0.6, 0.62, 0.55, M.dark, x, 0.75, 0); B(g, 0.5, 0.45, 0.01, M.glass, x, 0.82, 0.28); B(g, 0.3, 0.2, 0.3, M.orange, x, 0.85, 0); } return g; }

// ------------------------------------------------------------------ etaj 2: laboratoare de drone
export function quadDrone(scale = 1, lit = true) {
  const g = new THREE.Group(), s = scale; B(g, 0.14 * s, 0.05 * s, 0.14 * s, M.dark, 0, 0, 0);
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { tube(g, [0, 0.025 * s, 0], [x * 0.16 * s, 0.025 * s, z * 0.16 * s], 0.008 * s, M.dark); Cy(g, 0.02 * s, 0.03 * s, M.steel, x * 0.16 * s, 0.03 * s, z * 0.16 * s); Cy(g, 0.075 * s, 0.004 * s, M.rubber, x * 0.16 * s, 0.065 * s, z * 0.16 * s); }
  if (lit) Cy(g, 0.008, 0.008, M.led, 0, 0.05 * s, 0.07 * s); for (const z of [-0.08, 0.08]) B(g, 0.16 * s, 0.01 * s, 0.01 * s, M.dark, 0, -0.04 * s, z * s); return g;
}
export function netPanel(len, h = 3.7) {   // latură a incintei de zbor: plasă pe stâlpi (A04.1/A04.2)
  const g = new THREE.Group(); for (const x of [-len / 2, len / 2]) B(g, 0.08, h, 0.08, M.dark, x, 0, 0);
  B(g, len, 0.06, 0.06, M.dark, 0, h - 0.06, 0); const n = new THREE.Mesh(new THREE.PlaneGeometry(len, h - 0.1), M.net); n.position.set(0, (h - 0.1) / 2 + 0.05, 0); g.add(n); return g;
}
export function netRoof(w, d, h = 3.7) { const g = new THREE.Group(); const n = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M.net); n.rotation.x = -Math.PI / 2; n.position.y = h; g.add(n); return g; }
export function mocapCamera() { const g = new THREE.Group(); B(g, 0.1, 0.08, 0.14, M.dark, 0, 0, 0); Cy(g, 0.04, 0.03, M.red, 0, 0.04, 0.085, 'z'); return g; }
export function landingPad(w = 2.4, d = 1.2) { const g = new THREE.Group(); B(g, w, 0.008, d, C(0x2b5d84)); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshStandardMaterial({ map: labelTex(['H'], { bg: '#2b5d84', w: 256, h: 256 }), transparent: true })); m.rotation.x = -Math.PI / 2; m.position.y = 0.01; g.add(m); return g; }
export function gcsTable(n = 3, len = 3.0) {   // masă de control (GCS / pilot) cu laptopuri, radiocomenzi, ochelari FPV
  const g = table(len, 0.8, 0.75, M.grey);
  for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n; screen(g, 0.5, 0.29, 'diag', 30 + i, x, 0.8, -0.25); B(g, 0.2, 0.05, 0.12, M.dark, x - 0.2, 0.75, 0.15); B(g, 0.16, 0.05, 0.06, M.dark, x + 0.18, 0.75, 0.1); const c = officeChair(); c.position.set(x, 0, 0.75); c.rotation.y = Math.PI; g.add(c); (g.userData.chairs ||= []).push([x, 0.75]); }
  return g;
}
export function lipoCabinet() { const g = new THREE.Group(); B(g, 0.9, 1.1, 0.6, M.lipo); B(g, 0.85, 0.02, 0.02, M.dark, 0, 0.55, 0.3); Cy(g, 0.05, 0.12, M.steel, 0.3, 1.1, 0); plate(g, ['LiPo · dulap ignifug ventilat'], 0.7, 0, 0.85, 0.305, 0, '#b3261e'); return g; }
export function droneRack(len = 2.0) { const g = new THREE.Group(); B(g, len, 1.8, 0.6, C(0xdfe3e6, { metalness: 0.3 })); for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) { const d = quadDrone(1.4, false); d.position.set(-len / 2 + 0.4 + i * (len - 0.8) / 2, 0.35 + k * 0.5, 0.05); g.add(d); } B(g, 0.6, 1.8, 0.62, M.dark, len / 2 - 0.3, 0, 0); for (let k = 0; k < 6; k++) B(g, 0.5, 0.06, 0.02, M.green, len / 2 - 0.3, 0.3 + k * 0.22, 0.31); plate(g, ['Flotă drone + server motion capture'], 0.9, -0.2, 1.95, 0.305); return g; }
export function gpuDesk() {   // masă dublă cu 2 stații GPU (monitor 27″, unitate, tastatură), scaune la +z
  const g = table(1.6, 0.7, 0.75); for (const x of [-0.4, 0.4]) { screen(g, 0.6, 0.34, 'cad', Math.round(x * 10) + 20, x, 0.8, -0.22); B(g, 0.44, 0.02, 0.14, M.dark, x, 0.75, 0.08); B(g, 0.2, 0.45, 0.45, M.dark, x + (x < 0 ? -0.25 : 0.25), 0, -0.1); const c = officeChair(); c.position.set(x, 0, 0.6); c.rotation.y = Math.PI; g.add(c); (g.userData.chairs ||= []).push([x, 0.6]); }
  return g;
}
export function flightSim() {   // simulator de zbor / HIL: scaun, 3 monitoare, joystick, stație radio, autopilot real
  const g = new THREE.Group(); B(g, 1.35, 0.08, 1.5, M.dark); const c = officeChair(C(0x203040)); c.position.set(0, 0.08, 0.35); c.rotation.y = Math.PI; g.add(c);
  B(g, 1.3, 0.04, 0.4, M.grey, 0, 0.75, -0.45); for (const [x, ry] of [[-0.6, 0.5], [0, 0], [0.6, -0.5]]) screen(g, 0.6, 0.34, 'diag', 40 + Math.round(x * 10), x, 0.82, -0.55, ry);
  Cy(g, 0.02, 0.25, M.dark, -0.3, 0.6, 0.05); Cy(g, 0.02, 0.2, M.dark, 0.3, 0.6, 0.05); B(g, 0.12, 0.04, 0.1, M.pcb, 0.4, 0.79, -0.35); plate(g, ['Simulator zbor / HIL'], 0.5, 0, 0.4, 0.755); return g;
}
export function videoWall2x2(w = 3.6) { const g = new THREE.Group(), sw = w / 2 - 0.02, sh = sw * 0.5625; for (const i of [0, 1]) for (const j of [0, 1]) screen(g, sw, sh, 'diag', 50 + i * 2 + j, -w / 4 + i * w / 2, 0.9 + j * (sh + 0.02), 0.03); B(g, 0.6, 0.15, 0.12, M.dark, 0, 0.7, 0.05); return g; }
export function windTunnel() {   // tunel aerodinamic în circuit deschis, secțiune de test 0,5 × 0,5 m, balanță 6 componente
  const g = new THREE.Group(); const f = C(0xdfe3e6, { metalness: 0.3 });
  const shape = (x0, x1, a0, a1) => { const geo = new THREE.CylinderGeometry(a1, a0, x1 - x0, 4, 1, true); geo.rotateY(Math.PI / 4); geo.rotateZ(-Math.PI / 2); const m = new THREE.Mesh(geo, f); m.position.set((x0 + x1) / 2, 0.95, 0); m.material.side = THREE.DoubleSide; m.castShadow = true; g.add(m); };
  shape(-2.9, -1.4, 1.1, 0.36); B(g, 1.3, 0.52, 0.52, M.glass, -0.75, 0.69, 0); for (const z of [-0.27, 0.27]) B(g, 1.3, 0.04, 0.04, M.frame, -0.75, 0.69, z); shape(-0.1, 2.3, 0.36, 0.75);
  Cy(g, 0.72, 0.5, M.dark, 2.55, 0.95, 0, 'x', 28); Cy(g, 0.65, 0.04, M.steel, 2.82, 0.95, 0, 'x', 28);
  for (const x of [-2.4, -0.75, 1.0, 2.5]) for (const z of [-0.45, 0.45]) B(g, 0.06, 0.55, 0.06, M.frame, x, 0, z);
  B(g, 0.3, 0.3, 0.3, M.dark, -0.75, 0.0, 0); Cy(g, 0.015, 0.4, M.steel, -0.75, 0.3, 0); B(g, 0.25, 0.03, 0.08, M.white, -0.75, 0.7, 0);
  screen(g, 0.5, 0.29, 'scope', 61, 0.6, 1.25, 0.6); plate(g, ['Tunel aerodinamic didactic', 'secțiune test 0,5 × 0,5 m · balanță 6 comp.'], 0.8, -0.75, 0.3, 0.32); return g;
}
export function thrustCage(len = 3.6, d = 1.6) {   // 2 bancuri de tracțiune motor–elice în incintă de protecție
  const g = new THREE.Group(); for (const x of [-len / 2, len / 2]) for (const z of [-d / 2, d / 2]) B(g, 0.05, 1.6, 0.05, M.dark, x, 0, z);
  for (const [w, dd, x, z] of [[len, 0.01, 0, -d / 2], [len, 0.01, 0, d / 2], [0.01, d, -len / 2, 0], [0.01, d, len / 2, 0]]) { const n = new THREE.Mesh(new THREE.BoxGeometry(w, 1.5, dd), M.net); n.position.set(x, 0.85, z); g.add(n); }
  for (const x of [-0.9, 0.9]) { B(g, 1.0, 0.8, 0.6, M.grey, x, 0, 0); B(g, 0.06, 0.4, 0.06, M.steel, x, 0.8, 0); Cy(g, 0.04, 0.06, M.dark, x, 1.22, 0.04, 'z'); B(g, 0.6, 0.01, 0.05, M.dark, x, 1.25, 0.08); B(g, 0.12, 0.08, 0.1, M.pcb, x + 0.3, 0.8, 0.1); }
  plate(g, ['Bancuri tracțiune motor–elice', 'tracțiune · cuplu · turație · consum'], 0.8, 0, 0.5, d / 2 + 0.01); return g;
}
export function integrationTable() {   // post de integrare UAV: masă 1,6 × 0,8, stație de lipit, lupă, aspirație fum, dronă în lucru
  const g = table(1.6, 0.8, 0.85, M.grey); B(g, 0.2, 0.1, 0.14, M.dark, -0.55, 0.85, -0.2); Cy(g, 0.006, 0.18, M.steel, -0.42, 0.9, -0.2);
  Cy(g, 0.012, 0.45, M.dark, 0.55, 0.85, -0.3); Cy(g, 0.1, 0.03, M.led, 0.55, 1.28, -0.2); tube(g, [0.3, 0.86, -0.32], [0.1, 1.05, -0.1], 0.03, C(0xd0d4d8));
  const d = quadDrone(1.6); d.position.set(0, 0.9, 0.05); g.add(d); return g;
}
export function electronicsBench(len = 3.4) {   // osciloscop 4 canale, surse programabile, analizor logic / spectru, kituri FPGA
  const g = table(len, 0.8, 0.85, M.grey); B(g, len, 0.4, 0.3, M.frame, 0, 0.85, -0.25);
  for (const [i, kind] of ['scope', 'diag', 'scope', 'cad'].entries()) { const x = -len / 2 + 0.45 + i * (len - 0.9) / 3; B(g, 0.36, 0.18, 0.28, C(0xd9dcdf), x, 1.25, -0.25); screen(g, 0.18, 0.11, kind, 70 + i, x - 0.06, 1.28, -0.1); B(g, 0.22, 0.13, 0.25, M.dark, x, 0.85, -0.2); B(g, 0.12, 0.012, 0.09, M.pcb, x + 0.2, 0.85, 0.1); }
  return g;
}
export function kitCabinet(len = 2.2) { const g = new THREE.Group(); B(g, len, 1.1, 0.6, C(0xb9bec3, { metalness: 0.3 })); for (let i = 0; i < 4; i++) B(g, len / 4 - 0.02, 0.02, 0.01, M.dark, -len / 2 + (i + 0.5) * len / 4, 0.6, 0.3); plate(g, ['Kituri FPGA · embedded · IoT · radio'], 0.8, 0, 0.8, 0.305); return g; }
export function serverRack(h = 2.0) { const g = new THREE.Group(); B(g, 0.6, h, 0.9, M.dark); for (let k = 0; k < 10; k++) B(g, 0.5, 0.08, 0.02, k % 3 ? M.frame : M.green, 0, 0.2 + k * 0.17, 0.46); return g; }

// ------------------------------------------------------------------ sala multimedia E2.10 (A04.2)
export function ledWall(w = 4.0, h = 2.25) { const g = new THREE.Group(); B(g, w + 0.1, h + 0.1, 0.12, M.black, 0, 0, 0); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: labelTex(['SIMPOZION · FIMIM', 'Universitatea „Ovidius” din Constanța'], { bg: '#0f2740', w: 1024, h: 576 }) })); s.position.set(0, (h + 0.1) / 2, 0.062); g.add(s); return g; }
export function presidiumTable(len = 3.0) { const g = new THREE.Group(); B(g, len, 0.74, 0.06, M.walnut, 0, 0, 0.24); B(g, len, 0.04, 0.55, M.walnut, 0, 0.74, 0); for (const x of [-len / 2 + 0.05, len / 2 - 0.05]) B(g, 0.05, 0.74, 0.5, M.walnut, x, 0, 0); for (let i = 0; i < 4; i++) { const x = -len / 2 + (i + 0.5) * len / 4; Cy(g, 0.006, 0.4, M.dark, x, 0.78, -0.1); Cy(g, 0.03, 0.02, M.dark, x, 0.78, -0.1); B(g, 0.02, 0.02, 0.18, M.brass, x, 0.79, 0.02); } B(g, 1.0, 0.02, 0.02, M.brass, 0, 0.6, 0.272); return g; }
export function presidiumChair() { const g = new THREE.Group(); B(g, 0.52, 0.1, 0.5, M.velvet, 0, 0.42, 0); B(g, 0.52, 0.6, 0.08, M.velvet, 0, 0.5, -0.22); for (const [x, z] of [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]]) B(g, 0.04, 0.42, 0.04, M.walnut, x, 0, z); return g; }
export function lectern() { const g = new THREE.Group(); B(g, 0.6, 1.0, 0.45, M.walnut, 0, 0, 0); B(g, 0.66, 0.04, 0.55, M.walnut, 0, 1.0, -0.02); screen(g, 0.3, 0.2, 'cad', 81, 0, 1.05, -0.1); Cy(g, 0.006, 0.42, M.dark, 0.2, 1.04, 0.05); B(g, 0.3, 0.06, 0.02, M.brass, 0, 0.7, 0.23); return g; }
export function stageCurtain(h = 3.6, w = 1.2) { const g = new THREE.Group(); for (let i = 0; i < 9; i++) Cy(g, w / 18 + 0.01, h, i % 2 ? M.velvet : M.velvetDark, -w / 2 + i * w / 8, 0, 0); return g; }
export function chandelier() { const g = new THREE.Group(); Cy(g, 0.01, 0.6, M.brass, 0, -0.6, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 8, 40), M.brass); ring.rotation.x = Math.PI / 2; ring.position.y = -0.62; g.add(ring); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; Cy(g, 0.025, 0.12, M.led, Math.cos(a) * 0.42, -0.62, Math.sin(a) * 0.42); } return g; }
export function ptzCamera() { const g = new THREE.Group(); B(g, 0.14, 0.05, 0.14, M.dark); Cy(g, 0.06, 0.1, M.dark, 0, -0.1, 0); Cy(g, 0.03, 0.04, C(0x0a2a4a, { metalness: 0.5, roughness: 0.1 }), 0, -0.07, 0.06, 'z'); return g; }
export function ceilingMic() { const g = new THREE.Group(); B(g, 0.6, 0.04, 0.6, M.white); return g; }
export function platformLift() { const g = new THREE.Group(); B(g, 0.9, 0.06, 0.9, M.steel); for (const x of [-0.43, 0.43]) B(g, 0.04, 1.1, 0.9, M.glass, x, 0.06, 0); B(g, 0.9, 1.1, 0.04, M.glass, 0, 0.06, -0.43); plate(g, ['Platformă PMR'], 0.4, 0, 0.9, 0.46); return g; }
export function hallWallFinish(len, h = 4.05) { const g = new THREE.Group(); B(g, len, 1.1, 0.04, M.walnut, 0, 0, 0); B(g, len, h - 1.1, 0.05, M.fabric, 0, 1.1, -0.005); B(g, len, 0.03, 0.06, M.brass, 0, 1.08, 0.005); return g; }
export function regieDesk(len = 2.6) { const g = new THREE.Group(); B(g, len, 0.75, 0.9, M.dark); B(g, len, 0.04, 0.9, M.walnut, 0, 0.75, 0); for (let i = 0; i < 3; i++) screen(g, 0.6, 0.34, ['cad', 'diag', 'scope'][i], 90 + i, -len / 3 + i * len / 3, 0.85, -0.3); B(g, 0.6, 0.06, 0.3, M.black, -0.5, 0.79, 0.15); for (let i = 0; i < 12; i++) B(g, 0.02, 0.02, 0.05, i % 3 ? M.alu : M.red, -0.75 + i * 0.05, 0.85, 0.15); B(g, 0.5, 0.06, 0.3, M.frame, 0.5, 0.79, 0.15); return g; }
export function wardrobe(len = 1.4) { const g = new THREE.Group(); B(g, len, 1.9, 0.3, M.walnut); Cy(g, 0.012, len - 0.1, M.brass, 0, 1.75, 0.18, 'x'); for (let i = 0; i < 6; i++) B(g, 0.04, 0.12, 0.04, M.brass, -len / 2 + 0.15 + i * (len - 0.3) / 5, 1.6, 0.18); return g; }
export function pmrFloorMark(w = 0.9, d = 1.2) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: labelTex(['♿'], { bg: '#1f5fa8', w: 256, h: 320 }) })); m.rotation.x = -Math.PI / 2; m.position.y = 0.01; g.add(m); return g; }
