// R11 · Service & ITP Student, varianta P+2E rev. C (planșele A03, A04, A04.1, A04.2, A07.1).
// Coordonate în metri: x de-a lungul axelor 1→6 (28,40 m, spre est), y de-a lungul axelor A→D (17,60 m, spre nord).
// Originea este colțul exterior axa 1 / axa A. Parterul și etajul 1 sunt extrase din vectorii PDF ai planșelor A03/A04;
// etajul 2 provine din geometria planșelor A04.1/A04.2 (aceeași sursă cu PDF-ul livrat).
export const REVISION = 'R11';
export const BW = 28.4, BD = 17.6;                 // lățimea (x) și adâncimea (y) amprentei
export const H0 = 0, H1 = 4.8, H2 = 8.4, ROOF = 12.9, PARAPET = 13.9;
export const LEVEL_H = [H0, H1, H2];
export const LEVEL_NAME = ['PARTER ±0,00', 'ETAJ 1 +4,80', 'ETAJ 2 +8,40'];
export const toWorld = (x, y) => [x, y];
export const rectWorld = r => [...r];
export const levelOf = h => h > 6.9 ? 2 : h > 2.6 ? 1 : 0;

// ------------------------------------------------------------------ încăperi
export const ROOMS = [];
function room(id, name, lvl, r, floor = 'vinyl', extra = {}) {
  ROOMS.push({ id, title: name, name: `${id} · ${name}`, lvl, plan: r, r: [...r], floor, ceil: 'tiles', h: 3.0, ...extra });
}
// Parter (A03)
room('P.01', 'Hol intrare + recepție', 0, [0.30, 0.30, 5.61, 7.60], 'stone', { hall: true, area: 34.37 });
room('P.02', 'Lift PMR', 0, [0.30, 5.10, 2.00, 7.57], 'stone', { lift: true, area: 4.36 });
room('P.03', 'Laborator motoare PCMAI + CCMAI', 0, [0.30, 7.75, 11.29, 17.30], 'epoxy', { ceil: 'deck', h: 4.45, area: 104.91, seats: 26 });
room('P.04', 'Coridor', 0, [5.76, 5.47, 16.97, 7.60], 'stone', { hall: true, area: 23.82 });
room('P.05', 'Sală protocol / ședințe', 0, [5.76, 0.30, 10.53, 5.32], 'vinyl', { area: 23.97 });
room('P.06', 'WC femei', 0, [10.68, 0.30, 12.73, 5.32], 'tile', { wc: true, area: 10.30 });
room('P.07', 'WC persoane cu dizabilități', 0, [12.88, 2.67, 14.83, 5.32], 'tile', { wc: true, area: 5.17 });
room('P.08', 'Boxă curățenie', 0, [12.88, 0.30, 14.83, 2.52], 'tile', { wc: true, area: 4.34 });
room('P.09', 'WC bărbați', 0, [14.98, 0.30, 16.97, 5.32], 'tile', { wc: true, area: 10.00 });
room('P.10', 'Vestiar service + duș', 0, [17.12, 3.87, 19.81, 7.60], 'tile', { area: 10.02 });
room('P.11', 'Magazie piese și SDV', 0, [19.96, 3.87, 22.65, 7.60], 'epoxy', { area: 10.02 });
room('P.12', 'Cameră tehnică', 0, [17.12, 0.30, 19.81, 3.72], 'epoxy', { area: 9.21 });
room('P.13', 'Birou ITP + arhivă', 0, [19.96, 0.30, 22.65, 3.72], 'vinyl', { area: 9.21 });
room('P.14', 'Hală service – 2 posturi', 0, [11.44, 7.75, 22.65, 17.30], 'epoxy', { ceil: 'deck', h: 4.45, area: 103.06, seats: 25 });
room('P.15', 'Linie ITP clasa a II-a', 0, [22.80, 0.30, 28.10, 17.30], 'epoxy', { ceil: 'deck', h: 4.45, area: 90.19, seats: 22 });
// Etaj 1 (A04)
room('E.01', 'Lift PMR', 1, [0.30, 5.10, 2.00, 7.57], 'stone', { lift: true, area: 4.36 });
room('E.02', 'WC persoane cu dizabilități', 1, [2.18, 5.07, 4.23, 7.60], 'tile', { wc: true, area: 5.18 });
room('E.03', 'Acces grup sanitar', 1, [4.38, 2.67, 5.61, 7.60], 'tile', { wc: true, hall: true, area: 6.06 });
room('E.04', 'WC femei', 1, [0.30, 2.67, 4.23, 4.92], 'tile', { wc: true, area: 8.83 });
room('E.05', 'WC bărbați', 1, [0.30, 0.30, 5.61, 2.52], 'tile', { wc: true, area: 11.80 });
room('E.06', 'Laborator Mecatronică, SAA și Diagnosticare', 1, [5.76, 0.30, 16.97, 7.60], 'vinyl', { area: 81.83, seats: 20 });
room('E.07', 'Laborator HEV – hibride și electrice', 1, [17.12, 0.30, 28.10, 7.60], 'vinyl', { area: 80.19, seats: 20 });
room('E.08', 'Coridor', 1, [0.30, 7.75, 28.10, 9.85], 'stone', { hall: true, area: 58.38, h: 2.8 });
room('E.09', 'Sală seminar', 1, [0.30, 10.00, 9.93, 17.30], 'vinyl', { area: 70.26, seats: 50 });
room('E.10', 'Laborator CAD + imprimare 3D', 1, [10.08, 10.00, 16.97, 17.30], 'vinyl', { area: 50.30, seats: 20 });
room('E.11', 'Laborator CCA – Caroserii și Dinamică', 1, [17.12, 10.00, 28.10, 17.30], 'vinyl', { area: 80.19, seats: 20 });
// Etaj 2 (A04.1 / A04.2)
room('E2.01', 'Lift PMR (3 stații)', 2, [0.30, 5.30, 2.20, 7.60], 'stone', { lift: true, area: 4.36 });
room('E2.02', 'WC persoane cu dizabilități', 2, [2.40, 5.30, 4.225, 7.60], 'tile', { wc: true, area: 4.20 });
room('E2.03', 'Hol grup sanitar', 2, [4.375, 0.30, 5.605, 7.60], 'tile', { wc: true, hall: true, area: 8.98 });
room('E2.04', 'WC femei', 2, [0.30, 2.975, 4.225, 5.15], 'tile', { wc: true, area: 8.34 });
room('E2.05', 'WC bărbați', 2, [0.30, 0.30, 4.225, 2.825], 'tile', { wc: true, area: 9.91 });
room('E2.06', 'Lab. Transporturi Inteligente și Monitorizare Aeriană', 2, [5.755, 0.30, 16.965, 7.60], 'vinyl', { area: 81.83, seats: 32, h: 3.9 });
room('E2.07', 'Lab. Aerodinamică, Propulsie și Integrare UAV', 2, [17.115, 0.30, 28.10, 7.60], 'epoxy', { area: 80.19, seats: 20, h: 3.9 });
room('E2.08', 'Coridor', 2, [0.30, 7.75, 28.10, 9.85], 'stone', { hall: true, area: 58.38 });
room('E2.09', 'Lab. Sisteme Autonome și Mobilitate Multimodală – arenă de zbor', 2, [0.30, 10.00, 14.075, 17.30], 'vinyl', { area: 100.56, seats: 25, h: 3.9 });
room('E2.10', 'Sală multimedia – conferințe și evenimente hibride', 2, [17.225, 10.00, 28.10, 17.30], 'carpet', { area: 79.39, seats: 50, h: 4.05, ceil: 'coffer', hallFloor: true });
room('E2.11', 'Regie AV și streaming', 2, [14.325, 13.65, 17.075, 17.30], 'raised', { area: 10.04, h: 3.3, raised: 0.6 });
room('E2.12', 'Sas acustic / foaier sală', 2, [14.325, 10.00, 17.075, 13.50], 'carpet', { area: 9.63, hallFloor: true });
export const ROOM_AREA = {};
for (const r of ROOMS) { ROOM_AREA[r.id] = r.area; r.name += ` · ${String(r.area.toFixed(2)).replace('.', ',')} m²` + (r.seats ? ` · ${r.seats} loc.` : ''); }
export function roomAt(x, y, lvl) { return ROOMS.find(r => r.lvl === lvl && x >= r.r[0] && x <= r.r[2] && y >= r.r[1] && y <= r.r[3]) || null; }

