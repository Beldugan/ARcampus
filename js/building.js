// R11 · clădirea P+2E construită din datele plan-r11.js (aceleași dreptunghiuri ca în planșele A03, A04, A04.1, A04.2).
import * as THREE from 'three';
import { T, labelTex } from './textures.js';
import { WALLS, ROOMS, LEVEL_H, BW, BD, H1, H2, ROOF, PARAPET, LIFT, STAIRS, STAIR_Y, LANES, HALL, roomAt } from './plan-r11.js';
export { WALLS, ROOMS, LEVEL_H, BW, BD, H0, H1, H2, ROOF, PARAPET, LIFT, STAIRS, ROOM_AREA, roomAt, surfacesAt, levelOf, LEVEL_NAME, REVISION } from './plan-r11.js';

export const P = (x, y, h = 0) => new THREE.Vector3(x, h, -y);

const M = {};
function mats() {
  if (M.ok) return M;
  M.paint = new THREE.MeshStandardMaterial({ map: T.paint([2, 2]), roughness: 0.92 });
  M.facadeW = new THREE.MeshStandardMaterial({ map: T.fiber([3, 3], '#eeeae2'), roughness: 0.85 });
  M.hplBand = new THREE.MeshStandardMaterial({ map: T.fiber([3, 1], '#c9ccce'), roughness: 0.6 });
  M.plinth = new THREE.MeshStandardMaterial({ color: 0x55595c, roughness: 0.8 });
  M.wainscot = new THREE.MeshStandardMaterial({ map: T.paint([2, 1], '#8e959b'), roughness: 0.7 });
  M.tileWall = new THREE.MeshStandardMaterial({ map: T.tiles([1, 1], '#f1f1ee'), roughness: 0.3 });
  M.lineY = new THREE.MeshStandardMaterial({ color: 0xf2c200, roughness: 0.45 });
  M.duct = new THREE.MeshStandardMaterial({ color: 0xd5dadd, roughness: 0.5, metalness: 0.35 });
  M.slab = new THREE.MeshStandardMaterial({ color: 0xb9b6ae, roughness: 0.95 });
  M.deck = new THREE.MeshStandardMaterial({ color: 0xc3c9ce, roughness: 0.5, metalness: 0.35 });
  M.steel = new THREE.MeshStandardMaterial({ color: 0x62676a, roughness: 0.45, metalness: 0.6 });
  M.galv = new THREE.MeshStandardMaterial({ color: 0xa9b0b4, roughness: 0.4, metalness: 0.7 });
  M.alu = new THREE.MeshStandardMaterial({ color: 0x3a4148, roughness: 0.35, metalness: 0.7 });
  M.white = new THREE.MeshStandardMaterial({ color: 0xf2f1ec, roughness: 0.6 });
  M.lamella = new THREE.MeshStandardMaterial({ color: 0xf4f4f1, roughness: 0.45, metalness: 0.1 });
  M.glass = new THREE.MeshPhysicalMaterial({ color: 0xbfd6e4, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.28, envMapIntensity: 1.4, side: THREE.DoubleSide, depthWrite: false });
  M.doorLeaf = new THREE.MeshStandardMaterial({ color: 0xd8d4cc, roughness: 0.6 });
  M.walnut = new THREE.MeshStandardMaterial({ map: T.wood([2, 1]), color: 0x8a5a36, roughness: 0.45 });
  M.acoustic = new THREE.MeshStandardMaterial({ color: 0xd8cdb8, roughness: 0.95 });
  M.sectional = new THREE.MeshStandardMaterial({ map: T.sandwich([1, 1], '#454b52'), roughness: 0.45, metalness: 0.4 });
  M.ceiling = new THREE.MeshStandardMaterial({ map: T.ceiling([1, 1]), roughness: 0.95, emissive: 0xffffff, emissiveIntensity: 0.035 });
  M.led = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfffcf5, emissiveIntensity: 1.6 });
  M.ledWarm = new THREE.MeshStandardMaterial({ color: 0xfff3dd, emissive: 0xffd9a0, emissiveIntensity: 1.4 });
  M.stair = new THREE.MeshStandardMaterial({ color: 0x8d969d, roughness: 0.5, metalness: 0.7 });
  M.pv = new THREE.MeshStandardMaterial({ color: 0x1b2b45, roughness: 0.25, metalness: 0.5 });
  M.carpet = new THREE.MeshStandardMaterial({ map: T.vinyl([4, 4]), color: 0x4a4547, roughness: 1 });
  M.ok = true; return M;
}
function floorMat(kind, w, d) {
  const m = mats();
  if (kind === 'epoxy') return new THREE.MeshPhysicalMaterial({ map: T.concrete([w / 3, d / 3]), bumpMap: T.concreteRelief([w / 3, d / 3]), bumpScale: .003, roughness: .55, clearcoat: .22, clearcoatRoughness: .28 });
  if (kind === 'vinyl') return new THREE.MeshStandardMaterial({ map: T.tiles([w / 1.2, d / 2.4], '#d8d5cc'), roughness: .52 });
  if (kind === 'tile') return new THREE.MeshStandardMaterial({ map: T.tiles([w / 1.2, d / 1.2]), roughness: 0.3 });
  if (kind === 'stone') return new THREE.MeshStandardMaterial({ map: T.tiles([w / 1.2, d / 1.2], '#cfcac0'), roughness: 0.35 });
  if (kind === 'carpet') return m.carpet;
  if (kind === 'raised') return new THREE.MeshStandardMaterial({ map: T.tiles([w / .6, d / .6], '#9aa0a4'), roughness: 0.5 });
  return m.slab;
}

