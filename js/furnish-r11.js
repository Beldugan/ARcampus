// R11 · mobilarea și dotarea fiecărei încăperi la coordonatele din planșele rev. C.
// Parter și etaj 1: dreptunghiurile mobilierului extrase din vectorii planșelor A03/A04. Etaj 2: A04.1/A04.2.
// put(obiect, x, y, rotație°, nivel, fișă): rotația 0 = fața utilizatorului spre sud (−y); 180 = nord; 90 = est; −90 = vest.
import * as THREE from 'three';
import { FACT as F, D, car } from './equipment.js';
import * as R from './equipment-r11.js';
import { seatedStudent, standingStudent } from './detail.js';
import { LEVEL_H } from './plan-r11.js';

// Discipline UPT – „Drone Engineering and Aeronautical Informatics”, plan de învățământ 2026–2030 (Anexa 1)
export const U = {
  FD: 'Flight Dynamics I–III (sem. 4–6) · Flight Testing or Simulation Deployment (sem. 8)',
  CTRL: 'System Theory and Automation/Control · Optimal Control and Estimation · Dynamical Systems',
  AI: 'Introduction to AI · Machine Learning · Perception Systems / Sensing and Image Processing',
  PROG: 'Computer Programming 1–2 · Computer Assisted Mathematics · Foundations of OOP',
  SIM: 'Digital Twins · Safety, Verification & Validation · Testing, Analysis and Simulation · Uncertainty Estimation · Certification',
  DEC: 'Decision Systems for Aeronautics I–II · Human-Computer Teams · Robotics & Autonomy / Drone Operating System',
  AUTO: 'Autonomous/Automated Functions for Aerospace · Flight Testing (sem. 8, proiect)',
  AERO: 'Introduction to Aerodynamics & Aeronautical Systems · Foundations of Aerodynamics',
  PROP: 'Introduction to Propulsion Systems',
  MAN: 'UAV Manufacturing · 3D Printing',
  EMB: 'Embedded Systems / IoT Embedded Software · Hardware Design and FPGA · Communication Systems',
  CAD: 'Introduction to 3D Modeling · 3D Modeling · Electronic CAD Techniques · 3D Printing',
  MEAS: 'Introduction to Measurement Systems · Sensors, Signals and Systems · Fundamentals of Electric and Electronic Circuits',
};
const SRC = 'Planșe rev. C (A03, A04, A04.1, A04.2) · notă conceptuală rev. C';