// ------------------------------------------------------------------ pereți și goluri
// wall(x0,y0,x1,y1,lvl,ext,ops): dreptunghi în plan; ops = [a,b,z0,z1,tip] de-a lungul laturii lungi (coordonată absolută).
const PW = [];
const wall = (x0, y0, x1, y1, lvl, ext = null, ops = [], kind = 'partition') => PW.push([x0, y0, x1, y1, lvl, ext, ops.sort((a, b) => a[0] - b[0]), kind]);
const door = (a, b, h = 2.1) => [a, b, 0, h, 'door'];
const dbl = (a, b, h = 2.1) => [a, b, 0, h, 'door2'];
const slide = (a, b, h = 2.1) => [a, b, 0, h, 'slide'];
// uși pe pardoseală supraînălțată (sas / regie la +0,60): golul începe la z0 deasupra plăcii
const rdoor = (a, b, z0, h = 2.1) => [a, b, z0, z0 + h, 'door'], rdbl = (a, b, z0, h = 2.1) => [a, b, z0, z0 + h, 'door2'];
const gate = (a, b, h = 4.2) => [a, b, 0, h, 'gate'];
const win = (a, b, z0, z1) => [a, b, z0, z1, 'win'];
const glass = (a, b, z0, z1) => [a, b, z0, z1, 'glass'];
const E = 0.30;   // perete exterior 20 cm + 10 cm termoizolație
function shell(lvl, s, n, w, e) {
  wall(0, 0, BW, E, lvl, 'south', s, 'ext'); wall(0, BD - E, BW, BD, lvl, 'north', n, 'ext');
  wall(0, E, E, BD - E, lvl, 'west', w, 'ext'); wall(BW - E, E, BW, BD - E, lvl, 'east', e, 'ext');
}
// Parter
{
  const L = 0, lab = (a, b) => win(a, b, 0.9, 3.6), small = (a, b) => win(a, b, 1.8, 2.7);
  shell(L,
    [win(1.0, 4.6, 0.9, 3.3), win(6.3, 10.0, 0.9, 3.3), small(10.95, 12.45), small(15.2, 16.7), door(17.6, 18.6), small(18.9, 19.6), door(20.4, 21.4), small(21.6, 22.4), lab(23.4, 27.6)],
    [lab(1.0, 4.8), lab(6.0, 9.8), gate(12.2, 15.2), gate(17.9, 20.9), gate(23.8, 27.3)],
    [win(0.6, 1.7, 0.1, 3.0), dbl(1.7, 3.5, 2.4), win(3.5, 4.6, 0.1, 3.0), lab(10.6, 13.4), lab(14.2, 17.0)],
    [lab(1.2, 6.6), lab(15.8, 17.2)]);
  wall(2.20, 7.60, 22.80, 7.75, L, null, [dbl(6.6, 8.0), door(12.0, 13.2), door(18.05, 18.95), door(20.9, 22.1)]);
  wall(0.30, 4.90, 2.20, 5.10, L, null, [slide(0.6, 1.5)], 'lift');              // lift: ușă spre hol (sud)
  wall(2.00, 5.10, 2.20, 7.67, L, null, [], 'lift'); wall(0.30, 7.57, 2.20, 7.75, L, null, [], 'lift');
  wall(5.61, 5.32, 17.12, 5.47, L, null, [door(6.6, 7.6), door(11.1, 12.0), door(13.35, 14.3), door(15.6, 16.5)]);
  wall(5.61, 0.30, 5.76, 5.47, L); wall(10.53, 0.30, 10.68, 5.32, L); wall(12.73, 0.30, 12.88, 5.32, L);
  wall(12.88, 2.52, 14.83, 2.67, L); wall(14.83, 0.30, 14.98, 5.32, L, null, [door(0.9, 1.7)]);
  wall(16.97, 0.30, 17.12, 7.60, L, null, [door(6.1, 7.0)]);
  wall(17.12, 3.72, 22.65, 3.87, L); wall(19.81, 0.30, 19.96, 7.60, L);
  wall(11.29, 7.75, 11.44, 17.30, L, null, [slide(11.8, 14.8, 3.0)], 'ei60');    // ușă glisantă EI60 300×300
  wall(20.65, 7.75, 20.80, 9.75, L, null, [], 'ei60'); wall(20.80, 9.60, 22.65, 9.75, L, null, [door(21.2, 22.1)], 'ei60');
  wall(22.65, 0.30, 22.80, 17.30, L, null, [door(1.8, 2.7)], 'ei60');
  // cabine WC (pereți 5 cm, h 2,1 m)
  for (const [x0, x1, xm] of [[10.68, 12.73, 11.705], [14.98, 16.97, 15.975]]) {
    wall(x0, 1.67, x1, 1.72, L, null, [door(x0 + 0.25, x0 + 0.85), door(xm + 0.2, xm + 0.8)], 'cubicle');
    wall(xm - 0.025, 0.30, xm + 0.025, 1.67, L, null, [], 'cubicle');
  }
}
// Etaj 1
{
  const L = 1, w = (a, b) => win(a, b, 0.9, 2.8), small = (a, b) => win(a, b, 1.6, 2.5);
  shell(L,
    [w(0.8, 4.8), w(6.3, 10.5), w(12.2, 16.4), w(17.7, 21.9), w(23.6, 27.8)],
    [w(1.0, 4.6), w(6.1, 9.7), w(11.7, 16.3), w(18.2, 22.4), w(23.6, 27.8)],
    [small(0.6, 2.2), small(3.0, 4.6), dbl(8.1, 9.5), w(10.6, 13.4), w(14.2, 17.0)],
    [w(1.2, 6.2), dbl(8.1, 9.5), w(10.6, 13.4), w(15.8, 17.2)]);
  wall(0.30, 7.57, 2.20, 7.77, L, null, [slide(0.6, 1.5)], 'lift');              // lift: ușă spre coridor (nord)
  wall(0.30, 4.90, 2.20, 5.10, L, null, [], 'lift'); wall(2.00, 5.10, 2.20, 7.57, L, null, [], 'lift');
  wall(2.20, 7.60, BW - E, 7.75, L, null, [door(2.65, 3.6), door(4.45, 5.45), door(6.5, 7.5), door(15.5, 16.7), door(17.6, 18.6), door(26.6, 27.8)]);
  wall(E, 9.85, BW - E, 10.0, L, null, [door(0.9, 1.9), door(8.4, 9.4), door(10.9, 11.9), door(18.4, 19.6), door(26.4, 27.4)]);
  wall(0.30, 2.52, 5.76, 2.67, L, null, [door(4.55, 5.45)]);
  wall(2.20, 4.92, 4.38, 5.07, L); wall(0.30, 4.92, 2.20, 4.90, L);
  wall(2.20, 5.07, 2.20, 5.07, L);
  wall(4.23, 2.67, 4.38, 7.60, L, null, [door(3.3, 4.2)]);
  wall(5.61, 0.30, 5.76, 7.60, L); wall(9.93, 10.0, 10.08, BD - E, L);
  wall(16.97, 0.30, 17.12, 7.60, L); wall(16.97, 10.0, 17.12, BD - E, L);
  wall(0.30, 1.77, 2.93, 1.82, L, null, [door(0.65, 1.25), door(1.95, 2.55)], 'cubicle');
  wall(1.58, 0.30, 1.63, 1.77, L, null, [], 'cubicle'); wall(2.88, 0.30, 2.93, 1.77, L, null, [], 'cubicle');
  wall(1.58, 2.67, 1.63, 4.92, L, null, [door(3.45, 4.05)], 'cubicle');
}
// Etaj 2
{
  const L = 2, w = (a, b) => win(a, b, 0.9, 3.3), bays = [0, 1, 2, 3, 4].map(k => w(0.84 + 5.68 * k, 4.84 + 5.68 * k));
  shell(L, bays, bays.map(o => [...o]), [dbl(8.1, 9.5)], [dbl(8.1, 9.5)]);
  wall(0.30, 7.60, BW - E, 7.75, L, null, [slide(0.7, 1.8), door(4.5, 5.4), door(6.4, 7.4), door(10.6, 11.6), door(22.9, 23.9), door(26.9, 27.9)]);
  wall(E, 9.85, BW - E, 10.0, L, null, [door(10.6, 11.6), door(12.9, 13.9), door(14.5, 15.5), dbl(22.85, 24.25)]);   // ușa principală a sălii: la cota ±0 a rândurilor 1–2, lângă locul PMR (accesibilă)
  wall(5.605, 0.30, 5.755, 7.60, L); wall(16.965, 0.30, 17.115, 7.60, L);
  wall(2.20, 5.10, 2.40, 7.60, L, null, [], 'lift'); wall(0.30, 5.10, 2.40, 5.30, L, null, [], 'lift');
  wall(2.40, 5.15, 4.225, 5.30, L);
  wall(4.225, 0.30, 4.375, 7.60, L, null, [door(1.4, 2.3), door(3.8, 4.7), door(5.7, 6.6)]);
  wall(0.30, 2.825, 4.225, 2.975, L);
  for (const x of [1.5, 2.7]) { wall(x, 0.30, x + 0.05, 1.9, L, null, [], 'cubicle'); wall(x, 3.30, x + 0.05, 5.15, L, null, [], 'cubicle'); }
  wall(14.075, 10.0, 14.325, BD - E, L, null, [], 'acoustic');                     // perete acustic dublu arenă | regie/sas
  // sas | sală: ușa participanților (podest +0,60 → culoarul din spatele rândului 6) și ușa spre scenă (±0 → culoarul lateral sud)
  wall(17.075, 10.0, 17.225, BD - E, L, null, [door(10.05, 10.90), rdbl(12.22, 13.45, 0.6), glass(14.2, 16.9, 1.5, 2.9)], 'acoustic');
  wall(14.325, 13.50, 17.075, 13.65, L, null, [rdoor(15.8, 16.7, 0.6)]);
}
export const WALLS = PW.filter(w => w[2] > w[0] && w[3] > w[1]).map(([x0, y0, x1, y1, lvl, ext, ops, kind]) => {
  const alongX = (x1 - x0) >= (y1 - y0);
  return [x0, y0, x1, y1, lvl, ext, ops, kind, alongX];
});

