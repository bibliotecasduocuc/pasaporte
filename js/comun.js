'use strict';
let ACT=[],P={};
const SED={AL:'Alameda',AO:'Alonso Ovalle',AR:'Arauco',AV:'Antonio Varas',CC:'Casa Central',CO:'Concepci\u00f3n',MA:'Maip\u00fa',ME:'Melipilla',NA:'Nacimiento',OL:'Duoc ONLINE',PA:'Puente Alto',PM:'Puerto Montt',PN:'Plaza Norte',PO:'Plaza Oeste',PV:'Plaza Vespucio',SB:'San Bernardo',SC:'San Carlos',SJ:'San Joaqu\u00edn',VA:'Valpara\u00edso',VM:'Vi\u00f1a del Mar',VR:'Villarrica'};
const JOR={ALDD:'Diurna',ALVE:'Vespertina',ALAD:'Online'};
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gi=a=>[...new Set(ACT.map(x=>x.g))].indexOf(a.g),cnt=u=>ACT.filter(a=>u.a[a.id]).length,pct=(x,y)=>y?Math.round(100*x/y):0,cmp=(a,b)=>a.localeCompare(b,'es'),sede=u=>SED[u.s]||u.s||'Sin sede';
const EST={D:'Declarada',V:'Validada'};
/* El ancho de las barras se asigna aqui porque el servidor puede bloquear estilos dentro del HTML */
const barras=el=>el.querySelectorAll('[data-w]').forEach(i=>i.style.width=i.dataset.w+'%');
const say=m=>$('msg').textContent=m||'';
const libs={},lib=u=>libs[u]=libs[u]||new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/'+u;s.onload=ok;s.onerror=()=>{delete libs[u];no(Error('No se pudo cargar '+u+'.'))};document.head.append(s)});
function dar(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');
const hoy=()=>new Date().toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'});
async function pdf(o){await lib('jspdf.umd.min.js');await lib('fuentes-pdf.js');const d=new jspdf.jsPDF({format:'a4',unit:'mm',compress:true,...o});
 for(const[n,f,s]of[['lr','Lato','normal'],['lb','Lato','bold'],['mb','Merriweather','bold']]){d.addFileToVFS(n+'.ttf',FUENTES[n]);d.addFont(n+'.ttf',f,s)}return d}
function draw(cv,u){const x=cv.getContext('2d'),W=1080,H=1528,N='#173450',Y='#ffb92e',n=cnt(u);
 const t=(s,X,Yy,f,c,al='left',max)=>{x.font=f;x.fillStyle=c;x.textAlign=al;let z=parseInt(f.match(/(\d+)px/)[1]);while(max&&x.measureText(s).width>max&&z>14){z--;x.font=f.replace(/\d+px/,z+'px')}x.fillText(s,X,Yy)};
 const M='Merriweather,Georgia,serif',L='Lato,Arial,sans-serif';
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#fff';x.fillRect(0,0,W,H);
 x.fillStyle=Y;x.fillRect(0,0,W,330);
 x.save();x.beginPath();x.rect(0,0,W,330);x.clip();x.strokeStyle='#ffcb60';x.lineWidth=46;for(const r of[150,260,370]){x.beginPath();x.arc(930,300,r,0,7);x.stroke()}x.restore();
 t('Duoc UC',60,86,`900 44px ${L}`,N);t('Inicio 2027',1020,84,`700 32px ${L}`,N,'right');
 t('Pasaporte de inicio',60,210,`700 72px ${M}`,N);t(n==ACT.length?'\u00a1Felicidades! Completaste tu recorrido':'Cada experiencia deja su huella',60,272,`400 34px ${L}`,N);
 t('Nombre',60,388,`400 24px ${L}`,'#536678');t(u.n,60,436,`700 44px ${M}`,N,'left',960);
 const d=[['Sede y jornada',sede(u)+(u.j?' \u00b7 '+(JOR[u.j]||u.j):'')]];if(u.c)d.unshift(['Carrera',u.c]);
 d.forEach(([k,v],i)=>{t(k,60+i*490,492,`400 24px ${L}`,'#536678');t(v,60+i*490,528,`700 29px ${L}`,N,'left',455)});
 x.strokeStyle='#d9dfe5';x.lineWidth=2;x.beginPath();x.moveTo(60,562);x.lineTo(1020,562);x.stroke();
 const col=['#173450','#a8480f','#176b43','#8a2355'];
 ACT.forEach((a,i)=>{const s=u.a[a.id],cx=60+120+(i%4)*240,cy=676+Math.floor(i/4)*205,k=(i*7+gi(a))%3;
  x.save();x.translate(cx,cy);if(s)x.rotate([-.09,.07,-.04,.1,.03][i%5]);
  const c=s?col[gi(a)%4]:'#a9b5c0';x.strokeStyle=c;x.lineWidth=s?6:2.5;x.setLineDash(s?[]:[9,9]);
  const sh=g=>{x.beginPath();if(k==0)x.arc(0,0,90-g,0,7);else if(k==1)x.roundRect(-104+g,-72+g,208-2*g,144-2*g,14);else{for(let q=0;q<6;q++){const an=q*Math.PI/3;x[q?'lineTo':'moveTo'](Math.cos(an)*(106-g*1.15),Math.sin(an)*(100-g*1.15))}x.closePath()}};
  sh(0);x.stroke();if(s){x.lineWidth=2;sh(11);x.stroke()}
  x.setLineDash([]);const tc=s?c:'#647685',mw=k==0?140:k==1?172:150;
  a.s.forEach((l,q)=>t(l,0,-8+q*30,`${s?'900':'400'} 27px ${L}`,tc,'center',mw));
  if(s){x.strokeStyle=c;x.lineWidth=5;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-13,42);x.lineTo(-3,51);x.lineTo(15,33);x.stroke()}
  x.restore()});
 x.fillStyle=N;x.fillRect(0,1420,W,108);t(n==ACT.length?'Pasaporte completo':'Recorrido en progreso',60,1484,`700 34px ${L}`,'#fff');t(`${n} de ${ACT.length}`,1020,1486,`900 40px ${L}`,Y,'right');
 cv.setAttribute('aria-label',`Pasaporte de ${u.n}: ${n} de ${ACT.length} timbres. ${sede(u)}.`)}

const fuentes=()=>Promise.all(['700 20px Merriweather','400 20px Lato','900 20px Lato','700 20px Lato'].map(f=>document.fonts.load(f,'a\u00e1'))).catch(()=>{});
