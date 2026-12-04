// R11 · amplasament conform planșei de situație rev. C: strada de acces pe latura de vest, alei pavate la sud și est,
// platforma de manevră și parcarea lotului 18 la nord (16 locuri, 1 PMR), ecran verde, volume vecine (lot 21 nord P+3E, lot 3 sud S+P+4E).
// Coordonate în plan (m): x spre est de la axul 1, y spre nord de la axul A; lume: (x, h, −y).
import * as THREE from 'three';
import { T, labelTex } from './textures.js';
import { car } from './equipment.js';

// autoturisme parcate: [x, y, orientat în lungul lui y]
export const LOT18_CARS = [
  [1.87, 37.6, true], [6.83, 37.6, true], [9.31, 37.6, true], [14.27, 37.6, true], [19.23, 37.6, true], [24.19, 37.6, true], [29.15, 37.6, true],
  [6.1, 23.0, true], [8.6, 23.0, true],
];

export function buildSite(scene) {
  const g = new THREE.Group(); g.name = 'amplasament'; scene.add(g);
  const plane = (x0, y0, x1, y1, mat, h = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mat); m.rotation.x = -Math.PI / 2;
    m.position.set((x0 + x1) / 2, h, -(y0 + y1) / 2); m.receiveShadow = true; g.add(m); return m;
  };
  const box = (x0, y0, x1, y1, h0, h1, mat, cast = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h1 - h0, y1 - y0), mat); m.position.set((x0 + x1) / 2, (h0 + h1) / 2, -(y0 + y1) / 2);
    m.castShadow = cast; m.receiveShadow = true; g.add(m); return m;
  };
  const mat = (t, rough = 0.9, color = 0xffffff) => new THREE.MeshStandardMaterial({ map: t, roughness: rough, color });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4 });
  const kerb = new THREE.MeshStandardMaterial({ color: 0xb8b4aa, roughness: 0.8 });
  const grassTex = new THREE.TextureLoader().load('textures/grass.jpg'); grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(60, 60); grassTex.colorSpace = THREE.SRGBColorSpace;
  plane(-160, -160, 180, 180, new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1, color: 0xd8e6c8 }), -0.02);

  // ---- strada de acces (vest): carosabil 2 benzi, trotuare cu borduri și aliniament de arbori
  plane(-16.9, -160, -6.9, 180, mat(T.asphalt([3, 60])), 0.005);
  for (let y = -150; y < 175; y += 9) plane(-11.98, y, -11.82, y + 4.5, white, 0.012);
  plane(-19.2, -160, -16.9, 180, mat(T.pavers([1, 60])), 0.03);
  plane(-6.9, -160, -4.1, 180, mat(T.pavers([1, 60])), 0.03);
  box(-7.0, -160, -6.9, 180, 0, 0.15, kerb, false); box(-16.9, -160, -16.8, 180, 0, 0.15, kerb, false);
  for (let k = 0; k < 6; k++) plane(-16.4, -4.6 + k * 0.9, -7.4, -4.6 + k * 0.9 + 0.5, white, 0.013);   // trecere de pietoni în dreptul intrării

  // ---- incinta: acces pietonal spre intrarea principală (fațada vest, ax B), alee sud, alee est, platforma de manevră și parcarea lotului 18
  const pav = mat(T.pavers([4, 4]), 0.8, 0x9ea2a6), conc = mat(T.concrete([6, 6]), 0.85, 0xc8c6c0), asph = mat(T.asphalt([8, 4]));
  plane(-4.1, -3.5, 0, 21.4, pav, 0.035);                         // platformă pietonală pe fațada de vest + podestul scării S1
  plane(-4.1, -3.5, 34.4, 0, pav, 0.035);                         // alee pavată sud
  plane(BW_(), 0, 34.4, 17.6, pav, 0.035);                        // alee pavată est (scara S2)
  plane(11.6, 17.6, 28.2, 25.72, conc, 0.04);                     // platformă de manevră (beton) în fața porților P.14 / P.15
  plane(-0.95, 17.6, 11.6, 25.72, asph, 0.04);                    // parcare nord-vest (PMR + 14–16)
  plane(-0.95, 25.72, 31.86, 40.86, asph, 0.04);                  // parcare lot 18 (1–12) + culoar de circulație
  plane(-4.1, 27.0, -0.95, 32.9, asph, 0.04);                     // acces auto din stradă
  plane(-6.9, 27.0, -4.1, 32.9, asph, 0.033);                     // trecerea trotuarului (bordură coborâtă)
  plane(28.2, 17.6, 34.4, 25.72, pav, 0.035);
  // marcaje: locurile 1–12 (2,48 m) la nord, locul PMR și 14–16 la vest de platformă
  const line = (x0, y0, x1, y1) => plane(x0, y0, x1, y1, white, 0.045);
  for (let k = 0; k <= 12; k++) line(0.63 + k * 2.48 - 0.06, 35.1, 0.63 + k * 2.48 + 0.06, 40.15);
  line(0.57, 35.04, 30.43, 35.16);
  const pmrX = [0.63, 4.1], stalls = [4.1, 6.58, 9.06, 11.54];
  for (const x of [...pmrX, ...stalls]) line(x - 0.06, 20.52, x + 0.06, 25.56);
  line(0.57, 25.5, 11.6, 25.62);
  { const l = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ map: labelTex(['♿'], { w: 256, h: 256, bg: '#1f5fae', fg: '#fff', font: 'bold 190px Arial' }), transparent: false }));
    l.rotation.x = -Math.PI / 2; l.position.set((pmrX[0] + pmrX[1]) / 2, 0.047, -23.0); g.add(l); }
  for (let k = 0; k < 12; k++) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshStandardMaterial({ map: labelTex([String(k + 1)], { w: 128, h: 72, bg: 'rgba(0,0,0,0)', fg: '#f4f4f4', font: 'bold 60px Arial' }), transparent: true }));
    n.rotation.x = -Math.PI / 2; n.position.set(0.63 + (k + 0.5) * 2.48, 0.047, -39.6); g.add(n); }
  ['14', '15', '16'].forEach((t, k) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshStandardMaterial({ map: labelTex([t], { w: 128, h: 72, bg: 'rgba(0,0,0,0)', fg: '#f4f4f4', font: 'bold 60px Arial' }), transparent: true }));
    n.rotation.x = -Math.PI / 2; n.position.set((stalls[k] + stalls[k + 1]) / 2, 0.047, -21.0); g.add(n); });
  // ecran verde h = 3,0 m (plante cățărătoare pe plasă) între parcare și platforma de manevră
  const green = new THREE.MeshStandardMaterial({ color: 0x4a7a33, roughness: 1 }), frame = new THREE.MeshStandardMaterial({ color: 0x3b4248, metalness: 0.6, roughness: 0.4 });
  box(10.96, 17.6, 11.6, 25.72, 0, 0.45, kerb); box(11.08, 17.7, 11.48, 25.62, 0.45, 3.0, green);
  for (let y = 17.7; y <= 25.7; y += 2.0) box(11.24, y - 0.04, 11.32, y + 0.04, 0, 3.05, frame);
  // limita lotului: gard transparent pe laturile de nord și de est, spații verzi plantate
  for (const [x0, y0, x1, y1] of [[-3.55, 41.8, 34.4, 41.86], [34.4, -3.5, 34.46, 41.86]]) {
    box(x0, y0, x1, y1, 0, 0.25, kerb, false);
    const len = Math.max(x1 - x0, y1 - y0), alongX = x1 - x0 > y1 - y0;
    for (let s = 0; s <= len; s += 2.5) { const x = alongX ? x0 + s : x0, y = alongX ? y0 : y0 + s; box(x - 0.03, y - 0.03, x + 0.03, y + 0.03, 0, 1.8, frame); }
    const net = box(x0, y0, x1, y1, 0.25, 1.75, new THREE.MeshStandardMaterial({ color: 0x5b6670, transparent: true, opacity: 0.25, side: THREE.DoubleSide }), false); net.material.depthWrite = false;
  }

  // ---- arbori și iluminat
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const trunk = new THREE.MeshStandardMaterial({ color: 0x6b5139, roughness: 1 });
  const leafM = [0x3f6b2a, 0x4d7a31, 0x5a8a3a, 0x355e25].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));
  const blob = (r) => { const geo = new THREE.IcosahedronGeometry(r, 2); const p = geo.attributes.position; const ph = rnd() * 10; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); const k = 1 + 0.16 * Math.sin(X / r * 4.1 + ph) * Math.cos(Z / r * 3.7 - ph); p.setXYZ(i, X * k, Y * k * 0.85, Z * k); } geo.computeVertexNormals(); return geo; };
  const tree = (x, y, s = 1) => {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * s, 0.15 * s, 2.6 * s, 8), trunk); tr.position.set(x, 1.3 * s, -y); tr.castShadow = true; g.add(tr);
    for (let k = 0; k < 8; k++) { const a = rnd() * Math.PI * 2, rr = rnd() * 0.9 * s, h = (2.6 + rnd() * 2.0) * s;
      const m = new THREE.Mesh(blob((0.55 + rnd() * 0.5) * s), leafM[k % 4]); m.position.set(x + Math.cos(a) * rr, h, -y + Math.sin(a) * rr); m.castShadow = true; g.add(m); }
  };
  for (let y = -40; y <= 80; y += 9) { if (!(y > -6 && y < 6) && !(y > 24 && y < 36)) tree(-5.5, y, 0.95); tree(-18.0, y + 4, 0.9); }
  for (const [x, y] of [[33.2, 2.0], [33.2, 12.0], [33.2, 30.5], [-2.2, 37.5], [33.0, 39.5]]) tree(x, y, 1.05);
  const pole = new THREE.MeshStandardMaterial({ color: 0x3b4248, metalness: 0.6 }), ledM = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d0, emissiveIntensity: 0.6 });
  for (const [x, y] of [[-4.6, -2.0], [-4.6, 12.0], [-4.6, 25.0], [16.0, 33.0], [31.5, 33.0], [33.8, 9.0]]) { box(x - 0.06, y - 0.06, x + 0.06, y + 0.06, 0, 6.0, pole); box(x - 0.3, y - 0.12, x + 0.3, y + 0.12, 5.9, 6.05, ledM, false); }

  // ---- volume vecine: lotul 21 la nord (P+3E), lotul 3 la sud (S+P+4E), fronturi stradale vis-a-vis
  const facade = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 });
  const glassM = new THREE.MeshStandardMaterial({ color: 0x41505c, roughness: 0.15, metalness: 0.5 });
  const neighbour = (x0, y0, x1, y1, floors, col, label) => {
    const H = floors * 3.3; box(x0, y0, x1, y1, 0, H, facade(col));
    for (let f = 0; f < floors; f++) for (const [yy, s] of [[y0 - 0.02, 1], [y1 + 0.02, -1]]) for (let x = x0 + 1.2; x < x1 - 1.6; x += 3.2) box(x, yy - 0.02 * s, x + 1.8, yy + 0.02 * s, f * 3.3 + 0.9, f * 3.3 + 2.5, glassM, false);
    box(x0 - 0.1, y0 - 0.1, x1 + 0.1, y1 + 0.1, H, H + 0.6, facade(0xd6d2ca));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.9), new THREE.MeshStandardMaterial({ map: labelTex([label], { bg: '#2b3a46' }) })); p.position.set((x0 + x1) / 2, 2.0, -(y0 - 0.06)); p.rotation.y = Math.PI; if (y0 < 0) { p.position.z = -(y1 + 0.06); p.rotation.y = 0; } g.add(p);
  };
  neighbour(-1.0, 46.0, 30.0, 60.0, 4, 0xe8e4dc, 'Lot 21 · P+3E');
  neighbour(-1.0, -24.0, 32.0, -9.0, 6, 0xdcd8d0, 'Lot 3 · S+P+4E');
  for (let k = 0; k < 6; k++) box(-50 - (k % 2) * 3, -40 + k * 20, -24, -26 + k * 20, 0, 9 + (k * 7 % 4) * 3.3, facade([0xe2ddd3, 0xd8d3c8, 0xece8e0][k % 3]));

  // ---- autoturisme parcate și plăcuțe
  const cols = [0x2d3a4a, 0xc9ccd0, 0x8a1f22, 0x1f1f22, 0xe9e9e6, 0x3f5f3a, 0x55606b, 0xb0b4b8, 0x203a62];
  LOT18_CARS.forEach(([x, y, along], k) => { const v = car(cols[k % cols.length]); v.rotation.y = along ? (y > 30 ? -Math.PI / 2 : Math.PI / 2) : 0; v.position.set(x, 0.04, -y); v.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(v); });
  const sign = (txt, sub, x, y, rot = 0) => {
    box(x - 0.04, y - 0.04, x + 0.04, y + 0.04, 0, 1.6, pole);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.55), new THREE.MeshStandardMaterial({ map: labelTex([txt, sub], { bg: '#0f5e6a' }), side: THREE.DoubleSide }));
    p.position.set(x, 1.85, -y); p.rotation.y = rot; g.add(p);
  };
  sign('CORP SERVICE & ITP STUDENT', 'P+2E · FIMIM · Universitatea „Ovidius”', -4.6, 5.2, -Math.PI / 2);
  sign('PARCARE · SERVICE · ITP', 'intrare / ieșire autovehicule', -4.6, 33.6, -Math.PI / 2);
  return g;
}
function BW_() { return 28.4; }