// ------------------------------------------------------------------ lift și scări exterioare
export const LIFT = { x0: 0.30, y0: 5.10, x1: 2.0, y1: 7.57, approach: [[1.05, 4.40], [1.10, 8.70], [1.25, 8.70]], door: ['sud spre hol', 'nord spre coridor', 'nord spre coridor'] };
// S1 (vest) și S2 (est): podeste la +4,80 / +8,40 în dreptul coridorului, rampe 2×15 tr. (parter–etaj 1) și 2×11 tr. (etaj 1–etaj 2).
export const STAIRS = [{ id: 'S1', x0: -2.75, x1: 0, sign: -1, face: 0 }, { id: 'S2', x0: BW, x1: BW + 2.75, sign: 1, face: BW }];
export const STAIR_Y = { landing: [7.40, 10.0], run1: [10.0, 14.2], mid1: [14.2, 15.55], run2: [10.0, 13.08], mid2: [13.08, 15.55] };
const LANE_IN = [0.05, 1.25], LANE_OUT = [1.35, 2.55];
// d = distanța față de fațadă (0 la fațadă, 2,75 la ecranul exterior)
export function stairSurfaces(d, y) {
  const S = STAIR_Y, out = [], inLane = l => d >= l[0] && d <= l[1];
  if (d < 0 || d > 2.6) return out;
  if (y >= S.landing[0] && y <= S.landing[1]) { out.push(H1, H2); }
  if (inLane(LANE_OUT) && y >= S.run1[0] && y <= S.run1[1]) out.push(2.4 * (y - 10) / 4.2);                 // rampa 1: 0 → +2,40
  if (inLane(LANE_IN) && y >= S.run1[0] && y <= S.run1[1]) out.push(H1 - 2.4 * (y - 10) / 4.2);            // rampa 2: +2,40 → +4,80
  if (y >= S.mid1[0] && y <= S.mid1[1] && d >= 0.05 && d <= 2.55) out.push(2.4);
  if (inLane(LANE_OUT) && y >= S.run2[0] && y <= S.run2[1]) out.push(H1 + 1.8 * (y - 10) / 3.08);          // rampa 3: +4,80 → +6,60
  if (inLane(LANE_IN) && y >= S.run2[0] && y <= S.run2[1]) out.push(H2 - 1.8 * (y - 10) / 3.08);           // rampa 4: +6,60 → +8,40
  if (y >= S.mid2[0] && y <= S.mid2[1] && d >= 0.05 && d <= 2.55) out.push(6.6);
  return out;
}
export const LANES = { inner: LANE_IN, outer: LANE_OUT };

