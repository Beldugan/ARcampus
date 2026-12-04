# AR Campus · Corp Service & ITP Student · simulare 3D R11 (P+2E, planșe rev. C)

Tur 3D al corpului P+2E de 28,40 × 17,60 m (axe 1–6 / A–D) propus pentru FIMIM – Universitatea „Ovidius” din Constanța. Revizia R11 reproduce planșele **A03 (parter), A04 (etaj 1), A04.1 (etaj 2), A04.2 (sala multimedia E2.10 la 1:50)**, planul de situație și nota conceptuală rev. C. Studiu conceptual; nu reprezintă proiect autorizat sau verificare de conformitate.

## Ce respectă simulatorul

- **Compartimentarea și golurile** fiecărui nivel (pereți exteriori, compartimentări, pereți EI60, pereți acustici, cabine WC, uși batante / duble / glisante, porți secționale, ferestre), cu cotele din planșe; date în `js/plan-r11.js`.
- **Mobilierul și dotările la pozițiile din planuri** (dreptunghiurile din planșe, orientarea utilizatorului), în `js/furnish-r11.js`; modelele în `js/equipment-r11.js` și `js/equipment.js`.
- **Scările exterioare S1 (vest) și S2 (est)** cu rampe în foarfecă ±0,00 → +2,40 → +4,80 → +6,60 → +8,40, liftul PMR cu 3 stații (tasta E), sala E2.10 cu gradene +0,15…+0,60, scenă +0,45 și regie pe pardoseală tehnică +0,60. Sala are trei accese: ușa principală dublă din coridor la cota ±0 a rândurilor 1–2, lângă locul PMR (fără trepte); ușa dublă din sas / garderobă de pe podestul +0,60 spre culoarul din spatele rândului 6; ușa din sas la ±0 spre culoarul lateral sud, cu balustradă spre gradene, până la treptele scenei (accesul vorbitorilor pe scenă).
- **Amplasamentul**: strada de acces la vest, alei pavate sud / est, platforma de manevră din fața porților P.14 / P.15, parcarea lotului 18 (16 locuri, 1 PMR) și ecranul verde.

## Încăperi și dotări

| Nivel | Încăpere | Dotare principală (discipline) |
|---|---|---|
| Parter | P.03 Lab. motoare PCMAI + CCMAI · 104,9 m² | 3 standuri motor (K7J 1.4 MPI, 1.6 8V, 1.5 dCi), autoturism secționat, motor Dacia 1300 secționat, masă de demontare, masă cu placă de granit, 20 taburete |
| Parter | P.14 Hală service · 103,1 m² | elevator 2 coloane (post 1), elevator foarfecă cu geometrie 3D (post 2), demontat / echilibrat roți, banc de lucru, recuperare ulei, dulap EI60 |
| Parter | P.15 Linie ITP cl. II · 90,2 m² | canal 80 × 780, stand de frânare cu role, regloscop, analizor gaze + opacimetru, plăci pentru jocuri |
| Etaj 1 | E.06 Mecatronică, SAA, Diagnosticare · 81,8 m² | ST1 injecție / aprindere, ST2 ABS / ESP, ST3 CAN / LIN, ST4 senzori, Launch X431 + ECU, AVL / osciloscop |
| Etaj 1 | E.07 HEV · 80,2 m² | trainer HSD, baterie HV, grup BEV, încărcare AC / DC, tester izolație, BMS + CAN, EIP HV, covor dielectric |
| Etaj 1 | E.09 Seminar · 70,3 m² | 50 scaune cu pupitru + loc PMR |
| Etaj 1 | E.10 CAD + imprimare 3D · 50,3 m² | 21 posturi PC, 2 imprimante 3D în incintă |
| Etaj 1 | E.11 CCA – Caroserii și Dinamică · 80,2 m² | cutie de viteze, ambreiaj + cardan, punte / diferențial, direcție + suspensie, banc caroserie, achiziție date dinamică |
| Etaj 2 | E2.06 Transporturi Inteligente și Monitorizare Aeriană · 81,8 m² | 10 mese duble cu stații GPU, 2 simulatoare de zbor / HIL, perete video 2 × 2 |
| Etaj 2 | E2.07 Aerodinamică, Propulsie și Integrare UAV · 80,2 m² | tunel aerodinamic, bancuri de tracțiune, 4 posturi de integrare, banc electronică / FPGA, dulap LiPo |
| Etaj 2 | E2.09 Sisteme Autonome și Mobilitate Multimodală · 100,6 m² | arenă cu plasă 9,4 × 6,7 × 3,7 m, motion capture 8 camere, drone, mese GCS |
| Etaj 2 | E2.10 Sală multimedia · 79,4 m² | 49 fotolii catifea aubergine + loc PMR, prezidiu 4 locuri, pupitru, perete LED, 2 display-uri 98″, camere PTZ, platformă PMR spre scenă |
| Etaj 2 | E2.11 Regie AV · E2.12 Sas | 3 rack-uri AV, pupitru de regie, garderobă |

Fișa fiecărui echipament (privindu-l) indică disciplina din planul de învățământ FIMIM sau UPT (Drone Engineering and Aeronautical Informatics) și lucrările de laborator.

