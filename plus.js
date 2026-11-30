/* GYM TRACK V3 – local extensions, compatible with gt2 */
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function normalize(){S.p={step:2.5,bar:20,plates:'20,15,10,5,2.5,1.25',plateCount:2,targetLow:8,targetHigh:12,...S.p};for(const k of ['r','h','b','f','custom','measures','favorites','meals'])if(!Array.isArray(S[k]))S[k]=[];S.w=S.w||{};S.custom.forEach(e=>{if(!EX.some(x=>x.n===e.n))EX.push(e)});S.h.forEach(h=>{h.prs=h.prs||[];h.ex=h.ex||[]});}normalize();
PRG['Fuerza 5×5']=[['5×5 A','Sentadilla,Press banca,Remo barra'],['5×5 B','Sentadilla,Press militar,Peso muerto']];
const extra={Pecho:'Press declinado|Press máquina|Cruce poleas',Espalda:'Remo T|Remo máquina|Pullover polea|Jalón neutro',Hombro:'Elevación frontal|Press máquina hombro',Bíceps:'Curl inclinado|Curl concentración',Tríceps:'Extensión sobre cabeza|Patada tríceps',Pierna:'Sentadilla búlgara|Hack squat|Abductores|Aductores|Gemelos sentado|Step up',Core:'Plancha lateral|Pallof press|Crunch',Cardio:'Escaladora|Comba'};for(const g in extra)extra[g].split('|').forEach(n=>EX.push({n,g}));
// newest session first, including same-day sessions
last=function(n){for(const h of [...S.h].reverse().sort((a,b)=>b.d.localeCompare(a.d))){const sets=h.ex.find(x=>x.n===n)?.s.filter(s=>!['warm','drop'].includes(s.type)&&s.r>0)||[];if(sets.length){const t=sets.reduce((a,b)=>b.w>a.w?b:a),up=sets.filter(s=>s.w===t.w).every(s=>s.r>=S.p.targetHigh);return {w:t.w,r:t.r,sug:up?t.w+S.p.step:t.w,reps:up?S.p.targetLow:Math.min(S.p.targetHigh,t.r+1)}}}return null};
const originalStart=startE;startE=function(name,ex){if(S.a&&!confirm('¿Sustituir el entrenamiento activo?'))return;originalStart(name,ex);S.a.ex.forEach(x=>{const l=last(x.n);x.s.forEach(s=>s.r=l?l.reps:S.p.targetLow);if(name.startsWith('5×5'))x.s=Array.from({length:5},()=>({w:l?.w||0,r:5,d:0}));});sv();render()};
function note(i,v){if(i<0)S.a.note=v;else S.a.ex[i].note=v;sv()}
function meta(i,j,k,v){S.a.ex[i].s[j][k]=v;sv()}
function removeSet(i,j){S.a.ex[i].s.splice(j,1);sv();render()}
function substitute(i){pick(n=>{const x=S.a.ex[i];if(x.s.some(s=>s.d)&&!confirm('¿Cambiar ejercicio y descartar sus series?'))return;S.a.ex[i]=mk(n);sv();render()})}
function createCustom(){sheet(`<h2>Nuevo ejercicio</h2><input id="cn" placeholder="Nombre"><select id="cg">${Object.keys(G).concat('Otro').map(g=>`<option>${g}</option>`).join('')}</select><button class="p" onclick="saveCustom()">Crear</button>`)}
function saveCustom(){const n=E('cn').value.trim();if(!n||EX.some(x=>x.n.toLowerCase()===n.toLowerCase()))return alert('Nombre vacío o duplicado');const e={n,g:E('cg').value};S.custom.push(e);EX.push(e);sv();if(window.pcb){const cb=window.pcb;window.pcb=null;shut();cb(n)}else{shut();render()}}
pick=function(cb){window.pcb=cb;sheet(`<h2>Biblioteca</h2><input id="q" placeholder="Buscar ejercicio" oninput="pl(this.value)"><select id="filter" onchange="pl(E('q').value)"><option value="">Todos los músculos</option>${Object.keys(G).map(g=>`<option>${g}</option>`).join('')}</select><button class="chip" onclick="createCustom()">+ Personalizado</button><div id="pl"></div>`);pl('')};
pl=function(q){const g=E('filter').value;E('pl').innerHTML=EX.map((e,i)=>({e,i})).filter(({e})=>(!g||e.g===g)&&e.n.toLowerCase().includes(q.toLowerCase())).map(({e,i})=>`<div class="r sp item"><button class="plain" onclick="choose(${i})">${esc(e.n)} <small>${esc(e.g)}</small></button><button onclick="info(${i})">i</button></div>`).join('')||'<p class="m">No hay resultados.</p>'};
function choose(i){const cb=window.pcb;window.pcb=null;shut();if(cb)cb(EX[i].n)}
function info(i){const e=EX[i];sheet(`<h2>${esc(e.n)}</h2><p class="m">Grupo principal: ${esc(e.g)}</p><p>Utiliza un rango de movimiento cómodo, controla la fase de descenso y evita compensaciones. Ajusta la carga a tu técnica.</p><button class="p" onclick="choose(${i})">Seleccionar</button><button class="chip" onclick="pick(window.pcb)">Volver</button>`)}
const oldChk=chk;chk=function(i,j){const s=S.a.ex[i].s[j];if(!s.d&&(s.r<=0||s.w<0))return alert('Revisa el peso y las repeticiones');oldChk(i,j);if(s.d){S.a.restUntil=rest;navigator.vibrate?.(35)}else{rest=0;S.a.restUntil=0}sv();};rest=S.a?.restUntil||0;
function skipRest(){rest=0;if(S.a){S.a.restUntil=0;sv()}timerUI()}
function timerUI(){const el=E('floatingRest');if(!el)return;const left=rest-Date.now();el.hidden=!(S.a&&left>0);if(!el.hidden)E('floatingTime').textContent=fmt(left+999)}
setInterval(timerUI,250);
const baseWo=Wo;Wo=function(){const a=S.a;return `<div class="r sp"><div><div class="m">${esc(a.name)}</div><div class="n" id="el">${fmt(Date.now()-a.t0)}</div></div><button class="d" onclick="cancel()">Descartar</button></div><div id="rs" hidden style="display:none!important"><span id="rt"></span></div><textarea placeholder="Notas del entreno" onchange="note(-1,this.value)">${esc(a.note)}</textarea>${a.ex.map((x,i)=>{const l=last(x.n);return `<section class="c"><div class="r sp"><h2>${esc(x.n)}</h2><button class="chip" onclick="substitute(${i})">Cambiar</button></div><div class="m">${l?`Último: ${l.w} kg × ${l.r} · Sugerido: ${l.sug} kg × ${l.reps}`:'Sin historial'}</div><textarea placeholder="Notas del ejercicio" onchange="note(${i},this.value)">${esc(x.note)}</textarea><div class="set m"><span>Set</span><span>kg</span><span>Reps</span><span>Hecho</span></div>${x.s.map((s,j)=>`<div class="set ${s.d?'ok':''}"><span class="m">${j+1}</span><input aria-label="Peso" type="number" min="0" step="any" inputmode="decimal" value="${s.w??0}" onchange="upd(${i},${j},'w',this.value)"><input aria-label="Repeticiones" type="number" min="0" inputmode="numeric" value="${s.r??0}" onchange="upd(${i},${j},'r',this.value)"><button class="k" onclick="chk(${i},${j})">✓</button></div><div class="r setmeta"><select aria-label="Tipo" onchange="meta(${i},${j},'type',this.value)">${[['normal','Normal'],['warm','Calentamiento'],['drop','Dropset'],['super','Superserie']].map(([v,l])=>`<option value="${v}" ${(s.type||'normal')===v?'selected':''}>${l}</option>`).join('')}</select><select aria-label="RIR" onchange="meta(${i},${j},'rir',this.value)"><option value="">RIR —</option>${[0,1,2,3,4,5].map(v=>`<option ${String(s.rir)===String(v)?'selected':''}>${v}</option>`).join('')}</select><button class="d" onclick="removeSet(${i},${j})">×</button></div>`).join('')}<div class="r"><button class="chip" onclick="addS(${i})">+ Serie</button><button class="chip" onclick="plates(${x.s[0]?.w||0})">Discos</button><button class="chip d" onclick="rmE(${i})">Quitar</button></div></section>`}).join('')}<div class="r"><button class="chip" onclick="pick(addE)">+ Ejercicio</button><button class="chip" onclick="saveR()">Guardar rutina</button></div><button class="p" onclick="fin()">Terminar entreno</button>`};
const oldFin=fin;fin=function(){const a=S.a,n=S.h.length;oldFin();if(S.h.length>n){const h=S.h.at(-1);h.note=a.note||'';h.ex.forEach(x=>x.note=a.ex.find(y=>y.n===x.n)?.note||'');sv()}};
function plates(w=60){sheet(`<h2>Calculadora de discos</h2><div class="m">Peso total (kg), barra de ${S.p.bar} kg</div><input id="pw" type="number" value="${w}" step="any" oninput="plateCalc()"><div id="plateResult"></div>`);plateCalc()}
function plateCalc(){let target=+E('pw').value,need=(target-S.p.bar)/2;if(need<0){E('plateResult').textContent='El peso es inferior al de la barra.';return}const den=[...new Set(S.p.plates.split(',').map(Number).filter(x=>x>0))].sort((a,b)=>b-a);let out=[];for(const d of den){let n=Math.min(S.p.plateCount,Math.floor((need+1e-8)/d));if(n){out.push(`${n} × ${d} kg`);need-=n*d}}E('plateResult').innerHTML=`<div class="c"><b>Por cada lado</b><p>${out.join(' + ')||'Sin discos'}</p><p class="m">Peso alcanzado: ${(target-2*need).toFixed(2)} kg ${need>0.001?' · No se alcanza exactamente con esta combinación':''}</p></div>`}
function routineEditor(i=-1){window.draftRoutine={n:i<0?'':S.r[i].n,e:i<0?[]:[...S.r[i].e]};window.ri=i;routineSheet()}
function routineSheet(){sheet(`<h2>${ri<0?'Nueva':'Editar'} rutina</h2><input placeholder="Nombre" value="${esc(draftRoutine.n)}" oninput="draftRoutine.n=this.value">${draftRoutine.e.map((n,j)=>`<div class="r sp item"><span>${esc(n)}</span><button onclick="draftRoutine.e.splice(${j},1);routineSheet()">×</button></div>`).join('')}<button class="chip" onclick="pick(n=>{draftRoutine.e.push(n);routineSheet()})">+ Ejercicio</button><button class="p" onclick="saveRoutine()">Guardar rutina</button>`)}
function saveRoutine(){if(!draftRoutine.n.trim()||!draftRoutine.e.length)return alert('Añade nombre y ejercicios');if(ri<0)S.r.push(draftRoutine);else S.r[ri]=draftRoutine;sv();shut();render()}
const oldTr=Tr;Tr=function(){return oldTr().replace('<h2>Mis rutinas</h2>','<div class="r sp"><h2>Mis rutinas</h2><button onclick="routineEditor()">+ Nueva</button></div>').replace(/<button class="d" onclick="delR\((\d+)\)">/g,'<button onclick="routineEditor($1)">Editar</button><button class="d" onclick="delR($1)">')+'<h2>Herramientas</h2><button class="chip" onclick="pick(null)">Biblioteca</button><button class="chip" onclick="plates()">Calculadora de discos</button>'};
let range=30,metric='1rm';
function historyDetail(i){const h=S.h[i];sheet(`<h2>${esc(h.name)}</h2><p class="m">${h.d} · ${fmt(h.dur)} · ${h.vol} kg</p><p>${esc(h.note)}</p>${h.ex.map(x=>`<div class="c"><b>${esc(x.n)}</b><p class="m">${esc(x.note)}</p>${x.s.map(s=>`<div>${s.w} kg × ${s.r} ${s.rir!==undefined&&s.rir!==''?' · RIR '+esc(s.rir):''} ${esc(s.type||'')}</div>`).join('')}</div>`).join('')}<button class="d" onclick="deleteHistory(${i})">Eliminar sesión</button>`)}
function deleteHistory(i){if(confirm('¿Eliminar esta sesión del historial?')){S.h.splice(i,1);sv();shut();render()}}
function streak(){const ds=new Set(S.h.map(h=>h.d));let d=new Date();if(!ds.has(td(d)))d.setDate(d.getDate()-1);let n=0;while(ds.has(td(d))){n++;d.setDate(d.getDate()-1)}return n}
const oldHome=Home;Home=function(){const n=new Set(S.h.filter(h=>wkD().includes(h.d)).map(h=>h.d)).size;return `<div class="brand">GYM <span>TRACK</span> <small>V3</small></div>`+oldHome().replace('<div class="wk">',`<div class="c r sp"><div><div class="m">Objetivo semanal</div><b>${n} / ${S.p.goal} sesiones</b><div class="bar" style="width:140px;margin-top:8px"><i style="width:${Math.min(100,n/S.p.goal*100)}%"></i></div></div><div class="right"><div class="n">${streak()}</div><div class="m">días de racha</div></div></div><div class="wk">`)};
function calendar(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,num=new Date(y,m+1,0).getDate();return `<h2>${d.toLocaleDateString('es',{month:'long',year:'numeric'})}</h2><div class="calendar">${'LMXJVSD'.split('').map(x=>`<small>${x}</small>`).join('')}${Array(first).fill('<span></span>').join('')}${Array.from({length:num},(_,i)=>{const date=td(new Date(y,m,i+1)),h=S.h.findIndex(h=>h.d===date);return `<button class="${h>=0?'hit':''}" ${h>=0?`onclick="historyDetail(${h})"`:''}>${i+1}</button>`}).join('')}</div>`}
function records(){const r={};for(const h of S.h)for(const x of h.ex)for(const s of x.s){if(s.type==='warm')continue;const v=e1(s.w,s.r);if(!r[x.n]||r[x.n].v<v)r[x.n]={v,d:h.d,w:s.w,r:s.r}}return Object.entries(r).map(([n,x])=>`<div class="r sp item"><span>${esc(n)}<small>${x.d} · ${x.w} × ${x.r}</small></span><b>${x.v.toFixed(1)} kg</b></div>`).join('')||'<p class="m">Sin marcas todavía.</p>'}
Prog=function(){const names=[...new Set(S.h.flatMap(h=>h.ex.map(x=>x.n)))];if(!names.includes(sel))sel=names[0]||'';const cutoff=range?td(new Date(Date.now()-range*864e5)):'',hs=S.h.filter(h=>h.d>=cutoff).sort((a,b)=>a.d.localeCompare(b.d)),points=hs.filter(h=>h.ex.some(x=>x.n===sel)).map(h=>{const s=h.ex.filter(x=>x.n===sel).flatMap(x=>x.s).filter(s=>s.type!=='warm');return metric==='vol'?s.reduce((a,s)=>a+s.w*s.r,0):Math.max(0,...s.map(s=>metric==='max'?s.w:e1(s.w,s.r)))});let gv={};S.h.filter(h=>h.d>=td(new Date(Date.now()-6*864e5))).forEach(h=>h.ex.forEach(x=>x.s.forEach(s=>{if(s.type!=='warm')gv[grp(x.n)]=(gv[grp(x.n)]||0)+s.w*s.r})));const max=Math.max(1,...Object.values(gv));return `<h1>Progreso</h1><div class="c"><div class="m">Evolución por ejercicio</div><select onchange="sel=this.value;render()">${names.map(n=>`<option ${sel===n?'selected':''}>${esc(n)}</option>`).join('')}</select><div class="r wrap">${[[30,'1M'],[90,'3M'],[365,'1A'],[0,'Todo']].map(([v,l])=>`<button class="chip ${range===v?'active':''}" onclick="range=${v};render()">${l}</button>`).join('')}</div><select onchange="metric=this.value;render()">${[['1rm','1RM estimado'],['max','Peso máximo'],['vol','Volumen']].map(([v,l])=>`<option value="${v}" ${metric===v?'selected':''}>${l}</option>`).join('')}</select>${ln(points,'kg')}</div><h2>Volumen muscular · 7 días</h2><div class="c">${Object.keys(G).map(g=>`<div class="r sp m"><span>${g}</span><span>${Math.round(gv[g]||0)} kg</span></div><div class="bar" style="margin-bottom:10px"><i style="width:${(gv[g]||0)/max*100}%"></i></div>`).join('')}</div><h2>Peso corporal</h2><div class="c">${ln([...S.b].sort((a,b)=>a.d.localeCompare(b.d)).map(x=>x.v),'kg')}<div class="r"><input id="bw" type="number" step="any" placeholder="kg"><button onclick="addB()">Guardar</button></div></div><h2>Medidas corporales</h2><button class="chip" onclick="measure()">+ Medición</button><button class="chip" onclick="compare()">Comparar fechas</button><h2>Récords personales</h2><div class="c">${records()}</div><h2>Logros</h2><div class="g2">${[[1,'Primer entreno'],[10,'10 sesiones'],[50,'50 sesiones'],[100,'100 sesiones']].map(([n,l])=>`<div class="c ${S.h.length>=n?'achievement':''}"><b>${S.h.length>=n?'✓':'○'} ${l}</b><div class="m">${Math.min(n,S.h.length)} / ${n}</div></div>`).join('')}</div>${calendar()}<h2>Historial completo</h2>${S.h.map((h,i)=>({h,i})).reverse().map(({h,i})=>`<button class="history r sp" onclick="historyDetail(${i})"><span>${esc(h.name)}<small>${h.d} · ${fmt(h.dur)}</small></span><b>${h.vol} kg</b></button>`).join('')}`};
const measureKeys=['Cintura','Pecho','Brazo','Cadera','Muslo'];function measure(){sheet(`<h2>Nueva medición</h2><input id="md" type="date" value="${td()}">${measureKeys.map((k,i)=>`<label class="m">${k} (cm)</label><input id="ms${i}" type="number" step="any" min="0">`).join('')}<button class="p" onclick="saveMeasure()">Guardar</button>`)}function saveMeasure(){const v=measureKeys.map((k,i)=>+E('ms'+i).value||null);if(!v.some(x=>x>0))return alert('Introduce una medida');S.measures.push({d:E('md').value||td(),v});sv();shut();render()}
function compare(){if(S.measures.length<2)return alert('Registra dos mediciones');const opts=S.measures.map((m,i)=>`<option value="${i}">${m.d}</option>`).join('');sheet(`<h2>Comparar medidas</h2><select id="ma" onchange="compareResult()">${opts}</select><select id="mb" onchange="compareResult()">${opts}</select><div id="mr"></div>`);E('mb').selectedIndex=S.measures.length-1;compareResult()}function compareResult(){const a=S.measures[+E('ma').value],b=S.measures[+E('mb').value];E('mr').innerHTML=measureKeys.map((k,i)=>`<div class="r sp item"><span>${k}</span><b>${a.v[i]??'—'} → ${b.v[i]??'—'} ${a.v[i]!=null&&b.v[i]!=null?'('+(b.v[i]-a.v[i]).toFixed(1)+' cm)':''}</b></div>`).join('')}
const oldNut=Nut;Nut=function(){let html=oldNut().replace('<h1>Nutrición</h1>',`<h1>Nutrición</h1><div class="m">Registro de hoy · ${td()}</div>`).replace('<h2>Hoy</h2>','<div class="r wrap"><button class="chip" onclick="saveMeal()">Guardar comidas de hoy</button><button class="chip" onclick="mealList()">Comidas guardadas</button><button class="chip" onclick="nutritionTarget()">Calcular objetivo</button></div><h2>Hoy</h2>');return html};
const baseFood=foodD;foodD=function(){baseFood();E('sh').firstElementChild.insertAdjacentHTML('beforeend',`<h2>Favoritos</h2>${S.favorites.map((x,i)=>`<button class="chip" onclick="favoriteAdd(${i})">${esc(x.n)}</button>`).join('')}<button class="chip" onclick="favoriteSave()">Guardar formulario como favorito</button>`)};
function favoriteSave(){const n=E('fn').value.trim();if(!n)return alert('Introduce el nombre');S.favorites.push({n,k:+E('fk').value||0,p:+E('fp').value||0,c:+E('fc').value||0,f:+E('ff').value||0});sv();foodD()}function favoriteAdd(i){S.f.push({...S.favorites[i],d:td()});sv();shut();render()}
function saveMeal(){const items=S.f.filter(x=>x.d===td());if(!items.length)return alert('No hay comidas hoy');const n=prompt('Nombre de la plantilla');if(n){S.meals.push({n,items});sv()}}function mealList(){sheet(`<h2>Comidas guardadas</h2>${S.meals.map((m,i)=>`<div class="r sp item"><span>${esc(m.n)}</span><button onclick="applyMeal(${i})">Añadir</button><button class="d" onclick="S.meals.splice(${i},1);sv();mealList()">×</button></div>`).join('')||'<p class="m">Sin plantillas.</p>'}`)}function applyMeal(i){S.f.push(...S.meals[i].items.map(x=>({...x,d:td()})));sv();shut();render()}
function nutritionTarget(){sheet(`<h2>Objetivo nutricional</h2><p class="m">Estimación para adultos, no sustituye asesoramiento profesional.</p><input id="nw" type="number" placeholder="Peso kg"><input id="nh" type="number" placeholder="Altura cm"><input id="na" type="number" placeholder="Edad"><select id="ns"><option value="5">Hombre</option><option value="-161">Mujer</option></select><select id="activity"><option value="1.2">Sedentario</option><option value="1.375">Ligero</option><option value="1.55">Moderado</option><option value="1.725">Alto</option></select><select id="ng"><option value="0">Mantenimiento</option><option value="250">Volumen</option><option value="-250">Definición</option></select><button class="p" onclick="applyTarget()">Calcular y aplicar</button>`)}function applyTarget(){const w=+E('nw').value,h=+E('nh').value,a=+E('na').value;if(w<30||h<100||a<18||a>100)return alert('Revisa los valores (adultos)');const k=Math.round((10*w+6.25*h-5*a+ +E('ns').value)*+E('activity').value+ +E('ng').value);if(k<1200)return alert('Consulta con un profesional');S.p.kcal=k;S.p.pr=Math.round(w*1.6);S.p.fa=Math.round(k*.25/9);S.p.ch=Math.max(0,Math.round((k-S.p.pr*4-S.p.fa*9)/4));sv();shut();render()}
FL.push(['step','Incremento de carga (kg)'],['bar','Peso de barra (kg)'],['plates','Discos disponibles por denominación (kg, separados por comas)','text'],['plateCount','Cantidad máxima por lado y denominación'],['targetLow','Repeticiones mínimas'],['targetHigh','Repeticiones máximas']);
const oldMe=Me;Me=function(){return oldMe()+`<h2>Importación y privacidad</h2><button class="chip" onclick="E('csvfile').click()">Importar Hevy / Strong CSV</button><button class="chip" onclick="checkStorage()">Estado del almacenamiento</button><button class="chip" onclick="changePin()">Configurar PIN local</button><button class="chip" onclick="toggleTheme()">Cambiar tema</button><p class="m">El PIN es un bloqueo visual, no cifra los datos. No hay servidor ni sincronización.</p>`};
const oldSaveP=saveP;saveP=function(){const lo=+E('f_targetLow').value,hi=+E('f_targetHigh').value;if(lo<1||hi<lo||+E('f_step').value<=0||+E('f_goal').value<1||+E('f_kcal').value<=0||+E('f_plateCount').value<1)return alert('Revisa los objetivos y el equipamiento');oldSaveP()};
async function checkStorage(){const p=await navigator.storage?.persisted?.();alert(p?'Almacenamiento persistente concedido. Haz copias igualmente.':'Persistencia no concedida o no disponible. iOS puede borrar los datos; haz copias.')}
function toggleTheme(){S.p.light=!S.p.light;sv();document.body.classList.toggle('light',S.p.light)}document.body.classList.toggle('light',!!S.p.light);
async function hashPin(pin){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pin));return Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')}
async function changePin(){if(!crypto.subtle)return alert('Necesitas HTTPS');if(S.p.pin){const old=prompt('PIN actual');if(old===null||await hashPin(old)!==S.p.pin)return alert('PIN incorrecto')}const p=prompt('PIN de 4–8 dígitos. Deja vacío para quitarlo.');if(p===null)return;if(p&&!/^\d{4,8}$/.test(p))return alert('PIN inválido');S.p.pin=p?await hashPin(p):null;sv();alert('PIN actualizado')}
function lock(){if(!S.p.pin)return;E('lock').hidden=false;E('pinInput').value=''}async function unlock(){if(await hashPin(E('pinInput').value)===S.p.pin){E('lock').hidden=true}else alert('PIN incorrecto')}
function parseCSV(t){const rows=[];let row=[],s='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(c==='"'){if(q&&t[i+1]==='"'){s+='"';i++}else q=!q}else if(!q&&c===','){row.push(s);s=''}else if(!q&&c==='\n'){row.push(s.replace(/\r$/,''));rows.push(row);row=[];s=''}else s+=c}if(s||row.length){row.push(s.replace(/\r$/,''));rows.push(row)}if(q)throw Error('CSV incompleto');return rows}
function importCSV(t){const rows=parseCSV(t.replace(/^\uFEFF/,''));const keys=rows.shift().map(x=>x.trim().toLowerCase().replace(/\s+/g,'_'));const idx=(...names)=>names.map(n=>keys.indexOf(n)).find(i=>i>=0)??-1;const di=idx('start_time','date','fecha'),ni=idx('title','workout_name','entreno'),ei=idx('exercise_title','exercise_name','ejercicio'),wi=idx('weight_kg','weight','kg'),ri=idx('reps'),si=idx('set_type');if([di,ni,ei,wi,ri].some(x=>x<0))throw Error('Columnas CSV no reconocidas');const map=new Map();let skipped=0;for(const row of rows){const dt=row[di],parsed=new Date(dt);if(!dt||Number.isNaN(+parsed)){skipped++;continue}const date=/^\d{4}-\d{2}-\d{2}/.test(dt)?dt.slice(0,10):td(parsed);const w=Number(row[wi]),r=Number(row[ri]);if(!row[ei]||!Number.isFinite(w)||w<0||!Number.isFinite(r)||r<=0){skipped++;continue}const id=dt+'|'+row[ni];if(!map.has(id))map.set(id,{d:date,name:row[ni],dur:0,ex:[],vol:0,prs:[]});const h=map.get(id);let x=h.ex.find(x=>x.n===row[ei]);if(!x){x={n:row[ei],s:[]};h.ex.push(x)}x.s.push({w,r,d:1,type:row[si]==='warmup'?'warm':'normal'});h.vol+=w*r}if(!map.size)throw Error('No hay series válidas');if(confirm(`Importar ${map.size} sesiones (${skipped} filas omitidas)? Strong: verifica que los pesos estén en kg. No se eliminan tus datos.`)){S.h.push(...map.values());S.h.sort((a,b)=>a.d.localeCompare(b.d));sv();render()}}
E('csvfile').onchange=async e=>{try{if(e.target.files[0])importCSV(await e.target.files[0].text())}catch(err){alert('No se pudo importar: '+err.message)}e.target.value=''};
E('fi').onchange=async e=>{try{if(!e.target.files[0])return;const d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d.h)||!Array.isArray(d.r)||!d.p||!d.h.every(h=>Array.isArray(h.ex)&&h.ex.every(x=>Array.isArray(x.s))))throw Error('Formato inválido');if(confirm('¿Reemplazar todos los datos con esta copia?')){S=d;normalize();sv();rest=S.a?.restUntil||0;render();lock()}}catch(err){alert('Copia no válida: '+err.message)}e.target.value=''};