// ------------------------------------------------------------------ sala multimedia: gradene, scenă, sas
export const HALL = {
  stage: [25.70, 10.0, 28.10, 17.30], stageH: 0.45,
  tiers: [[24.52, 0], [22.52, 0], [21.52, 0.15], [20.52, 0.30], [19.52, 0.45], [17.225, 0.60]],   // [x de la care începe treapta spre vest, cotă]
  rows: [24.32, 23.32, 22.32, 21.32, 20.32, 19.32],
  sasSteps: [15.60, 17.05, 10.95, 12.15], sasLanding: [15.60, 12.15, 17.075, 13.50],
  passage: [17.225, 10.0, 24.80, 10.92],   // culoar lateral ±0 de la ușa din sas până la treptele scenei
};
export function hallFloor(x, y) {
  if (x >= 25.70) return HALL.stageH;
  if (x >= 24.80 && x < 25.70 && y >= 10.05 && y <= 10.95) return Math.min(0.45, Math.floor((x - 24.80) / 0.30 + 1) * 0.15);  // treptele scenei
  if (y < HALL.passage[3] && x < HALL.passage[2]) return 0;                                       // culoarul lateral spre scenă
  if (x >= 24.52) return 0;
  if (x >= 22.52) return 0;
  if (x >= 21.52) return 0.15;
  if (x >= 20.52) return 0.30;
  if (x >= 19.52) return 0.45;
  return 0.60;
}
export function sasFloor(x, y) {
  const [sx0, sx1, sy0, sy1] = HALL.sasSteps;
  if (x >= sx0 && y >= sy1) return 0.60;
  if (x >= sx0 && x <= sx1 && y >= sy0) return Math.min(0.60, Math.floor((y - sy0) / 0.30 + 1) * 0.15);
  return 0;
}

// ------------------------------------------------------------------ suprafețe de călcat
export function surfacesAt(x, y) {
  if (x >= 0 && x <= BW && y >= 0 && y <= BD) {
    const s = [0, H1];
    if (x >= 17.225 && y >= 10.0 && y <= BD - E) s.push(H2 + hallFloor(x, y));
    else if (x >= 14.325 && x <= 17.075 && y >= 13.65 && y <= BD - E) s.push(H2 + 0.6);
    else if (x >= 14.325 && x < 17.225 && y >= 10.0 && y < 13.65) s.push(H2 + sasFloor(x, y));
    else s.push(H2);
    return s;
  }
  for (const st of STAIRS) {
    const d = st.sign < 0 ? -x : x - BW;
    if (d >= 0 && d <= 2.6 && y >= STAIR_Y.landing[0] && y <= 15.6) {
      const s = stairSurfaces(d, y);
      // sub podeste și rampe se poate merge pe teren
      return [0, ...s];
    }
  }
  return [0];
}
