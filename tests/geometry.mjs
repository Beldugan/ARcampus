// R11 · verificări geometrice: plan, mobilier în încăperi, accesibilitate pe niveluri, scări continue, intrare din stradă.
import assert from 'node:assert/strict';
const context=new Proxy({measureText:t=>({width:String(t).length*10}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>context}),createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(v){}})};
const THREE=await import('three');
const P=await import('../js/plan-r11.js');
const {buildBuilding}=await import('../js/building.js');
const {buildEquipment}=await import('../js/furnish-r11.js');
const scene=new THREE.Scene();
const building=buildBuilding(scene),equipment=buildEquipment(scene);scene.updateMatrixWorld(true);
const faults=[];
assert.equal(new Set(P.ROOMS.map(r=>r.id)).size,P.ROOMS.length,'duplicate room identifier');
for(const r of P.ROOMS)assert(r.r[0]<r.r[2]&&r.r[1]<r.r[3],r.id);
scene.traverse(o=>{if(o.isMesh){assert([...o.matrixWorld.elements].every(Number.isFinite),'nonfinite transform');assert(o.geometry.attributes.position.count>0);}});
// suprafețe utile: suma pe nivel ≈ planșele (parter 426,35 · etaj 1 ≈ 457 · etaj 2 ≈ 446 m²)
const sum=l=>P.ROOMS.filter(r=>r.lvl===l).reduce((a,r)=>a+r.area,0);
for(const l of [0,1,2])assert(sum(l)>400&&sum(l)<470,`suprafață utilă nivel ${l}: ${sum(l)}`);
// sala multimedia: 49 fotolii + loc PMR, 75–95 m², prezidiu 4 locuri
assert.equal(equipment.items.filter(i=>/^Fotoliu/.test(i.info?.name||'')).length,49,'sala E2.10 trebuie să aibă 49 de fotolii + 1 loc PMR');
assert(P.ROOM_AREA['E2.10']>=75&&P.ROOM_AREA['E2.10']<=95,'E2.10 75–95 m²');
// seminar 50 de scaune, CAD 21 de posturi
assert.equal(equipment.items.filter(i=>i.lvl===1&&P.roomAt(i.obj.userData.plan.x,i.obj.userData.plan.y,1)?.id==='E.09'&&!i.info).length>=50,true,'E.09: 50 scaune');
assert.equal(equipment.items.filter(i=>i.info?.name==='Post CAD').length,21,'E.10: 21 posturi CAD');

const boxes=[[],[],[]];
for(const it of equipment.items){
 const b=new THREE.Box3().setFromObject(it.obj),pl=it.obj.userData.plan,room=P.roomAt(pl.x,pl.y,it.lvl);
 const r={x0:b.min.x,x1:b.max.x,y0:-b.max.z,y1:-b.min.z,name:it.info?.name||'obiect'};
 if(!room)faults.push(`${r.name} în afara încăperilor`);
 else if(r.x0<room.r[0]-0.12||r.x1>room.r[2]+0.12||r.y0<room.r[1]-0.12||r.y1>room.r[3]+0.12)faults.push(`${r.name} depășește ${room.id}`);
 if(!it.collide||b.max.y-P.LEVEL_H[it.lvl]<.25||b.min.y-P.LEVEL_H[it.lvl]>1.5)continue;
 boxes[it.lvl].push(r);
 if(b.min.y-P.LEVEL_H[it.lvl]<2.2)for(const w of building.colliders[it.lvl])if(r.x0+.04<w.x1&&r.x1-.04>w.x0&&r.y0+.04<w.y1&&r.y1-.04>w.y0){faults.push(`${r.name} intersectează un perete (nivel ${it.lvl})`);break;}
}
const blocked=(x,y,l,rad=.28)=>[...building.colliders[l],...boxes[l]].some(b=>x+rad>b.x0&&x-rad<b.x1&&y+rad>b.y0&&y-rad<b.y1);

// intrare din stradă (trotuar vest) până în holul P.01 prin ușa dublă din fațada vest
{let h=0;for(let x=-6;x<=3;x+=.02){const y=2.6;if(blocked(x,y,0)){faults.push('intrare blocată la x='+x.toFixed(2));break;}const c=P.surfacesAt(x,y).filter(z=>z<=h+.45&&z>=h-.6);if(!c.length){faults.push('fără suprafață la intrare x='+x.toFixed(2));break;}h=Math.max(...c);}}