**Două situații din planșe sunt reproduse ca atare:** ușa boxei de curățenie P.08 se deschide în prima cabină a WC-ului bărbați P.09, iar compresorul din P.12 stă la 0,47 m în spatele ușii exterioare (trecere de ~0,2 m). Merită corectate în planșe.

## Utilizare

Butoanele **Tur 3D / Plan parter / Plan etaj 1 / Plan etaj 2** comută între tur și vederile secționate la 1,15 m deasupra nivelului.

| Comandă | Acțiune |
|---|---|
| W/S, săgeți sus/jos | Mers înainte/înapoi |
| A/D | Pas lateral |
| Săgeți stânga/dreapta | Rotire |
| Clic + trage | Privire |
| Shift | Mers rapid |
| E | Lift PMR (parter → etaj 1 → etaj 2), din fața ușii liftului |
| M / H | Hartă / panou de comenzi |
| 1–9 sau lista din dreapta | Puncte de navigare |
| C / N | Imagine concept / următoarea imagine |
| Q | Calitate randare |

Ușile se deschid automat la apropiere. Pe scări și în sala în trepte se urcă prin deplasare, fără teleportare.

## Verificare

```sh
node --experimental-loader ./tests/module-loader.mjs tests/geometry.mjs
node --experimental-loader ./tests/module-loader.mjs tests/mechanical.mjs
node --experimental-loader ./tests/runtime-loader.mjs tests/runtime.mjs
```

`geometry.mjs` verifică: suprafețele utile pe niveluri, numărul de locuri (49 + 1 PMR în E2.10, 50 în E.09, 21 posturi CAD), că fiecare obiect stă în încăperea lui și nu intersectează pereți, accesibilitatea fiecărei încăperi (propagare pe grilă cu raza utilizatorului și trepte ≤ 0,45 m) și continuitatea urcării pe S1 / S2 până la +8,40. Testele **nu verifică randarea WebGL**; aspectul trebuie văzut în browser.

## Rulare și publicare

Aplicație statică, fără build și fără dependențe CDN. Three.js și încărcătoarele sunt incluse în `lib/`. Local se poate servi rădăcina cu un server HTTP; deschiderea directă prin `file://` nu este suficientă pentru module ES.

GitHub Pages folosește rădăcina ramurii configurate în Settings → Pages. Propunerea R11 este pe ramura `r11-p2e-revc`; integrarea în ramura publicată actualizează site-ul existent.

## Limitele studiului

Lățimile sunt nominale, iar golurile din model includ rezerva tocurilor pentru WC și lift. Finisajele, pragurile, barele de sprijin, protecția scărilor, evacuarea, numărul obiectelor sanitare și sarcinile planșeelor trebuie detaliate și verificate de proiectanți. Documentele și imaginile vechi din `docs/` sau `img/concept/` rămân referințe vizuale și pot arăta compartimentarea anterioară.

## Aspect după imaginile concept

Referințele existente `img/concept/ext-fata.jpg`, `ext-spate.jpg`, `itp-1.jpg`, `srv-1.jpg`, `p03.jpg`, `e01.jpg` și `sala.jpg` ghidează finisajele: parter antracit / etaj alb cald, rosturi de placare, vitraje late cu rame închise, beton satinat în ateliere și dale neutre în laboratoare, soclu interior gri, grinzi și tubulatură aparente, LED-uri liniare, marcaje galbene și protecții la porți. Bancurile cu subansamble P03 și panoul de scule din service folosesc modelele detaliate existente. Porțile secționale sunt la P.14 și P.15 (fațada nord).

Acestea sunt adaptări 3D ale limbajului vizual, fără promisiunea unei reproduceri fotografice identice. Amprenta, compartimentarea, accesele și circulațiile urmează planșele rev. C. Validarea randării rămâne limitată de lipsa WebGL în browserul de verificare.

## Atribuire și active

Autoturismele folosesc un model 3D real: „2020 Mazda 3 Hatchback” de OUTPISTON (Sketchfab), licență [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), în varianta fără sigle pregătită de proiectul freaxnx01/game-rhyflitzer (detalii în `models/hatchback.LICENSE.md`). Licența permite doar utilizare necomercială, cu atribuire. Cerul și reflexiile exterioare folosesc panorama HDR „Quarry 01” de la Poly Haven (CC0), iar gazonul folosește textura din exemplele three.js. Celelalte echipamente sunt modelate simplificat (volumetrie la scară reală, materiale PBR, lumină naturală și artificială). Nu sunt modele foto-realiste ale mărcilor concrete.

### Flotă variată și cursanți

Turul include modelul Mazda existent și cinci geometrii proprii simplificate în `js/vehicles.js`, inspirate de Volkswagen Golf, Renault Clio, Dacia Logan, Dacia Duster și Tesla Model 3. Nu sunt modele CAD oficiale ale producătorilor și nu reproduc toate detaliile unei anumite generații. Siluetele, ampatamentele, vitrajele, jantele și luminile diferă; service-ul include SUV pe elevator și hatchback cu capota deschisă. Modelul Mazda păstrează atribuirea și licența inițiale. Cursanții sunt distribuiți în laboratoare, seminare și pe laturile posturilor service/ITP.