export function buildBuilding(scene) {
  const m = mats(), root = new THREE.Group(); root.name = 'cladire'; scene.add(root);
  const colliders = [[], [], []], doors = [];
  const add = (mesh, cast = true, recv = true) => { mesh.castShadow = cast; mesh.receiveShadow = recv; root.add(mesh); return mesh; };
  const box = (x0, y0, x1, y1, h0, h1, mat, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(Math.max(.001, x1 - x0), Math.max(.001, h1 - h0), Math.max(.001, y1 - y0)), mat);
    mesh.position.set((x0 + x1) / 2, (h0 + h1) / 2, -(y0 + y1) / 2); return add(mesh, cast);
  };
  const plane = (x0, y0, x1, y1, h, mat, up = true) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mat); p.rotation.x = up ? -Math.PI / 2 : Math.PI / 2;
    p.position.set((x0 + x1) / 2, h, -(y0 + y1) / 2); return add(p, false);
  };

  // --- planșee: pardoseală parter, planșee peste parter și etaj 1, terasă
  box(-0.05, -0.05, BW + 0.05, BD + 0.05, -0.2, 0, m.slab);
  for (const h of [H1, H2]) box(0, 0, BW, BD, h - 0.25, h, m.slab);
  box(0, 0, BW, BD, ROOF - 0.25, ROOF, m.slab);

  // --- finisaje pardoseli și tavane
  for (const rm of ROOMS) {
    const [x0, y0, x1, y1] = rm.r, base = LEVEL_H[rm.lvl], w = x1 - x0, d = y1 - y0;
    if (rm.hallFloor && rm.id === 'E2.10') hallFloors(base);
    else if (rm.id === 'E2.12') sasFloors(base, rm);
    else if (rm.raised) { box(x0, y0, x1, y1, base, base + rm.raised, floorMat('raised', w, d)); }
    else plane(x0, y0, x1, y1, base + 0.008, floorMat(rm.floor, w, d));
    if (rm.lift) continue;
    const ch = base + rm.h;
    if (rm.ceil === 'coffer') { hallCeiling(base, rm); continue; }
    plane(x0, y0, x1, y1, ch, rm.ceil === 'deck' ? m.deck : m.ceiling, false);
    const deck = rm.ceil === 'deck';
    for (let x = x0 + (deck ? 1.4 : 0.9); x < x1 - 0.4; x += deck ? 2.8 : 2.2) for (let y = y0 + 1.0; y < y1 - 0.5; y += deck ? 3.2 : 2.4) {
      const le = new THREE.Mesh(new THREE.PlaneGeometry(deck ? .13 : .58, deck ? 1.55 : .58), m.led);
      le.rotation.x = Math.PI / 2; le.position.set(x, ch - (deck ? .45 : .02), -y); add(le, false);
      if (deck) box(x - .1, y - .85, x + .1, y + .85, ch - .43, ch - .36, m.alu, false);
    }
    if (deck) {   // grinzi și tubulatură aparente în hale (parter)
      for (let x = x0 + 1.2; x < x1 - 0.5; x += 2.84) { box(x - .045, y0, x + .045, y1, ch - .23, ch, m.steel); box(x - .14, y0, x + .14, y1, ch - .25, ch - .21, m.steel); }
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, x1 - x0 - 0.8, 20), m.duct);
      tube.position.set((x0 + x1) / 2, ch - .5, -(y1 - .6)); tube.rotation.z = Math.PI / 2; add(tube);
    }
  }

  // --- pereți, goluri, uși
  for (const [x0, y0, x1, y1, lvl, ext, ops, kind, alongX] of WALLS) {
    const base = LEVEL_H[lvl];
    const top = ext ? (lvl === 2 ? PARAPET : LEVEL_H[lvl + 1]) : (lvl === 2 ? ROOF - 0.25 : LEVEL_H[lvl + 1] - 0.25);
    const hgt = kind === 'cubicle' ? 2.1 : top - base;
    const lo = alongX ? x0 : y0, hi = alongX ? x1 : y1;
    const inner = kind === 'acoustic' ? m.acoustic : (roomAt((x0 + x1) / 2 + (alongX ? 0 : .3), (y0 + y1) / 2 + (alongX ? .3 : 0), lvl)?.wc ? m.tileWall : m.paint);
    const seg = (a, b, z0, z1) => {
      if (b - a < .001 || z1 - z0 < .001) return;
      const r = alongX ? [a, y0, b, y1] : [x0, a, x1, b];
      let mat = inner;
      if (ext) { mat = Array(6).fill(inner); mat[{ south: 4, north: 5, west: 1, east: 0 }[ext]] = m.facadeW; }
      const workshop = lvl === 0 && !ext && ['ei60', 'partition'].includes(kind);
      if (workshop && z0 < 1.2) { box(...r, base + z0, base + Math.min(z1, 1.2), m.wainscot); if (z1 > 1.2) box(...r, base + 1.2, base + z1, mat); }
      else box(...r, base + z0, base + z1, mat);
    };
    const coll = (a, b) => { if (b - a > .001) colliders[lvl].push(alongX ? { x0: a, y0, x1: b, y1 } : { x0, y0: a, x1, y1: b }); };
    let cur = lo;
    for (const [a, b, zb, zt, type] of ops) {
      seg(cur, a, 0, hgt); seg(a, b, 0, zb); seg(a, b, zt, hgt); coll(cur, a);
      if (!['door', 'door2', 'slide', 'gate'].includes(type)) coll(a, b);
      opening(alongX, a, b, x0, y0, x1, y1, base, zb, zt, type, ext, lvl);
      cur = b;
    }
    seg(cur, hi, 0, hgt); coll(cur, hi);
  }

  function opening(alongX, a, b, x0, y0, x1, y1, base, zb, zt, tip, ext, lvl) {
    const th = alongX ? (y1 - y0) : (x1 - x0), mid = alongX ? (y0 + y1) / 2 : (x0 + x1) / 2;
    const rect = (pa, pb, h0, h1, mat, depth = 0.04, off = 0) => {
      if (alongX) box(pa, mid - depth / 2 + off, pb, mid + depth / 2 + off, base + h0, base + h1, mat, false);
      else box(mid - depth / 2 + off, pa, mid + depth / 2 + off, pb, base + h0, base + h1, mat, false);
    };
    if (tip === 'win' || tip === 'glass') {
      rect(a, b, zb, zt, m.glass, 0.02);
      rect(a, b, zb - 0.04, zb, m.alu, th + 0.06); rect(a, b, zt, zt + 0.05, m.alu, th + 0.02);
      rect(a, a + 0.05, zb, zt, m.alu, th); rect(b - 0.05, b, zb, zt, m.alu, th);
      const n = Math.max(1, Math.round((b - a) / 1.3));
      for (let i = 1; i < n; i++) { const p = a + (b - a) * i / n; rect(p - 0.025, p + 0.025, zb, zt, m.alu, 0.08); }
      if (zt - zb > 2.6) rect(a, b, zb + 2.2, zb + 2.25, m.alu, 0.08);
    } else if (tip === 'gate') {
      rect(a - 0.12, a, 0, zt + 0.12, m.alu, th + 0.08); rect(b, b + 0.12, 0, zt + 0.12, m.alu, th + 0.08); rect(a - 0.12, b + 0.12, zt, zt + 0.12, m.alu, th + 0.08);
      const g = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.05, 3.4), m.sectional);   // poartă secțională ridicată sub tavan
      g.position.set((a + b) / 2, base + zt + 0.08, -(mid - 1.9)); add(g);
      for (const p of [a - 0.2, b + 0.2]) for (let k = 0; k < 5; k++) box(p - .075, mid - 0.45, p + .075, mid - 0.3, base + k * .2, base + (k + 1) * .2, k % 2 ? m.alu : m.lineY);
    } else if (tip === 'door' || tip === 'door2' || tip === 'slide') {
      rect(a, a + 0.06, zb, zt, m.alu, th + 0.04); rect(b - 0.06, b, zb, zt, m.alu, th + 0.04); rect(a, b, zt - 0.06, zt, m.alu, th + 0.04);
      rect(a, b, zb, zb + 0.012, m.slab, th + 0.02);
      const leaves = tip === 'door2' ? [[a + 0.06, (b - a - 0.12) / 2, false], [b - 0.06, (b - a - 0.12) / 2, true]] : [[a + 0.06, b - a - 0.12, false]];
      for (const [hinge, w, mirror] of leaves) {
        const hl = zt - zb - 0.08, pivot = new THREE.Group(), leaf = new THREE.Group(), s = mirror ? -1 : 1;
        if (ext || tip === 'slide') {
          const fr = (lw, lh, px, py) => { const q = new THREE.Mesh(new THREE.BoxGeometry(lw, lh, 0.05), m.alu); q.position.set(s * px, py, 0); q.castShadow = true; leaf.add(q); };
          fr(w, 0.1, w / 2, 0.05); fr(w, 0.08, w / 2, hl - 0.04); fr(0.08, hl, 0.04, hl / 2); fr(0.08, hl, w - 0.04, hl / 2);
          const gl = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, hl - 0.2, 0.012), tip === 'slide' ? m.galv : m.glass); gl.position.set(s * w / 2, hl / 2, 0); leaf.add(gl);
        } else {
          const q = new THREE.Mesh(new THREE.BoxGeometry(w, hl, 0.045), lvl === 2 && (alongX ? (a > 17) : false) && mid > 9.8 && a > 22 ? m.walnut : m.doorLeaf);
          q.position.set(s * w / 2, hl / 2, 0); q.castShadow = true; leaf.add(q);
          const hd = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.12), m.alu); hd.position.set(s * (w - 0.1), 1.05, 0); leaf.add(hd);
        }
        // plăcuțe cu numele încăperii (fiecare față arată încăperea în care se intră)
        if (!mirror) for (const side of [1, -1]) {
          const cxD = alongX ? (a + b) / 2 : mid + side * 0.6, cyD = alongX ? mid - side * 0.6 : (a + b) / 2;
          const rm = roomAt(cxD, cyD, lvl); if (!rm || rm.hall) continue;
          const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.17), new THREE.MeshStandardMaterial({ map: labelTex([rm.id, rm.title.slice(0, 34)], { bg: rm.wc ? '#1f5fa8' : '#1d2b3a', w: 512, h: 190 }), roughness: 0.4 }));
          pl.position.set(w / 2, Math.min(1.58, hl - 0.25), side * 0.026); if (side < 0) pl.rotation.y = Math.PI; leaf.add(pl);
        }
        pivot.add(leaf);
        const baseRot = alongX ? 0 : Math.PI / 2;
        if (alongX) pivot.position.set(hinge, base + zb, -mid); else pivot.position.set(mid, base + zb, -hinge);
        pivot.rotation.y = baseRot; pivot.userData.noMerge = true; root.add(pivot);
        doors.push({ pivot, closedPosition: pivot.position.clone(), sliding: tip === 'slide', travel: w, baseRot, along: alongX ? 'x' : 'y', lvl, mirror,
          cx: alongX ? (a + b) / 2 : mid, cy: alongX ? mid : (a + b) / 2, mid, ang: 0, side: 1 });
      }
    }
  }

  // --- benzi HPL la nivelul planșeelor, soclu, atic (fațade A05–A07.1)
  const out = 0.02;
  box(-out, -out, BW + out, 0, 0, 0.45, m.plinth); box(-out, BD, BW + out, BD + out, 0, 0.45, m.plinth);
  box(-out, 0, 0, BD, 0, 0.45, m.plinth); box(BW, 0, BW + out, BD, 0, 0.45, m.plinth);
  for (const [z0, z1] of [[4.30, 5.00], [7.95, 8.65]]) {
    box(-0.04, -0.04, BW + 0.04, 0, z0, z1, m.hplBand); box(-0.04, BD, BW + 0.04, BD + 0.04, z0, z1, m.hplBand);
    box(-0.04, 0, 0, 7.4, z0, z1, m.hplBand); box(-0.04, 10.0, 0, BD, z0, z1, m.hplBand);
    box(BW, 0, BW + 0.04, 7.4, z0, z1, m.hplBand); box(BW, 10.0, BW + 0.04, BD, z0, z1, m.hplBand);
  }
  box(-0.05, -0.05, BW + 0.05, 0.25, PARAPET, PARAPET + 0.08, m.galv); box(-0.05, BD - 0.25, BW + 0.05, BD + 0.05, PARAPET, PARAPET + 0.08, m.galv);
  box(-0.05, 0.25, 0.25, BD - 0.25, PARAPET, PARAPET + 0.08, m.galv); box(BW - 0.25, 0.25, BW + 0.05, BD - 0.25, PARAPET, PARAPET + 0.08, m.galv);

  // --- acoperiș: ~168 module PV, CTA, scară fixă spre terasă (din S2)
  for (let x = 1.0; x < BW - 2.2; x += 2.15) for (let y = 1.2; y < BD - 2.5; y += 2.05) {
    if (x > 9 && x < 15 && y > 6 && y < 11) continue;
    const pv = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.04, 1.05), m.pv); pv.position.set(x + 1, ROOF + 0.45, -(y + 0.6)); pv.rotation.x = -0.18; add(pv);
    box(x + 0.1, y + 0.1, x + 0.16, y + 1.0, ROOF, ROOF + 0.42, m.galv);
  }
  box(9.4, 6.3, 12.6, 8.0, ROOF, ROOF + 1.6, m.galv); box(13.0, 6.3, 14.6, 8.0, ROOF, ROOF + 1.2, m.galv); box(9.6, 9.0, 14.4, 10.6, ROOF, ROOF + 1.4, m.galv);

  // --- scările exterioare S1/S2 (A04.1: podeste +4,80 / +8,40 la coridor, rampe 2×15 tr. și 2×11 tr.)
  for (const st of STAIRS) buildStair(st);
  function buildStair(st) {
    const X = d => st.sign < 0 ? -d : BW + d;
    const bx = (d0, y0, d1, y1, h0, h1, mat) => box(Math.min(X(d0), X(d1)), y0, Math.max(X(d0), X(d1)), y1, h0, h1, mat);
    const S = STAIR_Y;
    for (const h of [H1, H2]) bx(0, S.landing[0], 2.6, S.landing[1], h - 0.2, h, m.stair);
    bx(0.05, S.mid1[0], 2.55, S.mid1[1], 2.2, 2.4, m.stair); bx(0.05, S.mid2[0], 2.55, S.mid2[1], 6.4, 6.6, m.stair);
    const flight = (lane, y0, y1, h0, h1, n) => {
      const step = (y1 - y0) / n, rise = (h1 - h0) / n;
      for (let i = 0; i < n; i++) { const ya = y0 + i * step, yb = ya + step, h = h0 + (i + 1) * rise; bx(lane[0], Math.min(ya, yb), lane[1], Math.max(ya, yb), h - 0.05, h, m.stair); }
      for (const d of lane) rail(X(d), y0, h0 + 1, X(d), y1, h1 + 1);
      for (const d of lane) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.3, Math.hypot(y1 - y0, h1 - h0)), m.steel); g.position.set(X(d), (h0 + h1) / 2 - 0.15, -(y0 + y1) / 2); g.rotation.x = Math.atan2(h1 - h0, y1 - y0) * (y1 > y0 ? 1 : -1) * (y1 > y0 ? 1 : 1); add(g); }
    };
    flight(LANES.outer, S.run1[0], S.run1[1], 0, 2.4, 15);
    flight(LANES.inner, S.run1[1], S.run1[0], 2.4, H1, 15);
    flight(LANES.outer, S.run2[0], S.run2[1], H1, 6.6, 11);
    flight(LANES.inner, S.run2[1], S.run2[0], 6.6, H2, 11);
    for (const [d, y] of [[0.1, 7.45], [2.6, 7.45], [0.1, 15.5], [2.6, 15.5], [2.6, 11.5]]) bx(d - 0.06, y - 0.06, d + 0.06, y + 0.06, 0, 11.5, m.galv);
    for (const h of [2.4, H1, 6.6, H2]) rail(X(2.62), h === 2.4 || h === 6.6 ? (h === 2.4 ? S.mid1[0] : S.mid2[0]) : S.landing[0], h + 1.05, X(2.62), h === 2.4 || h === 6.6 ? S.mid1[1] : S.landing[1], h + 1.05);
    for (let y = 7.45; y < 15.55; y += 0.25) bx(2.70, y, 2.75, y + 0.12, 0.3, 11.5, m.lamella);        // ecran de lamele (A10)
    for (let d = 0.15; d < 2.7; d += 0.25) { bx(d, 15.55, d + 0.12, 15.60, 0.3, 11.5, m.lamella); bx(d, 7.40, d + 0.12, 7.45, 5.2, 11.5, m.lamella); }
    bx(-0.05, 7.30, 2.85, 15.70, 11.5, 11.7, m.white);                                                // copertina +11,50
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), new THREE.MeshStandardMaterial({ map: labelTex([st.id + ' · SCARĂ EXTERIOARĂ'], { bg: '#157c83' }), side: THREE.DoubleSide }));
    sg.position.set(X(0.02), 2.6, -6.9); sg.rotation.y = Math.PI / 2; add(sg, false);
  }
  function rail(xa, ya, ha, xb, yb, hb) {
    const a = new THREE.Vector3(xa, ha, -ya), b = new THREE.Vector3(xb, hb, -yb), dir = b.clone().sub(a);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, dir.length(), 10), m.steel);
    t.position.copy(a).add(b).multiplyScalar(.5); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); add(t);
  }

  // --- copertina intrării principale (vest) și semnalistică
  box(-1.6, 0.6, 0, 4.6, 3.05, 3.2, m.white);
  const sign = (x, y, h, text, rot = 0, bg = '#157c83') => { const q = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.34), new THREE.MeshStandardMaterial({ map: labelTex([text], { bg }), side: THREE.DoubleSide })); q.position.set(x, h, -y); q.rotation.y = rot; add(q, false); };
  sign(-0.03, 2.6, 3.45, 'SERVICE & ITP STUDENT · FIMIM', -Math.PI / 2, '#1d2b3a');
  for (let L = 0; L < 3; L++) sign(LIFT.approach[L][0] + 0.9, L ? 7.73 : 4.88, LEVEL_H[L] + 2.25, 'LIFT · tasta E', L ? Math.PI : 0);

  // --- lift: cabine la fiecare stație
  for (let L = 0; L < 3; L++) box(LIFT.x0 + 0.05, LIFT.y0 + 0.05, LIFT.x1 - 0.05, LIFT.y1 - 0.05, LEVEL_H[L], LEVEL_H[L] + 0.03, m.galv);

  // --- marcaje galbene la posturi și linia ITP
  const stripe = (x0, y0, x1, y1, lvl = 0) => box(x0, y0, x1, y1, .012, .018, m.lineY, false);
  for (const [a, b] of [[11.72, 15.59], [17.47, 21.30]]) { stripe(a, 8.43, a + .08, 16.67); stripe(b - .08, 8.43, b, 16.67); stripe(a, 8.43, b, 8.51); }
  stripe(23.06, 4.49, 23.14, 9.52); stripe(23.82, 4.49, 23.90, 9.52);

  // --- sala multimedia: gradene, scenă, tavan casetat
  function hallFloors(base) {
    const y0 = 10.0, y1 = BD - 0.30;
    box(24.52, y0, 25.70, y1, base, base + 0.01, m.carpet, false);
    const steps = [[22.52, 24.52, 0], [21.52, 22.52, 0.15], [20.52, 21.52, 0.30], [19.52, 20.52, 0.45], [17.225, 19.52, 0.60]];
    const [px0, py0, px1, py1] = HALL.passage;
    box(px0, py0, px1, py1, base, base + 0.01, m.carpet, false);                                    // culoar lateral ±0 (sas → scenă)
    for (const [a, b, h] of steps) {
      const ys = h > 0 ? py1 : y0;
      box(a, ys, b, y1, base, base + Math.max(0.01, h), m.carpet, false);
      if (h > 0) box(b - 0.03, ys, b, y1, base + h - 0.012, base + h, m.ledWarm, false);   // benzi luminoase pe muchii
      if (h > 0) {                                                                                  // balustradă din sticlă cu mână curentă de nuc spre culoar
        box(a, py1 - 0.02, b, py1, base + h, base + h + 0.9, m.glass, false);
        box(a, py1 - 0.04, b, py1 + 0.02, base + h + 0.9, base + h + 0.95, m.walnut, false);
        box(a, py1 - 0.03, a + 0.04, py1 + 0.01, base, base + h + 0.9, m.steel, false);
        box(a, py1, b, py1 + 0.01, base + 0.01, base + h, m.walnut, false);
      }
    }
    colliders[2].push({ x0: px0, y0: py1 - 0.04, x1: 22.52, y1: py1 });
    for (let x = px0 + 0.4; x < px1 - 0.2; x += 1.2) box(x, py0 + 0.02, x + 0.12, py0 + 0.06, base + 0.25, base + 0.29, m.ledWarm, false);   // balizaj de ghidare
    box(25.70, y0, 28.10, y1, base, base + HALL.stageH, m.walnut);
    for (let k = 0; k < 3; k++) box(24.80 + k * 0.30, 10.05, 25.70, 10.95, base, base + (k + 1) * 0.15, m.walnut);
  }
  function sasFloors(base, rm) {
    const [x0, y0, x1, y1] = rm.r; plane(x0, y0, x1, y1, base + 0.008, m.carpet);
    const [sx0, sx1, sy0, sy1] = HALL.sasSteps;
    for (let k = 0; k < 4; k++) box(sx0, sy0 + k * 0.30, sx1, sy1, base, base + (k + 1) * 0.15, m.carpet);
    box(sx0, sy1, x1, 13.50, base, base + 0.60, m.carpet);
  }
  function hallCeiling(base, rm) {
    const [x0, y0, x1, y1] = rm.r, h = base + 4.05;
    for (let x = x0; x < x1 - 0.1; x += 1.36) for (let y = y0; y < y1 - 0.1; y += 1.46) {
      plane(x + 0.08, y + 0.08, Math.min(x + 1.28, x1), Math.min(y + 1.38, y1), h, m.ceiling, false);
      box(x, y, Math.min(x + 1.36, x1), y + 0.08, h - 0.12, h, m.walnut, false); box(x, y, x + 0.08, Math.min(y + 1.46, y1), h - 0.12, h, m.walnut, false);
    }
    box(22.47, y0, 22.97, y1, base + 3.80, h, m.walnut);                   // grindă axa 5 îmbrăcată în lemn
    box(x0, y0, x1, y0 + 0.4, base + 3.70, h, m.acoustic, false); box(x0, y1 - 0.4, x1, y1, base + 3.70, h, m.acoustic, false);
    for (let x = x0 + 0.5; x < x1; x += 1.36) box(x, y0 + 0.35, x + 0.6, y0 + 0.42, base + 3.68, base + 3.70, m.ledWarm, false);
  }

  return { root, colliders, doors };
}