export function buildEquipment(scene) {
  const root = new THREE.Group(); root.name = 'echipamente'; scene.add(root); const items = [];
  const put = (obj, x, y, rot, lvl, name = '', disc = '', lucrari = [], { collide = true, h = 0, desc = '' } = {}) => {
    obj.position.set(x, LEVEL_H[lvl] + h, -y); obj.rotation.y = THREE.MathUtils.degToRad(rot);
    obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const info = name ? { name, disc, lucrari, sursa: SRC, desc } : null;
    if (info) obj.userData.info = info; obj.userData.plan = { x, y, rot, lvl }; root.add(obj); items.push({ obj, lvl, collide, info }); return obj;
  };
  const deco = (obj, x, y, rot, lvl, h = 0) => put(obj, x, y, rot, lvl, '', '', [], { collide: false, h });
  const stools = (xs, y, lvl, h = 0) => xs.forEach(x => put(R.stool(), x, y, 0, lvl, '', '', [], { h }));

  // =============================================================== PARTER (A03)
  // P.01 Hol intrare + recepție
  put(R.receptionDesk(2.1), 4.0, 2.85, -90, 0, 'Recepție / informare', 'Spații comune', ['Control acces cu card', 'Informare vizitatori și programări service / ITP']);
  put(R.infoTotem(), 5.2, 4.6, -90, 0, 'Display informativ (digital signage)', 'Spații comune');
  put(F.bench(), 2.2, 0.55, 180, 0, 'Banchetă de așteptare', 'Spații comune');
  deco(R.accessReader(), 0.55, 1.5, 90, 0); deco(R.accessReader(), 0.55, 3.7, 90, 0);
  put(F.plant(1.4), 1.0, 0.75, 0, 0);
  // P.03 Laborator motoare PCMAI + CCMAI (A03: 3 standuri, autoturism secționat, Dacia 1300 secț., mese)
  const engineWorks = ['Caracteristica de turație și de sarcină', 'Diagrama de distribuție, consum orar și specific', 'Măsurarea emisiilor și a opacității'];
  for (const [x, kind, nm] of [[1.40, 'MPI', 'Stand motor Renault K7J 1.4 MPI'], [3.75, 'MPI', 'Stand motor 1.6 8V'], [6.10, 'dCi', 'Stand motor Renault 1.5 dCi']]) {
    put(F.engineRotStand(kind), x, 15.90, 90, 0, nm, D.PCMAI + ' · ' + D.DA, engineWorks);
    put(F.extractionReel(2.2), x, 16.75, 0, 0, '', '', [], { collide: false, h: 4.2 });
  }
  put(R.carCutawayPlinth(car(0xb9bdc1, 'logan', { openHood: true })), 8.99, 15.545, 0, 0, 'Autoturism didactic secționat', D.CCA + ' · ' + D.BAZ, ['Identificarea subansamblelor', 'Fluxul de putere motor – roți motoare']);
  put(F.engineRotStand('MPI', true), 1.60, 11.35, 0, 0, 'Motor Dacia 1300 secționat', D.CCMAI, ['Mecanismul bielă-manivelă', 'Mecanismul de distribuție, ungerea și răcirea']);
  put(F.enginePartsBench(2.2), 4.50, 11.35, 0, 0, 'Masă de demontare (piston, biele, arbore cotit, chiulasă)', D.CCMAI, ['Demontare / remontare motor', 'Măsurarea jocurilor și a ovalității']);
  put(R.graniteTable(2.2, 0.9), 7.50, 11.35, 0, 0, 'Masă de măsurare cu placă de granit', D.CCMAI + ' · Metrologie', ['Micrometrare cilindri și fusuri', 'Verificare planeitate chiulasă']);
  for (const x of [1.60, 4.50, 7.50]) { stools([x - 0.7, x, x + 0.7], 10.45, 0); stools([x - 0.7, x, x + 0.7], 12.25, 0); }
  stools([8.4, 9.6], 13.2, 0);
  put(R.teacherDesk(1.2, 0.6), 10.20, 8.75, 180, 0, 'Catedră', 'Mobilier didactic');
  deco(R.whiteboardWall(4.8), 4.0, 7.77, 180, 0); deco(R.screenWall(2.4), 7.7, 7.80, 180, 0, 0.6);
  put(F.toolCabinet(), 10.98, 9.60, -90, 0, 'Dulap de scule', D.PRA); put(F.toolCabinet(), 10.98, 10.50, -90, 0, 'Dulap de scule', D.PRA);
  // P.14 Hală service – post 1 elevator 2 coloane, post 2 diagnoză / geometrie (A03)
  put(F.twoPostLift(true, 0x263039, 'duster'), 13.655, 12.90, 90, 0, 'Post 1 · elevator cu 2 coloane 3,5 t (Dacia Duster)', D.FRA + ' · ' + D.PRA, ['Inspecția trenului de rulare', 'Înlocuire plăcuțe / discuri de frână', 'Schimb de ulei și filtre']);
  put(R.scissorLift(car(0xeef0f1, 'clio')), 19.385, 12.80, 0, 0, 'Post 2 · elevator foarfecă 4 t cu platforme de geometrie (Renault Clio)', D.DA + ' · ' + D.PRA, ['Diagnoză OBD', 'Geometria roților 3D (convergență, cădere, fuga pivotului)']);
  put(R.alignerTower(), 19.385, 8.80, 180, 0, 'Aparat de geometrie roți 3D', D.DA);
  put(F.workbench(4.6, 4.6), 22.24, 12.70, -90, 0, 'Banc de lucru cu menghină și perete de scule', D.PRA);
  put(F.tireChanger(), 16.50, 15.90, 0, 0, 'Mașină de demontat anvelope', D.PRA); put(F.wheelBalancer(), 16.50, 14.40, 0, 0, 'Echilibror roți', D.PRA);
  put(F.batteryTester(), 21.95, 16.55, 0, 0, 'Încărcător și tester baterii', D.PRA); put(F.jack(), 21.40, 10.60, 90, 0, 'Cric hidraulic', D.PRA, [], { collide: false });
  for (const x of [13.655, 19.385]) put(F.extractionReel(2.1), x, 16.6, 0, 0, '', '', [], { collide: false, h: 4.2 });
  put(F.oilDrainer(), 22.33, 9.15, -90, 0, 'Stație de recuperare a uleiului uzat', D.PRA); put(R.flammableCabinet(0.9), 21.10, 8.25, 90, 0, 'Dulap ignifug EI60 – uleiuri și deșeuri', 'Securitate la incendiu');
  deco(R.whiteboardWall(3.6), 15.3, 7.78, 180, 0);
  // P.15 Linie ITP clasa a II-a (A03: stand frânare cu role, canal 80×780, regloscop, gaze / opacimetru)
  put(F.pit(7.8, 0.8), 25.55, 7.50, 90, 0, 'Canal de vizitare 80 × 780 cm', D.ITP, ['Verificarea jocurilor la direcție și suspensie', 'Inspecția sistemului de evacuare'], { collide: false });
  put(car(0xb9bdc1, 'golf'), 25.64, 7.31, 90, 0, 'Autoturism pe linia ITP (VW Golf, model orientativ)', D.ITP);
  put(F.brakeTester(), 25.55, 13.05, 90, 0, 'Stand de frânare cu role', D.ITP, ['Eficacitatea frânei de serviciu și de staționare', 'Dezechilibrul între roțile unei punți'], { collide: false });
  put(F.headlightTester(), 25.55, 1.70, 180, 0, 'Regloscop', D.ITP, ['Reglajul fasciculului luminos']);
  put(F.gasCart(), 27.52, 9.60, -90, 0, 'Analizor gaze + opacimetru', D.ITP, ['Emisii poluante MAS (CO, HC, λ)', 'Opacitatea gazelor MAC']);
  put(F.playDetector(), 25.55, 4.40, 90, 0, 'Plăci pentru jocuri la direcție și suspensie', D.ITP, [], { collide: false });
  deco(R.whiteboardWall(3.6), 22.82, 11.6, 90, 0);
  // Anexe parter
  put(F.boardTable(2.9, 1.1), 8.15, 2.45, 0, 0, 'Masă de ședințe pentru 10 persoane', 'Sală protocol');
  for (const x of [7.00, 7.70, 8.40, 9.10]) { put(F.execChair(), x, 1.55, 180, 0); put(F.execChair(), x, 3.35, 0, 0); }
  put(F.execChair(), 6.35, 2.45, 90, 0); put(F.execChair(), 9.95, 2.45, -90, 0);
  deco(R.wallDisplay(1.6, 'cad', 21, 1.3), 9.0, 5.30, 0, 0);
  put(R.lockerBank(8), 17.40, 5.70, 90, 0, 'Dulapuri vestiar (2 compartimente)', 'Vestiar service'); put(F.bench(), 18.20, 6.20, 90, 0, 'Bancă vestiar', 'Vestiar service');
  put(R.showerCabin(), 19.35, 4.40, 0, 0, 'Duș', 'Vestiar service');
  put(R.metalShelf(3.4, 0.5), 20.25, 5.70, 90, 0, 'Raft metalic piese', 'Magazie SDV'); put(R.metalShelf(3.4, 0.5), 22.35, 5.70, -90, 0, 'Raft metalic piese', 'Magazie SDV');
  put(F.compressor(), 17.85, 0.90, 180, 0, 'Compresor cu șurub cu uscător', 'Instalații'); put(R.inverterPanel(), 17.75, 3.62, 0, 0, 'Invertor fotovoltaic', 'Instalații');
  put(R.electricBoard(), 19.33, 3.53, 0, 0, 'Tablou electric general (TE)', 'Instalații');
  put(F.pcDesk('cad', 3, 1.4), 20.78, 2.88, 0, 0, 'Birou ITP conectat la sistemul RAR', D.ITP); put(R.archiveCabinet(1.85), 22.37, 1.375, -90, 0, 'Arhivă ITP', D.ITP);
  // WC parter
  for (const x of [11.20, 12.25, 15.45, 16.50]) put(F.toilet(), x, 0.61, 180, 0, 'WC', 'Grup sanitar');
  put(F.sink(), 10.89, 3.20, 90, 0); put(F.sink(), 10.89, 4.20, 90, 0); put(F.sink(), 15.19, 3.60, 90, 0);
  put(F.toilet(), 14.52, 3.30, -90, 0, 'WC accesibil', 'Grup sanitar'); put(F.sink(), 13.50, 2.88, 180, 0); put(R.slopSink(1.9), 13.85, 0.53, 180, 0, 'Boxă curățenie', 'Anexe');

  // =============================================================== ETAJ 1 (A04)
  const L1 = 1;
  // E.06 Laborator Mecatronică, SAA și Diagnosticare
  const e06 = [
    [9.20, 1.80, 'ST1 · Injecție și aprindere', 'MPI / GDI · bobine · senzori', 'inj', D.MAM1, ['Comanda injectoarelor și a bobinelor', 'Senzori de poziție arbore cotit / came']],
    [12.00, 1.80, 'ST2 · ABS / ESP', 'senzori turație roată · modulator', 'abs', D.SAA, ['Semnalele senzorilor de turație', 'Ciclul de reglare ABS']],
    [14.80, 1.80, 'ST3 · Rețele CAN / LIN', '5 ECU-uri în rețea', 'can', D.MAM2, ['Analiza cadrelor CAN', 'Diagnoza defectelor de magistrală']],
    [9.20, 5.00, 'ST4 · Senzori și actuatoare', 'MAP · MAF · λ · clapetă', 'sens', D.MAM1, ['Caracteristici statice ale senzorilor', 'Comanda actuatoarelor PWM']],
    [12.00, 5.00, 'Launch X431 + ECU', 'diagnoză și programare ECU', 'x431', D.DA, ['Citire / ștergere coduri de defect', 'Parametri în timp real, teste de componente']],
    [14.80, 5.00, 'AVL DiTEST / osciloscop auto', 'osciloscop 4 canale', 'scope', D.DA + ' · ' + U.MEAS, ['Oscilograme injector / aprindere', 'Măsurări pe circuite electrice']],
  ];
  for (const [x, y, t, sub, kind, disc, w] of e06) { put(R.didacticStand(t, sub, kind), x, y, 0, L1, t, disc, w); stools([x - 0.55, x, x + 0.55], y - 0.80, L1); }
  put(R.tallCabinets(6.8, 'Componente / senzori'), 16.60, 3.80, -90, L1, 'Dulap componente și senzori', D.MAM1);
  put(R.teacherDesk(1.2, 0.6), 7.00, 2.50, 90, L1, 'Catedră', 'Mobilier didactic');
  deco(R.whiteboardWall(3.6), 5.78, 2.9, 90, L1); deco(R.screenWall(2.7), 5.79, 6.0, 90, L1, -0.05);
  // E.07 Laborator HEV
  put(R.didacticStand('Trainer HSD', 'sistem hibrid serie-paralel', 'hsd'), 20.70, 1.80, 0, L1, 'Trainer sistem hibrid HSD', D.HEV, ['Modurile de funcționare ale sistemului hibrid', 'Fluxul de energie motor termic – MG1 – MG2']);
  const bat = F.batteryMockup(); bat.scale.setScalar(0.78); put(bat, 23.50, 1.80, 0, L1, 'Baterie HV demontabilă (model ≤ 60 V)', D.HEV, ['Structura modulelor și a celulelor', 'Măsurarea tensiunilor de celulă']);
  const bev = F.emotorBench(); bev.scale.setScalar(0.81); put(bev, 26.30, 1.80, 0, L1, 'Trainer grup motopropulsor BEV', D.HEV, ['Motor sincron cu magneți permanenți + invertor', 'Recuperarea energiei la frânare']);
  put(R.didacticStand('Încărcare AC / DC', 'wallbox + simulator vehicul', 'ev'), 20.70, 5.00, 0, L1, 'Stand încărcare AC / DC', D.HEV, ['Protocolul de încărcare (Mode 3 / CCS)', 'Puterea și randamentul la încărcare']);
  put(R.didacticStand('Izolație HV', 'tester izolație · EIP', 'iso'), 23.50, 5.00, 0, L1, 'Tester de izolație HV', D.HEV, ['Măsurarea rezistenței de izolație', 'Procedura de scoatere de sub tensiune']);
  put(R.didacticStand('BMS + CAN', 'echilibrare celule · comunicație', 'bms'), 26.30, 5.00, 0, L1, 'Stand BMS + CAN', D.HEV, ['Echilibrarea celulelor', 'Mesajele BMS pe magistrala CAN']);
  for (const [x, y] of [[20.70, 1.80], [23.50, 1.80], [26.30, 1.80], [20.70, 5.00], [23.50, 5.00], [26.30, 5.00]]) stools([x - 0.55, x, x + 0.55], y - 0.80, L1);
  put(F.hvCabinet(), 27.80, 0.95, -90, L1, 'Dulap EIP pentru înaltă tensiune', D.HEV); put(F.hvCabinet(), 27.80, 1.85, -90, L1, 'Dulap EIP pentru înaltă tensiune', D.HEV);
  put(R.dielectricMat(7.65, 0.63), 23.505, 7.195, 0, L1, 'Covor dielectric', D.HEV, [], { collide: false });
  put(R.teacherDesk(1.2, 0.6), 18.40, 2.50, 90, L1, 'Catedră', 'Mobilier didactic');
  deco(R.whiteboardWall(3.6), 17.14, 2.9, 90, L1); deco(R.screenWall(2.7), 17.15, 6.0, 90, L1, -0.05);
  // E.09 Sală seminar – 50 de scaune cu pupitru + loc PMR (pozițiile din A04)
  const rowsY = [10.60, 11.20, 11.80, 12.40, 13.40, 14.00, 14.60, 15.20];
  for (const x of [2.40, 3.30, 4.20, 5.10, 6.00, 6.90]) for (const y of rowsY) put(R.seminarChair(), x, y, 90, L1);
  for (const y of [10.60, 11.20]) put(R.seminarChair(), 1.50, y, 90, L1);
  put(R.pmrFloorMark(0.93, 1.23), 1.505, 13.575, 0, L1, 'Loc PMR', 'Accesibilitate (NP 051)', [], { collide: false });
  put(R.teacherDesk(1.2, 0.6), 8.30, 15.00, -90, L1, 'Catedră', 'Sală seminar');
  deco(R.whiteboardWall(3.0), 9.91, 14.6, -90, L1); deco(R.screenWall(2.7), 9.90, 12.0, -90, L1, -0.05);
  // E.10 Laborator CAD + imprimare 3D – 21 posturi PC în trei coloane
  let seed = 70;
  for (const x of [11.075, 12.725, 14.375]) for (const y of [11.15, 11.93, 12.71, 13.49, 14.27, 15.05, 15.83]) put(F.pcDesk('cad', seed++, 0.74), x, y, -90, L1, 'Post CAD', D.CAD + ' · ' + U.CAD, ['Modelare 3D piese și ansambluri', 'Desen de execuție, CAD electronic']);
  put(R.printerBench(), 16.05, 10.50, 180, L1, '2 imprimante 3D FDM (incintă închisă cu filtrare)', U.CAD, ['Pregătirea fișierelor (slicing)', 'Imprimarea prototipurilor']);
  put(R.teacherDesk(1.2, 0.6), 15.60, 14.60, -90, L1, 'Catedră', 'Mobilier didactic');
  deco(R.whiteboardWall(2.4), 16.95, 14.9, -90, L1); deco(R.screenWall(1.8), 16.94, 12.4, -90, L1, -0.05);
  // E.11 Laborator CCA – Caroserii și Dinamică
  const e11 = [
    [18.95, 15.85, 'Cutie de viteze', 'secționată', [F.gearboxCut], D.CCA, ['Raporturi de transmitere', 'Sincronizatoare și mecanismul de selectare']],
    [21.75, 15.85, 'Ambreiaj', 'disc + mecanism · arbore cardanic', [F.clutch, F.cardanShaft], D.CCA, ['Calculul momentului transmisibil', 'Arborele cardanic și articulațiile']],
    [24.55, 15.85, 'Punte / diferențial', 'punte motoare secționată', [F.axle], D.CCA, ['Diferențialul conic simplu', 'Transmisia principală']],
    [18.95, 12.05, 'Direcție + suspensie', 'casetă cu cremalieră · McPherson', [F.steeringRack, F.strut], D.CCA + ' · ' + D.DIN, ['Raportul mecanismului de direcție', 'Caracteristica elastică a suspensiei']],
  ];
  for (const [x, y, t, sub, list, disc, w] of e11) { put(R.partsTable(t, sub, list), x, y, 0, L1, t, disc, w); stools([x - 0.65, x, x + 0.65], y - 0.85, L1); }
  const sp = F.sheetParts(); put(sp, 21.75, 12.05, 0, L1, 'Banc caroserie (elemente ambutisate, măsurare)', D.CAR, ['Structura caroseriei autoportante', 'Măsurători de geometrie a caroseriei']); stools([21.10, 21.75, 22.40], 11.20, L1);
  put(R.didacticStand('Dinamică – achiziție date', 'accelerometre · unghi volan · GPS', 'daq', 1.9, 0.9), 24.55, 12.05, 0, L1, 'Sistem de achiziție de date pentru dinamică', D.DIN, ['Accelerația la demarare și frânare', 'Virajul în regim stabilizat']); stools([23.90, 24.55, 25.20], 11.20, L1);
  put(R.teacherDesk(1.2, 0.6), 26.70, 11.60, -90, L1, 'Catedră', 'Mobilier didactic');
  deco(R.whiteboardWall(3.6), 28.08, 14.6, -90, L1); deco(R.screenWall(2.7), 28.07, 11.4, -90, L1, -0.05);
  // WC etaj 1
  put(F.toilet(), 0.95, 0.61, 180, L1, 'WC', 'Grup sanitar'); put(F.toilet(), 2.25, 0.61, 180, L1, 'WC', 'Grup sanitar'); put(F.sink(), 5.00, 0.51, 180, L1);
  put(F.toilet(), 0.61, 3.80, 90, L1, 'WC', 'Grup sanitar'); put(F.toilet(), 0.61, 3.20, 90, L1, 'WC', 'Grup sanitar'); put(F.sink(), 2.40, 4.71, 0, L1); put(F.sink(), 3.40, 4.71, 0, L1);
  put(F.toilet(), 2.60, 5.38, 180, L1, 'WC accesibil', 'Grup sanitar'); put(F.sink(), 4.02, 6.30, -90, L1);

  // =============================================================== ETAJ 2 (A04.1, A04.2)
  const L2 = 2;
  // E2.06 Transporturi Inteligente și Monitorizare Aeriană: 10 mese duble GPU, 2 simulatoare, perete video
  for (const x of [7.95, 9.55, 11.15, 12.75, 14.35]) for (const y of [1.80, 4.80]) put(R.gpuDesk(), x, y, 90, L2, 'Masă dublă cu 2 stații GPU', U.FD + ' · ' + U.AI, ['Simulare de zbor și SITL', 'Antrenarea rețelelor neuronale pentru percepție', 'Programare, calcul științific']);
  put(R.flightSim(), 16.125, 1.65, -90, L2, 'Simulator de zbor / HIL', U.FD + ' · ' + U.SIM, ['Hardware-in-the-loop cu autopilot real', 'Validarea legilor de comandă']);
  put(R.flightSim(), 16.125, 4.05, -90, L2, 'Simulator de zbor / HIL', U.FD + ' · ' + U.SIM, ['Misiuni de monitorizare a traficului', 'Testarea scenariilor de avarie']);
  put(R.teacherDesk(1.5, 0.8), 6.85, 4.05, 90, L2, 'Catedră cu pupitru de comandă a afișării', 'Mobilier didactic');
  put(R.videoWall2x2(3.6), 5.775, 3.8, 90, L2, 'Perete video GCS / monitorizare trafic (2 × 2 × 55″)', U.CTRL + ' · ' + U.FD, [], { collide: false });
  // E2.07 Aerodinamică, Propulsie și Integrare UAV
  put(R.windTunnel(), 20.35, 1.50, 0, L2, 'Tunel aerodinamic didactic', U.AERO, ['Polara profilului aerodinamic', 'Distribuția de presiune', 'Coeficienții de portanță și rezistență']);
  put(R.thrustCage(3.6, 1.6), 26.00, 1.50, 180, L2, 'Bancuri de tracțiune motor–elice', U.PROP, ['Caracteristica tracțiune – turație', 'Randamentul grupului motor–elice']);
  for (const [x, y] of [[18.60, 3.70], [20.80, 3.70], [18.60, 5.60], [20.80, 5.60]]) { put(R.integrationTable(), x, y, 0, L2, 'Post integrare UAV', U.MAN + ' · ' + U.EMB, ['Asamblarea și cablarea dronei', 'Configurarea autopilotului']); stools([x - 0.45, x + 0.45], y - 0.65, L2); stools([x - 0.45, x + 0.45], y + 0.65, L2); }
  put(R.electronicsBench(3.4), 24.50, 3.70, 180, L2, 'Banc electronică: osciloscop, surse, analizor logic / spectru', U.EMB + ' · ' + U.MEAS, ['Depanarea plăcilor de comandă', 'Programare FPGA și microcontrolere']); stools([23.40, 24.50, 25.60], 4.40, L2);
  put(R.lipoCabinet(), 23.15, 5.70, 180, L2, 'Dulap ignifug pentru baterii LiPo', 'Securitate'); put(R.kitCabinet(2.2), 25.10, 5.70, 180, L2, 'Dulap kituri FPGA / embedded / IoT', U.EMB);
  put(R.teacherDesk(1.5, 0.8), 27.05, 3.75, -90, L2, 'Catedră', 'Mobilier didactic'); deco(R.whiteboardWall(3.4), 28.08, 4.5, -90, L2);
  // E2.09 Arenă de zbor: plasă 9,4 × 6,7 × 3,7 m, motion capture 8 camere, zonă de control
  const arenaInfo = ['Zbor autonom cu localizare optică 6 DoF', 'Misiuni multi-dronă și evitarea obstacolelor', 'Proiect: Flight Testing / Autonomous Functions (sem. 8)'];
  put(R.netPanel(9.4), 5.30, 10.30, 0, L2, 'Incintă de zbor cu plasă', U.DEC + ' · ' + U.AUTO, arenaInfo); put(R.netPanel(9.4), 5.30, 17.00, 180, L2, 'Incintă de zbor cu plasă', U.DEC, arenaInfo);
  put(R.netPanel(6.7), 0.60, 13.65, 90, L2, 'Incintă de zbor cu plasă', U.DEC, arenaInfo);
  put(R.netPanel(3.5), 10.00, 12.05, 90, L2, 'Incintă de zbor cu plasă', U.DEC, arenaInfo); put(R.netPanel(2.2), 10.00, 15.90, 90, L2, 'Incintă de zbor – ușă interblocată', U.DEC, arenaInfo);
  deco(R.netRoof(9.4, 6.7), 5.30, 13.65, 0, L2);
  for (const [x, y, r] of [[0.6, 10.3, 45], [5.3, 10.3, 0], [10.0, 10.3, -45], [10.0, 13.65, -90], [10.0, 17.0, -135], [5.3, 17.0, 180], [0.6, 17.0, 135], [0.6, 13.65, 90]]) deco(R.mocapCamera(), x, y, r, L2, 3.55);
  put(R.landingPad(2.4, 1.2), 5.0, 13.6, 0, L2, 'Platformă de decolare / aterizare', U.AUTO, [], { collide: false });
  put(R.quadDrone(1.8), 3.0, 14.5, 0, L2, 'Dronă quadcopter de interior (ROS 2)', U.DEC, arenaInfo, { collide: false });
  put(R.quadDrone(1.8), 7.0, 12.5, 30, L2, 'Dronă în zbor (localizare motion capture)', U.AUTO, arenaInfo, { collide: false, h: 1.6 });
  put(R.quadDrone(1.4), 7.6, 15.6, 0, L2, 'Dronă de cercetare cu camera de adâncime', U.AI, arenaInfo, { collide: false });
  put(R.gcsTable(3, 3.0), 12.10, 11.20, 180, L2, 'Masă GCS / pilot · 3 stații', U.DEC + ' · ' + U.FD, ['Planificarea misiunii', 'Supravegherea zborului autonom']);
  put(R.gcsTable(3, 3.0), 12.10, 13.40, 180, L2, 'Masă GCS / pilot · 3 stații', U.DEC, ['Echipe om – sistem autonom (Human-Computer Teams)']);
  put(R.lipoCabinet(), 13.45, 16.65, 0, L2, 'Dulap ignifug LiPo cu detecție incendiu', 'Securitate'); put(R.droneRack(2.0), 11.60, 16.65, 0, L2, 'Raft flotă drone + server motion capture', U.DEC);
  // E2.10 Sală multimedia (A04.2): 49 fotolii catifea aubergine + 1 loc PMR, scenă +0,45, prezidiu 4 locuri
  const tierH = [0, 0, 0.15, 0.30, 0.45, 0.60], rowsX = [24.32, 23.32, 22.32, 21.32, 20.32, 19.32], omit = { 0: [0, 1], 5: [0, 1, 2] };
  let n = 1;
  rowsX.forEach((xr, k) => { for (let j = 0; j < 9; j++) { if (omit[k]?.includes(j)) continue; put(R.velvetArmchair(n), xr - 0.26, 11.25 + 0.60 * j, 90, L2, `Fotoliu R${k + 1} · loc ${n++}`, 'Sală multimedia', [], { h: tierH[k] }); } });
  put(R.pmrFloorMark(0.5, 1.14), 24.07, 11.55, 0, L2, 'Loc PMR cu însoțitor (rândul 1)', 'Accesibilitate (NP 051)', [], { collide: false });
  // placaj nuc + panouri textile: pe peretele de sud se întrerupe în dreptul ușii principale (x 22,85–24,25), ca ușa să se vadă și din sală
  deco(R.hallWallFinish(10.875), 22.6625, 17.28, 0, L2);
  for (const [x0, x1] of [[17.225, 22.79], [24.31, 28.10]]) deco(R.hallWallFinish(x1 - x0), (x0 + x1) / 2, 10.02, 180, L2);
  deco(R.hallWallFinish(1.52, 1.95), 23.55, 10.02, 180, L2, 2.1);
  put(R.presidiumTable(3.0), 26.775, 13.65, -90, L2, 'Prezidiu din nuc – 4 locuri', 'Sală multimedia', ['Microfoane gooseneck', 'Conexiuni HDMI / USB-C'], { h: 0.45 });
  for (const y of [12.575, 13.325, 14.075, 14.825]) put(R.presidiumChair(), 27.40, y, -90, L2, '', '', [], { h: 0.45 });
  put(R.lectern(), 26.50, 11.05, -90, L2, 'Pupitru de vorbitor cu display tactil', 'Sală multimedia', [], { h: 0.45 });
  put(R.ledWall(4.0, 2.25), 28.03, 13.65, -90, L2, 'Perete LED fine pitch ≤ 1,2 mm (≈ 4,0 × 2,25 m)', 'Sală multimedia – sistem AV', ['Prezentări 4K, videoconferință', 'Producție de evenimente hibride'], { collide: false, h: 1.0 });
  for (const y of [10.65, 16.65]) deco(R.stageCurtain(3.55, 1.25), 25.95, y, -90, L2, 0.45);
  { const v = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.45, 0.12), new THREE.MeshStandardMaterial({ color: 0x5b2346, roughness: 0.95 })); m.position.y = 0.22; v.add(m); deco(v, 25.95, 13.65, 90, L2, 3.55); }
  put(R.wallDisplay(2.17, 'cad', 77, 1.55), 23.50, 17.26, 0, L2, 'Display 4K 98″ (lateral)', 'Sală multimedia – sistem AV', [], { collide: false, h: 0.3 });
  put(R.wallDisplay(2.17, 'cad', 78, 1.55), 20.40, 10.04, 180, L2, 'Display 4K 98″ (lateral)', 'Sală multimedia – sistem AV', [], { collide: false, h: 1.25 });
  put(R.platformLift(), 25.25, 16.80, 0, L2, 'Platformă elevatoare PMR spre scenă', 'Accesibilitate (NP 051)');
  deco(R.chandelier(), 21.02, 13.65, 0, L2, 4.05);
  for (const y of [12.50, 14.80]) deco(R.ceilingMic(), 22.0, y, 0, L2, 4.0);
  for (const [x, y, r, h] of [[17.30, 13.65, 90, 2.6], [17.30, 10.60, 90, 2.6], [17.30, 16.70, 90, 2.6], [28.0, 16.80, -90, 2.4]]) put(R.ptzCamera(), x, y, r, L2, 'Cameră PTZ 4K cu urmărire automată', 'Sală multimedia – streaming', [], { collide: false, h });
  // E2.11 Regie AV și E2.12 sas
  for (const y of [14.20, 14.95, 15.70]) put(R.serverRack(2.0), 14.85, y, 90, L2, 'Rack 42U AV + streaming', 'Regie AV', ['Mixer video 4K, encoder RTMP / SRT, înregistrare', 'Procesor audio DSP, amplificatoare']);
  put(R.regieDesk(2.6), 16.55, 15.70, -90, L2, 'Pupitru de regie – 2 operatori', 'Regie AV', ['Mixaj video și audio live', 'Comanda camerelor PTZ și a scenariilor de iluminat']);
  for (const y of [15.0, 16.3]) put(R.officeChair(), 15.75, y, 90, L2);
  put(R.wardrobe(1.4), 14.50, 12.70, 90, L2, 'Garderobă', 'Sas acustic / foaier'); put(R.infoTotem(), 14.55, 11.45, 90, L2, 'Display program eveniment', 'Sas acustic / foaier');
  // WC etaj 2
  put(F.toilet(), 0.90, 0.61, 180, L2, 'WC', 'Grup sanitar'); put(F.toilet(), 2.10, 0.61, 180, L2, 'WC', 'Grup sanitar');
  put(R.urinal(), 3.15, 0.46, 180, L2); put(R.urinal(), 3.60, 0.46, 180, L2); put(F.sink(), 0.85, 2.62, 0, L2); put(F.sink(), 1.55, 2.62, 0, L2);
  for (const x of [0.90, 2.10, 3.30]) put(F.toilet(), x, 4.74, 0, L2, 'WC', 'Grup sanitar');
  put(F.sink(), 0.80, 3.18, 180, L2); put(F.sink(), 2.25, 3.18, 180, L2);
  put(F.toilet(), 2.70, 7.29, 0, L2, 'WC accesibil', 'Grup sanitar'); put(F.sink(), 3.85, 7.39, 0, L2);

  // =============================================================== cursanți
  const sit = (x, y, rot, lvl, v, h = 0) => { const s = seatedStudent(v); put(s, x, y, rot, lvl, 'Cursant', 'Activitate didactică', [], { collide: false, h }); };
  const stand = (x, y, rot, lvl, v) => { const s = standingStudent(v, 0.3); s.userData.person = true; put(s, x, y, rot, lvl, 'Cursant la lucru', 'Activitate didactică'); };
  stand(16.3, 11.0, 90, 0, 5); stand(16.3, 12.3, 90, 0, 6); stand(23.5, 6.2, 90, 0, 3); stand(23.5, 7.6, 90, 0, 4); stand(4.5, 12.6, 180, 0, 2);
  stand(13.4, 1.6, -90, 1, 1); stand(24.9, 1.6, -90, 1, 2); stand(8.6, 11.3, 180, 2, 3);
  return { root, items };
}