// accesibilitate: umplere pe fiecare nivel pornind din coridor, cu trepte ≤ 0,45 m (sală în trepte, scenă, regie)
for(const l of [0,1,2]){
 // grilă cu bordură exterioară de 2 m (P.12, P.13 și P.15 au acces direct din exterior, ca în A03)
 const st=.06,M=2,nx=Math.ceil((P.BW+2*M)/st),ny=Math.ceil((P.BD+2*M)/st),H=new Float32Array(nx*ny).fill(NaN),q=[];
 const surf=(x,y,h)=>{let best=null;for(const z of P.surfacesAt(x,y))if(z>=P.LEVEL_H[l]-.05&&z<=P.LEVEL_H[l]+.7&&z<=h+.45&&z>=h-.6&&(best===null||z>best))best=z;return best;};
 const push=(i,j,h)=>{if(i<0||j<0||i>=nx||j>=ny)return;const k=i*ny+j;if(!Number.isNaN(H[k]))return;const x=i*st-M,y=j*st-M;if(blocked(x,y,l))return;if(l>0&&(x<0||y<0||x>P.BW||y>P.BD))return;const z=surf(x,y,h);if(z===null)return;H[k]=z;q.push([i,j]);};
 for(const sd of l===0?[[2.5,2.6],[-1.5,2.6]]:[[14,8.8]])push(Math.round((sd[0]+M)/st),Math.round((sd[1]+M)/st),P.LEVEL_H[l]);
 for(let k=0;k<q.length;k++){const[i,j]=q[k],h=H[i*ny+j];push(i+1,j,h);push(i-1,j,h);push(i,j+1,h);push(i,j-1,h);}
 // Reproduse ca în A03 și semnalate separat: P.08 – ușa boxei se deschide în prima cabină a WC-ului bărbați;
 // P.12 – compresorul (0,47 m de fațadă) stă în fața ușii exterioare, rămâne o trecere de numai ~0,2 m.
 for(const room of P.ROOMS.filter(r=>r.lvl===l&&!r.lift&&!['P.08','P.12'].includes(r.id))){
  const[a,b,c,d]=room.r;if(!q.some(([i,j])=>i*st-M>a+.15&&i*st-M<c-.15&&j*st-M>b+.15&&j*st-M<d-.15))faults.push('încăpere inaccesibilă '+room.id);
 }
}
// scările exterioare: urcare continuă ±0,00 → +8,40 pe linia de mers (rampa 1 exterior, 2 interior, 3 exterior, 4 interior)
for(const S of P.STAIRS){
 const off=d=>S.sign<0?S.face-d:S.face+d,out=1.95,inn=.65;let h=0;
 const walk=(pts)=>{for(let k=1;k<pts.length;k++){const[a,b]=[pts[k-1],pts[k]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.03);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;const c=P.surfacesAt(x,y).filter(z=>z<=h+.25&&z>=h-.25);if(!c.length){faults.push(`${S.id}: discontinuitate la (${x.toFixed(2)},${y.toFixed(2)}) h=${h.toFixed(2)}`);return false;}h=Math.max(...c);}}return true;};
 const ok=walk([[off(out),9.5],[off(out),14.9],[off(inn),14.9],[off(inn),9.5],[off(out),9.5],[off(out),14.9],[off(inn),14.9],[off(inn),9.0]]);
 if(ok)assert(Math.abs(h-P.H2)<.05,`${S.id} ajunge la +8,40 (h=${h})`);
}
// sala E2.10: trasee continue (fără teleportare) pentru participanți și pentru accesul pe scenă
const route=(name,pts,h0,hEnd)=>{let h=h0;for(let k=1;k<pts.length;k++){const[a,b]=[pts[k-1],pts[k]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.03);
 for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(blocked(x,y,2,.25)){faults.push(`${name}: blocat la (${x.toFixed(2)},${y.toFixed(2)})`);return;}
  const c=P.surfacesAt(x,y).filter(z=>z<=h+.45&&z>=h-.6);if(!c.length){faults.push(`${name}: fără suprafață la (${x.toFixed(2)},${y.toFixed(2)})`);return;}h=Math.max(...c);}}
 if(Math.abs(h-hEnd)>.02)faults.push(`${name}: ajunge la ${h.toFixed(2)} în loc de ${hEnd}`);};
route('participanți · ușa principală (accesibilă, fără trepte)',[[23.75,9.0],[23.75,11.2],[24.1,11.6]],P.H2,P.H2);
route('garderobă → scenă (culoar lateral ±0 și treptele scenei)',[[15.0,9.0],[15.0,10.5],[24.5,10.5],[25.85,10.5],[25.85,12.2]],P.H2,P.H2+.45);
route('garderobă → regie AV (fără trepte)',[[15.0,9.0],[15.0,10.4],[15.4,10.8],[15.4,12.8],[16.25,12.8],[16.25,13.9],[15.7,14.2],[15.7,14.4]],P.H2,P.H2);
// sasul nu mai are trepte: pardoseala e la ±0 peste tot
for(let x=14.5;x<17.0;x+=.1)for(let y=10.1;y<13.45;y+=.1)assert.equal(Math.max(...P.surfacesAt(x,y)),P.H2,'sas fără trepte');
if(faults.length){console.error(faults.join('\n'));process.exit(1);}
console.log(`Geometrie R11: ${P.ROOMS.length} încăperi, ${equipment.items.length} obiecte de mobilier/dotare, ${building.doors.length} uși – toate verificările au trecut.`);