function muscleMap(){const counts={};for(const h of S.h.filter(h=>h.d>=td(new Date(Date.now()-6*864e5))))for(const x of h.ex)counts[grp(x.n)]=(counts[grp(x.n)]||0)+x.s.filter(s=>s.type!=='warm').length;const color=g=>counts[g]?'var(--a)':'#343434';const shape=(g,d)=>`<path d="${d}" fill="${color(g)}" stroke="#101010" stroke-width="2"><title>${g}: ${counts[g]||0} series</title></path>`;return `<div class="c"><div class="m">Mapa de músculos · verde = trabajado en 7 días</div><svg viewBox="0 0 280 195" role="img" aria-label="Mapa de grupos musculares trabajados" style="width:100%;max-height:210px"><g transform="translate(10 0)"><circle cx="60" cy="19" r="13" fill="#777"/>${shape('Hombro','M42 35 L25 40 19 56 34 62 45 47 M78 35 L95 40 101 56 86 62 75 47')}${shape('Pecho','M43 35 L60 42 77 35 82 66 60 71 38 66Z')}${shape('Bíceps','M19 56 L34 62 25 94 13 92Z M101 56 L86 62 95 94 107 92Z')}${shape('Core','M38 66 L60 71 82 66 79 103 41 103Z')}${shape('Pierna','M41 103 L79 103 86 143 73 183 60 183 63 139 57 139 60 183 47 183 34 143Z')}</g><g transform="translate(150 0)"><circle cx="60" cy="19" r="13" fill="#777"/>${shape('Hombro','M42 35 L25 40 19 56 34 62 45 47 M78 35 L95 40 101 56 86 62 75 47')}${shape('Espalda','M43 35 L60 42 77 35 82 66 78 103 42 103 38 66Z')}${shape('Tríceps','M19 56 L34 62 25 94 13 92Z M101 56 L86 62 95 94 107 92Z')}${shape('Pierna','M41 103 L79 103 86 143 73 183 60 183 63 139 57 139 60 183 47 183 34 143Z')}</g></svg><div class="r sp m"><span>Anterior</span><span>Posterior</span></div></div>`}
const priorProg=Prog;Prog=function(){return priorProg().replace('<h2>Peso corporal</h2>',muscleMap()+'<h2>Peso corporal</h2>')};
// Optional photographs: deliberately kept off until enabled; small local JPEGs only.
function photoPanel(){if(!S.p.photos)return '';S.photos=S.photos||[];return `<h2>Fotos de evolución</h2><p class="m">Privadas en este navegador; también se incluyen en la copia JSON. Máximo 12 fotos comprimidas.</p><button class="chip" onclick="E('photoFile').click()">+ Foto</button><div class="g2">${S.photos.map((p,i)=>`<div class="c"><img style="width:100%;border-radius:12px" src="${/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.url)?p.url:''}" alt="Foto de evolución ${p.d}"><div class="m">${p.d}</div><button class="d" onclick="deletePhoto(${i})">Eliminar</button></div>`).join('')}</div>`}
const priorProgress=Prog;Prog=function(){return priorProgress()+photoPanel()};
const priorMe=Me;Me=function(){return priorMe()+`<h2>Fotos opcionales</h2><button class="chip" onclick="S.p.photos=!S.p.photos;sv();render()">${S.p.photos?'Ocultar':'Activar'} fotos de evolución</button><p class="m">Desactivadas inicialmente. Ocultarlas no elimina las fotos guardadas.</p>`};
function deletePhoto(i){if(confirm('¿Eliminar esta foto?')){S.photos.splice(i,1);sv();render()}}
E('photoFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;S.photos=S.photos||[];if(S.photos.length>=12)return alert('Límite de 12 fotos. Elimina una primero.');const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();const c=document.createElement('canvas'),scale=Math.min(1,640/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));c.getContext('2d').drawImage(im,0,0,c.width,c.height);const url=c.toDataURL('image/jpeg',.65);S.photos.push({d:td(),url});try{sv()}catch{S.photos.pop();throw Error('No hay espacio suficiente')}render()}catch(err){alert('No se pudo guardar la foto: '+err.message)}finally{URL.revokeObjectURL(u)}};
const csvQ=v=>'"'+String(v??'').replace(/"/g,'""')+'"';csv=function(){dl('fecha,entreno,ejercicio,serie,kg,reps,tipo,rir\n'+S.h.flatMap(h=>h.ex.flatMap(x=>x.s.map((s,i)=>[h.d,h.name,x.n,i+1,s.w,s.r,s.type||'normal',s.rir??''].map(csvQ).join(',')))).join('\n'),'gym-track.csv','text/csv')};
render();lock();timerUI();

/* ===== GYM TRACK V4 – UX clarity pass ===== */
(function(){
  const style=document.createElement('style');
  style.textContent=`
  :root{--home:#3dff7a;--train:#3dff7a;--prog:#60a5fa;--nut:#fb923c;--me:#a78bfa}
  body[data-tab="home"]{--a:var(--home)}
  body[data-tab="train"]{--a:var(--train)}
  body[data-tab="prog"]{--a:var(--prog)}
  body[data-tab="nut"]{--a:var(--nut)}
  body[data-tab="me"]{--a:var(--me)}
  .pagehead{margin:4px 0 18px}
  .eyebrow{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:color-mix(in srgb,var(--a) 16%, #141414);color:var(--a);font-weight:800;font-size:12px;letter-spacing:.4px;text-transform:uppercase}
  .light .eyebrow{background:color-mix(in srgb,var(--a) 18%, #ffffff)}
  .pagehead h1{margin:12px 0 8px}
  .sub{color:var(--m);font-size:14px;max-width:38ch}
  .heroStats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
  .heroStats .c{margin:0}
  .surface{background:var(--s);border-radius:20px;padding:16px;border:1px solid color-mix(in srgb,var(--a) 20%, #242424);box-shadow:0 10px 30px #00000020}
  .light .surface{background:#fff}
  .sectionTitle{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px 0 10px}
  .sectionTitle h2{margin:0}
  .sectionHint{color:var(--m);font-size:13px}
  .pillrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .pill{display:inline-flex;align-items:center;gap:8px;padding:10px 12px;border-radius:999px;font-weight:700;font-size:13px;background:var(--s);border:1px solid color-mix(in srgb,var(--a) 24%, #242424);color:var(--t)}
  .pill b{color:var(--a)}
  .chip{border:1px solid #2a2a2a}
  .light .chip{border-color:#ddd}
  nav{gap:4px;padding-left:8px;padding-right:8px}
  nav button{border-radius:16px;padding:9px 0 8px;transition:background .15s ease,color .15s ease,transform .12s ease}
  nav button.on{background:color-mix(in srgb,var(--a) 18%, transparent);color:var(--a)}
  .ctaRow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}
  .ctaRow .p{margin:0}
  .r.sp.tight{align-items:flex-start}
  .groupCard{border-left:4px solid var(--a);padding-left:14px}
  .legendGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}
  .legendItem{padding:10px 12px;border-radius:14px;background:var(--s);border:1px solid #262626;font-size:13px}
  .legendItem b{display:block;font-size:14px;color:var(--t);margin-bottom:2px}
  .set{grid-template-columns:36px minmax(78px,1fr) minmax(78px,1fr) 58px;gap:10px;padding:10px 10px;border-radius:16px;border:1px solid #222;background:#0d0d0d;margin:8px 0}
  .light .set{background:#fafafa;border-color:#ddd}
  .set.m{background:none;border:0;padding:2px 2px 6px 2px;margin:0;color:var(--m)}
  .set.ok{border-color:color-mix(in srgb,var(--a) 44%, #222);background:color-mix(in srgb,var(--a) 10%, #0d0d0d)}
  .set .k{border-radius:12px;font-size:18px;font-weight:900}
  .set.ok .k{box-shadow:0 0 0 2px color-mix(in srgb,var(--a) 30%, transparent) inset}
  .set input{background:#151515;border:1px solid #242424;border-radius:12px;padding:12px 8px}
  .light .set input{background:#fff;border-color:#d8d8d8}
  .setmeta{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin:-2px 0 12px 0}
  .setmeta select,.setmeta button{margin:0}
  .history{padding:14px 0;border-bottom:1px solid #242424}
  .miniStat{padding:14px 14px 12px;border-radius:18px;background:var(--s);border:1px solid color-mix(in srgb,var(--a) 18%, #242424)}
  .miniStat .n{font-size:28px;letter-spacing:-1px}
  .tone{color:var(--a)}
  .empty{padding:18px;border:1px dashed #333;border-radius:18px;color:var(--m);text-align:center}
  .light .empty{border-color:#ccc}
  .routineList .c,.programList .chip{margin-top:10px}
  .fieldLabel{display:block;color:var(--m);font-size:13px;margin:16px 0 6px}
  .macroCard{padding:14px;border-radius:18px;background:var(--s);border:1px solid color-mix(in srgb,var(--a) 18%, #242424)}
  .profileActions{display:flex;flex-wrap:wrap;gap:8px}
  .accentLine{height:4px;border-radius:999px;background:linear-gradient(90deg,var(--a),transparent);margin-top:10px}
  .noteCard{padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--a) 10%, #101010);border:1px solid color-mix(in srgb,var(--a) 24%, #242424);font-size:13px;color:var(--t)}
  .light .noteCard{background:color-mix(in srgb,var(--a) 10%, #ffffff)}
  `;
  document.head.appendChild(style);
})();

const TAB_META={home:{label:'Inicio',hint:'Resumen rápido y acceso al entreno de hoy'},train:{label:'Entrenar',hint:'Rutinas, programas y registro de series'},prog:{label:'Progreso',hint:'Fuerza, volumen y evolución corporal'},nut:{label:'Nutrición',hint:'Calorías, macros e hidratación'},me:{label:'Perfil',hint:'Objetivos, privacidad y copias de seguridad'}};
function sectionHero(tabKey,title,sub,extra=''){return `<div class="pagehead"><div class="eyebrow">${esc(TAB_META[tabKey]?.label||title)}</div><h1>${esc(title)}</h1><div class="sub">${esc(sub||TAB_META[tabKey]?.hint||'')}</div>${extra}</div>`}
function titleRow(title,hint='',action=''){return `<div class="sectionTitle"><div><h2>${esc(title)}</h2>${hint?`<div class="sectionHint">${esc(hint)}</div>`:''}</div>${action}</div>`}
function emptyBox(text){return `<div class="empty">${esc(text)}</div>`}
const _renderV4=render; render=function(){
  document.body.dataset.tab=(tab==='train'&&S.a)?'train':tab;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta){ const key=document.body.dataset.tab; meta.setAttribute('content', key==='prog'?'#172554':key==='nut'?'#7c2d12':key==='me'?'#4c1d95':'#000000'); }
  _renderV4();
};

Home=function(){
  const w=wkD(), weekSessions=S.h.filter(h=>w.includes(h.d)), vol=weekSessions.reduce((a,h)=>a+h.vol,0);
  const completedDays=new Set(weekSessions.map(h=>h.d)).size, total=S.h.length, streakDays=streak();
  const ln=S.h.length?S.h[S.h.length-1].name:'', ix=S.r.findIndex(r=>r.n==ln), nx=S.r.length?S.r[(ix+1)%S.r.length]:null;
  const prs=S.h.slice(-10).reverse().flatMap(h=>h.prs.map(p=>[p,h.d])).slice(0,6);
  return sectionHero('home','GYM TRACK','Tu resumen semanal y acceso rápido al siguiente entreno',`<div class="heroStats"><div class="miniStat"><div class="m">Objetivo semanal</div><div class="n">${completedDays} / ${S.p.goal}</div><div class="accentLine"></div></div><div class="miniStat"><div class="m">Racha actual</div><div class="n">${streakDays}</div><div class="m">días seguidos</div></div></div>`)
  + `<div class="wk">${w.map((d,i)=>`<b class="${S.h.some(h=>h.d==d)?'on':''}">${'LMXJVSD'[i]}</b>`).join('')}</div>`
  + `<div class="ctaRow">${S.a?`<button class="p" onclick="go('train')">Continuar entreno</button><button onclick="cancel()">Descartar</button>`:`<button class="p" onclick="${nx?`startR(${S.r.indexOf(nx)})`:`startE('Entreno libre',[])`}">${nx?'Empezar '+escapeText(nx.n):'Entreno libre'}</button><button onclick="go('train')">Ver rutinas</button>`}</div>`
  + `${Date.now()-S.bk>12096e5?`<div class="noteCard">Hace más de 14 días desde tu última copia de seguridad. <button class="chip" style="margin-left:8px" onclick="exp()">Hacer copia</button></div>`:''}`
  + titleRow('Vista rápida','Lo más importante de un vistazo')
  + `<div class="g2"><div class="c groupCard"><div class="n">${vol}</div><div class="m">kg esta semana</div></div><div class="c groupCard"><div class="n">${total}</div><div class="m">entrenos totales</div></div></div>`
  + titleRow('Récords recientes','Tus mejores marcas más nuevas')
  + (prs.length? prs.map(([p,d])=>`<div class="history r sp"><span><b>${escapeText(p)}</b><small>${d}</small></span><span class="tone">Nuevo PR</span></div>`).join('') : emptyBox('Tus récords aparecerán aquí cuando superes una marca.'));
};

Tr=function(){
  return sectionHero('train','Entrenar','Todo lo relacionado con tus rutinas y sesiones')
  + `<div class="pillrow"><div class="pill"><b>Verde</b> entrenamiento</div><div class="pill"><b>Claro</b> acción principal</div><div class="pill"><b>Tarjetas</b> contenido separado</div></div>`
  + `<div class="ctaRow"><button class="p" onclick="startE('Entreno libre',[])">Entreno libre</button><button onclick="routineEditor()">Nueva rutina</button></div>`
  + titleRow('Mis rutinas','Tus plantillas para entrenar',`<button onclick="routineEditor()">+ Nueva</button>`)
  + (S.r.length? `<div class="routineList">${S.r.map((r,i)=>`<div class="c groupCard"><div class="r sp tight"><div><b>${escapeText(r.n)}</b><small class="m">${r.e.length} ejercicios</small></div><div class="r"><button onclick="routineEditor(${i})">Editar</button><button class="d" onclick="delR(${i})">Borrar</button></div></div><div class="m" style="margin:8px 0 12px">${escapeText(r.e.join(' · '))}</div><button class="p" style="padding:12px" onclick="startR(${i})">Empezar rutina</button></div>`).join('')}</div>`:emptyBox('Aún no tienes rutinas. Puedes crear una nueva o importar un programa listo.'))
  + titleRow('Programas listos','Empieza rápido con estructuras populares')
  + `<div class="programList pillrow">${Object.keys(PRG).map(k=>`<button class="chip" onclick="impP('${k}')">${k}</button>`).join('')}</div>`
  + titleRow('Herramientas','Utilidades para organizar mejor el entreno')
  + `<div class="pillrow"><button class="chip" onclick="pick(null)">Biblioteca de ejercicios</button><button class="chip" onclick="plates()">Calculadora de discos</button></div>`;
};

Wo=function(){
  const a=S.a;
  return sectionHero('train',a.name||'Entreno activo','Registro claro de series, peso, repeticiones y descanso',`<div class="heroStats"><div class="miniStat"><div class="m">Tiempo</div><div class="n" id="el">${fmt(Date.now()-a.t0)}</div></div><div class="miniStat"><div class="m">Ejercicios</div><div class="n">${a.ex.length}</div><div class="m">en esta sesión</div></div></div>`)
    + `<div class="noteCard"><b>Cómo leer esta pantalla</b><div class="legendGrid"><div class="legendItem"><b>Fila verde</b> serie marcada como hecha</div><div class="legendItem"><b>✓</b> confirmar o desmarcar serie</div><div class="legendItem"><b>Tipo y RIR</b> afinan el registro</div><div class="legendItem"><b>Descanso</b> se inicia al completar una serie</div></div></div>`
    + `<div class="r sp" style="margin:12px 0 6px"><button class="chip d" onclick="cancel()">Descartar entreno</button><button class="chip" onclick="saveR()">Guardar como rutina</button></div>`
    + `<textarea placeholder="Notas del entreno" onchange="note(-1,this.value)">${esc(a.note)}</textarea>`
    + `${a.ex.map((x,i)=>{const l=last(x.n);return `<section class="c groupCard"><div class="r sp tight"><div><h2>${esc(x.n)}</h2><div class="m">${l?`Último: ${l.w} kg × ${l.r} · Sugerido: ${l.sug} kg × ${l.reps}`:'Sin historial todavía'}</div></div><button class="chip" onclick="substitute(${i})">Cambiar</button></div><textarea placeholder="Notas del ejercicio" onchange="note(${i},this.value)">${esc(x.note)}</textarea><div class="set m"><span>Set</span><span>Peso (kg)</span><span>Reps</span><span>OK</span></div>${x.s.map((s,j)=>`<div class="set ${s.d?'ok':''}"><span class="m"><b>${j+1}</b></span><input aria-label="Peso" type="number" min="0" step="any" inputmode="decimal" value="${s.w??0}" onchange="upd(${i},${j},'w',this.value)"><input aria-label="Repeticiones" type="number" min="0" inputmode="numeric" value="${s.r??0}" onchange="upd(${i},${j},'r',this.value)"><button class="k" onclick="chk(${i},${j})">✓</button></div><div class="setmeta"><select aria-label="Tipo" onchange="meta(${i},${j},'type',this.value)">${[['normal','Normal'],['warm','Calentamiento'],['drop','Dropset'],['super','Superserie']].map(([v,l])=>`<option value="${v}" ${(s.type||'normal')===v?'selected':''}>${l}</option>`).join('')}</select><select aria-label="RIR" onchange="meta(${i},${j},'rir',this.value)"><option value="">RIR —</option>${[0,1,2,3,4,5].map(v=>`<option ${String(s.rir)===String(v)?'selected':''}>${v}</option>`).join('')}</select><button class="d" onclick="removeSet(${i},${j})">Eliminar</button></div>`).join('')}<div class="pillrow"><button class="chip" onclick="addS(${i})">+ Serie</button><button class="chip" onclick="plates(${x.s[0]?.w||0})">Discos</button><button class="chip d" onclick="rmE(${i})">Quitar ejercicio</button></div></section>`}).join('')}`
    + `<div class="pillrow"><button class="chip" onclick="pick(addE)">+ Añadir ejercicio</button></div><div style="height:10px"></div><button class="p" onclick="fin()">Terminar entreno</button>`;
};

Prog=function(){
  const names=[...new Set(S.h.flatMap(h=>h.ex.map(x=>x.n)))]; if(!names.includes(sel))sel=names[0]||'';
  const cutoff=range?td(new Date(Date.now()-range*864e5)):'', hs=S.h.filter(h=>h.d>=cutoff).sort((a,b)=>a.d.localeCompare(b.d));
  const points=hs.filter(h=>h.ex.some(x=>x.n===sel)).map(h=>{const s=h.ex.filter(x=>x.n===sel).flatMap(x=>x.s).filter(s=>s.type!=='warm'); return metric==='vol'?s.reduce((a,s)=>a+s.w*s.r,0):Math.max(0,...s.map(s=>metric==='max'?s.w:e1(s.w,s.r)))});
  let gv={}; S.h.filter(h=>h.d>=td(new Date(Date.now()-6*864e5))).forEach(h=>h.ex.forEach(x=>x.s.forEach(s=>{if(s.type!=='warm')gv[grp(x.n)]=(gv[grp(x.n)]||0)+s.w*s.r})));
  const totalPRs=S.h.reduce((a,h)=>a+(h.prs?.length||0),0);
  return sectionHero('prog','Progreso','Gráficas, fuerza y evolución corporal',`<div class="heroStats"><div class="miniStat"><div class="m">Sesiones</div><div class="n">${S.h.length}</div></div><div class="miniStat"><div class="m">Récords</div><div class="n">${totalPRs}</div></div></div>`)
    + `<div class="c"><div class="m">Evolución por ejercicio</div>${names.length?`<select onchange="sel=this.value;render()">${names.map(n=>`<option ${sel===n?'selected':''}>${esc(n)}</option>`).join('')}</select><div class="pillrow">${[[30,'1M'],[90,'3M'],[365,'1A'],[0,'Todo']].map(([v,l])=>`<button class="chip ${range===v?'active':''}" onclick="range=${v};render()">${l}</button>`).join('')}</div><select onchange="metric=this.value;render()">${[['1rm','1RM estimado'],['max','Peso máximo'],['vol','Volumen']].map(([v,l])=>`<option value="${v}" ${metric===v?'selected':''}>${l}</option>`).join('')}</select>${ln(points,'kg')}`:emptyBox('Termina tu primer entreno para ver estadísticas por ejercicio.')}</div>`
    + titleRow('Volumen muscular · 7 días','Qué grupos has trabajado más esta semana')
    + `<div class="c">${Object.keys(G).map(g=>`<div class="r sp m"><span>${g}</span><span>${Math.round(gv[g]||0)} kg</span></div><div class="bar" style="margin-bottom:10px"><i style="width:${(gv[g]||0)/Math.max(1,...Object.values(gv))*100}%"></i></div>`).join('')}</div>`
    + muscleMap()
    + titleRow('Peso corporal','Seguimiento de tu evolución')
    + `<div class="c">${ln([...S.b].sort((a,b)=>a.d.localeCompare(b.d)).map(x=>x.v),'kg')}<div class="r"><input id="bw" type="number" step="any" placeholder="kg"><button onclick="addB()">Guardar peso</button></div></div>`
    + titleRow('Medidas corporales','Registro y comparación')
    + `<div class="pillrow"><button class="chip" onclick="measure()">+ Medición</button><button class="chip" onclick="compare()">Comparar fechas</button></div>`
    + titleRow('Récords personales','Tus mejores marcas')
    + `<div class="c">${records()}</div>`
    + titleRow('Logros','Motivación y progreso acumulado')
    + `<div class="g2">${[[1,'Primer entreno'],[10,'10 sesiones'],[50,'50 sesiones'],[100,'100 sesiones']].map(([n,l])=>`<div class="c ${S.h.length>=n?'achievement':''}"><b>${S.h.length>=n?'✓':'○'} ${l}</b><div class="m">${Math.min(n,S.h.length)} / ${n}</div></div>`).join('')}</div>`
    + calendar()
    + photoPanel()
    + titleRow('Historial completo','Toca una sesión para ver el detalle')
    + (S.h.length?S.h.map((h,i)=>({h,i})).reverse().map(({h,i})=>`<button class="history r sp" onclick="historyDetail(${i})"><span>${esc(h.name)}<small>${h.d} · ${fmt(h.dur)}</small></span><b>${h.vol} kg</b></button>`).join(''):emptyBox('Todavía no has registrado ningún entreno.'));
};

Nut=function(){
  const t=td(),f=S.f.filter(x=>x.d==t),s=k=>f.reduce((a,x)=>a+x[k],0),kc=s('k'),C=2*Math.PI*52,o=C*(1-Math.min(1,kc/S.p.kcal));
  const mb=(l,v,g)=>`<div class="macroCard"><div class="r sp m"><span>${l}</span><span>${Math.round(v)} / ${g} g</span></div><div class="bar"><i style="width:${Math.min(100,v/g*100)}%"></i></div></div>`;
  return sectionHero('nut','Nutrición','Control diario de calorías, macros y agua',`<div class="heroStats"><div class="miniStat"><div class="m">Objetivo kcal</div><div class="n">${Math.round(S.p.kcal)}</div></div><div class="miniStat"><div class="m">Agua hoy</div><div class="n">${Math.round((S.w[t]||0)/250)}</div><div class="m">vasos de 250 ml</div></div></div>`)
  + `<div class="c r"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="52" fill="none" stroke="#1f1f1f" stroke-width="12"/><circle cx="65" cy="65" r="52" fill="none" stroke="${document.body.classList.contains('light')?'#fb923c':'#fb923c'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${o}" transform="rotate(-90 65 65)"/><text x="65" y="72" text-anchor="middle" fill="currentColor" font-size="22" font-weight="800">${Math.round(kc)}</text></svg><div><div class="n">${Math.max(0,Math.round(S.p.kcal-kc))}</div><div class="m">kcal restantes</div><div class="pillrow" style="margin-top:10px"><button class="chip" onclick="nutritionTarget()">Calcular objetivo</button></div></div></div>`
  + titleRow('Macros','Proteínas, carbohidratos y grasas')
  + `<div class="g2">${mb('Proteínas',s('p'),S.p.pr)}${mb('Carbohidratos',s('c'),S.p.ch)}${mb('Grasas',s('f'),S.p.fa)}<div class="macroCard"><div class="r sp"><div><div class="m">Agua</div><b>${S.w[t]||0} / ${S.p.water} ml</b></div><button onclick="S.w[td()]=(S.w[td()]||0)+250;sv();render()">+250 ml</button></div></div></div>`
  + `<div class="ctaRow"><button class="p" onclick="foodD()">Añadir comida</button><button onclick="cpy()">Copiar ayer</button></div>`
  + `<div class="pillrow"><button class="chip" onclick="favoriteFoods()">Favoritos</button><button class="chip" onclick="mealTemplates()">Plantillas</button></div>`
  + titleRow('Comidas de hoy','Lo que has registrado hasta ahora')
  + (f.length?f.map(x=>`<div class="history r sp"><span>${escapeText(x.n)}<small>${x.k} kcal · P ${x.p} · C ${x.c} · G ${x.f}</small></span><button class="d" onclick="delF(${S.f.indexOf(x)})">Borrar</button></div>`).join(''):emptyBox('Todavía no has añadido ninguna comida hoy.'));
};

Me=function(){
  return sectionHero('me','Perfil','Ajustes personales, copia de seguridad y privacidad')
   + FL.map(([k,l,t])=>`<label class="fieldLabel" for="f_${k}">${escapeText(l)}</label><input id="f_${k}" type="${t||'number'}" value="${escapeText(S.p[k])}">`).join('')
   + `<div style="height:12px"></div><button class="p" onclick="saveP()">Guardar cambios</button>`
   + titleRow('Tus datos','Todo se guarda solo en este dispositivo')
   + `<div class="profileActions"><button class="chip" onclick="exp()">Copia de seguridad</button><button class="chip" onclick="E('fi').click()">Restaurar</button><button class="chip" onclick="csv()">Exportar CSV</button></div>`
   + titleRow('Importación y privacidad','Herramientas avanzadas y protección local')
   + `<div class="profileActions"><button class="chip" onclick="E('csvfile').click()">Importar Hevy / Strong CSV</button><button class="chip" onclick="checkStorage()">Estado del almacenamiento</button><button class="chip" onclick="changePin()">Configurar PIN local</button><button class="chip" onclick="toggleTheme()">Cambiar tema</button></div><p class="m">El PIN es un bloqueo visual, no cifra los datos. No hay servidor ni sincronización.</p>`
   + titleRow('Fotos opcionales','Seguimiento visual de la evolución')
   + `<div class="profileActions"><button class="chip" onclick="S.p.photos=!S.p.photos;sv();render()">${S.p.photos?'Ocultar':'Activar'} fotos de evolución</button></div><p class="m">Desactivadas inicialmente. Ocultarlas no elimina las fotos guardadas.</p>`;
};

render();
function favoriteFoods(){sheet(`<h2>Favoritos</h2>${S.favorites.length?S.favorites.map((x,i)=>`<div class="r sp item"><span>${esc(x.n)}<small>${x.k} kcal · P ${x.p} C ${x.c} G ${x.f}</small></span><div class="r"><button onclick="favoriteAdd(${i})">Añadir</button><button class="d" onclick="S.favorites.splice(${i},1);sv();favoriteFoods()">×</button></div></div>`).join(''): '<p class="m">Aún no tienes favoritos. Puedes guardarlos desde “Añadir comida”.</p>'}`)}
function mealTemplates(){mealList()}
render();

/* V4.1: Harris–Benedict revisada (Roza y Shizgal, 1984). */
function hbEstimate(w,h,a,sex,activity,goal){
 const bmr=sex==='m'?88.362+13.397*w+4.799*h-5.677*a:447.593+9.247*w+3.098*h-4.330*a;
 const maintenance=bmr*activity;
 return {bmr:Math.round(bmr),maintenance:Math.round(maintenance),target:Math.round(maintenance+goal)};
}
const hbActivities=[[1.2,'Sedentario · poca actividad'],[1.375,'Ligero · 1–3 días/semana'],[1.55,'Moderado · 3–5 días/semana'],[1.725,'Alto · 6–7 días/semana'],[1.9,'Muy alto · actividad física intensa']];
let hbResult=null;
nutritionTarget=function(){
 const p=S.p.hb||{}, weight=p.weight??[...S.b].sort((a,b)=>a.d.localeCompare(b.d)).at(-1)?.v??'';
 hbResult=null;
 sheet(`<h2>Calculadora de calorías</h2><p class="m">Harris-Benedict revisada · Estimación para adultos</p><form id="hbForm" onsubmit="event.preventDefault();hbCalculate()" oninput="hbResult=null;E('hbOutput').innerHTML='';E('hbApply').hidden=true"><label class="fieldLabel" for="hbSex">Sexo (coeficiente de la fórmula)</label><select required id="hbSex"><option value="">Seleccionar</option><option value="m" ${p.sex==='m'?'selected':''}>Hombre</option><option value="f" ${p.sex==='f'?'selected':''}>Mujer</option></select><label class="fieldLabel" for="hbAge">Edad (años)</label><input id="hbAge" required type="number" min="18" max="100" value="${esc(p.age??'')}" placeholder="Ej. 25"><div class="g2"><div><label class="fieldLabel" for="hbWeight">Peso (kg)</label><input id="hbWeight" required type="number" min="30" max="350" step="0.1" inputmode="decimal" value="${esc(weight)}" placeholder="75"></div><div><label class="fieldLabel" for="hbHeight">Altura (cm)</label><input id="hbHeight" required type="number" min="100" max="250" step="0.1" value="${esc(p.height??'')}" placeholder="175"></div></div><label class="fieldLabel" for="hbActivity">Actividad física total (incluye trabajo y ejercicio)</label><select id="hbActivity">${hbActivities.map(([v,l])=>`<option value="${v}" ${v===(p.activity??1.2)?'selected':''}>${l}</option>`).join('')}</select><label class="fieldLabel" for="hbGoal">Objetivo</label><select id="hbGoal">${[[-250,'Definición · −250 kcal'],[0,'Mantenimiento'],[250,'Volumen · +250 kcal']].map(([v,l])=>`<option value="${v}" ${v===(p.goal??0)?'selected':''}>${l}</option>`).join('')}</select><button class="p" type="submit" style="margin-top:14px">Calcular calorías</button></form><div id="hbOutput" aria-live="polite"></div><button id="hbApply" class="p" hidden onclick="hbApply()">Aplicar objetivo de calorías</button><button class="chip" onclick="shut()" style="margin-top:10px">Cerrar</button><p class="m">Orientativo, no es una prescripción médica. No indicado para menores, embarazo, lactancia o necesidades clínicas especiales.</p>`);
};
function hbCalculate(){
 if(!E('hbForm').reportValidity())return;
 const p={weight:+E('hbWeight').value,height:+E('hbHeight').value,age:+E('hbAge').value,sex:E('hbSex').value,activity:+E('hbActivity').value,goal:+E('hbGoal').value};
 const r=hbEstimate(p.weight,p.height,p.age,p.sex,p.activity,p.goal);
 hbResult={p,r}; const safe=r.target>=1200;
 E('hbOutput').innerHTML=`<div class="c" style="border-left:4px solid #fb923c"><div class="m">Metabolismo basal (TMB)</div><b>${r.bmr} kcal/día</b><div class="m" style="margin-top:12px">Gasto diario estimado (mantenimiento)</div><b>${r.maintenance} kcal/día</b><div class="m" style="margin-top:16px">Tu objetivo diario estimado</div><div class="n" style="color:#fb923c">${r.target}</div><div class="m">kcal/día · ${p.goal===0?'Mantenimiento':p.goal>0?'Volumen':'Definición'}</div>${safe?'<p class="m">Al aplicar se actualizarán las calorías en Perfil y Nutrición. Tus macros actuales no cambiarán.</p>':'<p>Objetivo demasiado bajo para aplicarlo automáticamente. Consulta con un profesional.</p>'}</div>`;
 E('hbApply').hidden=!safe;
}
function hbApply(){
 if(!hbResult||hbResult.r.target<1200)return;
 S.p.hb=hbResult.p;S.p.kcal=hbResult.r.target;sv();shut();render();
}
const hbPreviousMe=Me;
Me=function(){return hbPreviousMe().replace('<label class="fieldLabel" for="f_kcal">',`<div class="c" style="border-left:4px solid #fb923c;margin-top:20px"><div class="m">Objetivo nutricional</div><div class="n">${Math.round(S.p.kcal)}</div><div class="m">kcal/día · ${S.p.hb?'Objetivo configurable':'Valor actual / manual'}</div><button class="p" style="background:#fb923c;margin-top:12px" onclick="nutritionTarget()">Calcular con Harris-Benedict</button><p class="m">Calcula tu gasto energético según tus datos o edita las calorías manualmente debajo.</p></div><label class="fieldLabel" for="f_kcal">`)};
render();
