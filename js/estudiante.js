'use strict';
const lee=()=>{try{return sessionStorage.getItem('pasaporte-rut')}catch(e){return null}},guarda=v=>{try{v?sessionStorage.setItem('pasaporte-rut',v):sessionStorage.removeItem('pasaporte-rut')}catch(e){}};
const limpiaRut=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^0+/,'');
/* Revisa el digito verificador antes de consultar. Los identificadores de prueba (DEMO-001) pasan sin revision. */
function rutOk(s){const r=limpiaRut(s);if(/^[A-Z]{3,}/.test(r))return true;if(!/^\d{6,8}[\dK]$/.test(r))return false;let m=2,t=0;for(const c of r.slice(0,-1).split('').reverse()){t+=c*m;m=m==7?2:m+1}const d=11-t%11;return r.slice(-1)==(d==11?'0':d==10?'K':String(d))}
let fecha='';const vacio={acceso:'codigo',piloto:false,declarar:false,actividades:[],yo:null};
async function api(a,p){if(a=='salir'){guarda(null);return{}}
 const k=(/^#g=(\w+)$/.exec(location.hash)||[])[1];if(!k)throw Error('Ingresa desde la p\u00e1gina de Bibliotecas Duoc UC.');
 if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(window.PASAPORTE_URL||''))throw Error('Falta configurar la direcci\u00f3n de Google en config.js.');
 const rut=a=='entrar'?p.rut:lee();if(!rut)return vacio;if(!rutOk(rut))throw Error('Revisa tu RUT: el d\u00edgito verificador no coincide.');
 let d;try{const r=await fetch(window.PASAPORTE_URL,{method:'POST',body:JSON.stringify({k,rut:limpiaRut(rut)}),credentials:'omit',referrerPolicy:'no-referrer'});d=await r.json()}catch(e){throw Error('No se pudo consultar el pasaporte. Revisa tu conexi\u00f3n e intenta de nuevo.')}
 if(d.error){if(a!='entrar'){guarda(null);return vacio}throw Error(d.error)}guarda(limpiaRut(rut));fecha=d.fecha;return Object.assign({},vacio,d)}
{
let U;const enMarco=window.self!==window.top;if(enMarco)document.documentElement.classList.add('marco');
/* avisa a Springshare el alto de la pagina para que no aparezca doble barra */
if(enMarco)new ResizeObserver(()=>parent.postMessage({pasaporteAlto:Math.ceil(document.body.getBoundingClientRect().height)},'*')).observe(document.body);
function pinta(d){P=d;ACT=d.actividades;U=d.yo;$('piloto').hidden=!d.piloto;$('login').hidden=!!U||d.acceso!='codigo';$('vista').hidden=!U;$('salir').hidden=d.acceso!='codigo';
 if(!U){if(d.acceso!='codigo')say('Ingresa con tu cuenta institucional para ver tu pasaporte.');return}say('');
 const n=cnt(U),T=ACT.length,f=T-n,nom=U.n.split(' ')[0];$('e-t').textContent=!f?`\u00a1Lo lograste, ${nom}!`:n?`${nom}, vas por buen camino`:`${nom}, tu recorrido comienza aqu\u00ed`;
 $('e-n').textContent=`${n} de ${T} actividades completadas`;$('e-p').textContent=pct(n,T)+'%';$('e-b').style.width=pct(n,T)+'%';
 $('e-f').textContent='Avances actualizados el '+fecha+'.';$('acts').className=d.declarar?'':'fijo';$('acts').innerHTML=[...new Set(ACT.map(a=>a.g))].map(g=>`<h3 class="g">${esc(g)}</h3><div class="acts">${ACT.filter(a=>a.g==g).map(a=>{const s=U.a[a.id],t=d.declarar?'label':'div';return`<${t} class="act">${d.declarar?`<input type="checkbox" id="c-${a.id}"${s?' checked':''}${s=='V'?' disabled':''}>`:`<span class="tick${s?' on':''}" aria-hidden="true">${s?'\u2713':''}</span>`}<span>${esc(a.n)}</span><span class="st ${s||''}">${d.declarar?EST[s]||'Pendiente':s?'Completada':'Pendiente'}</span></${t}>`}).join('')}</div>`).join('');
 $('png').disabled=$('ppdf').disabled=f>0;$('e-m').textContent=f?`Te ${f==1?'falta 1 actividad':`faltan ${f} actividades`} para poder descargarlo.`:'Un recuerdo de tus primeros pasos en Duoc UC.';draw($('pas'),U)}
$('login').onsubmit=async e=>{e.preventDefault();say('Buscando tu pasaporte\u2026');const bt=$('login').querySelector('button');bt.disabled=true;try{const d=await api('entrar',{rut:$('rut').value});$('login').reset();pinta(d)}catch(x){say(x.message)}finally{bt.disabled=false}};
$('salir').onclick=async()=>{try{await api('salir');pinta(await api('yo'))}catch(x){say(x.message)}};
$('acts').addEventListener('change',async e=>{const id=e.target.id;e.target.disabled=true;try{pinta(await api('marcar',{act:id.slice(2),si:e.target.checked}));$(id).focus()}catch(x){e.target.checked=!e.target.checked;e.target.disabled=false;say(x.message)}});
const own=f=>async()=>{try{await f()}catch(e){$('e-m').textContent='No se descarg\u00f3 el pasaporte. '+e.message}};
$('png').onclick=own(async()=>dar(await new Promise(r=>$('pas').toBlob(r,'image/png')),`Pasaporte_${slug(U.n)}.png`));
$('ppdf').onclick=own(async()=>{const d=await pdf({orientation:'portrait'});d.addImage($('pas').toDataURL('image/jpeg',.95),'JPEG',0,0,210,297);dar(d.output('blob'),`Pasaporte_${slug(U.n)}.pdf`)});
Promise.all([api('yo'),fuentes()]).then(r=>pinta(r[0])).catch(x=>{$('login').hidden=/Falta|Ingresa desde/.test(x.message);say(x.message)});
}
