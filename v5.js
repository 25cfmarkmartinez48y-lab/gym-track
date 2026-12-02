/* GYM TRACK V5 – rediseño de Inicio y Entrenar (compatible con gt2) */
(()=>{const s=document.createElement('style');s.textContent=`
body[data-tab=home]{--a:#ff4d8d}
h1{margin:12px 0 6px}
.hd{color:var(--m);font-size:14px;margin-top:0}.hd::first-letter{text-transform:uppercase}
.set.m{padding:0 10px}.set.m span{text-align:center}
.hcard{background:var(--s);border:1px solid #242424;border-radius:24px;padding:20px;margin:14px 0}
.hcard h2{font-size:26px;margin:2px 0 6px;letter-spacing:-.6px}
.cta{flex:1;background:#fff;color:#000;border-radius:16px;padding:15px;font-size:16px}
.light .cta{background:#111;color:#fff}
.rings{display:flex;align-items:center;gap:22px}.rings svg{flex:none}
.lg>div{margin:7px 0}.lg b{font-size:24px;letter-spacing:-.6px;display:block;line-height:1.1}.lg span{font-size:12px;color:var(--m)}
.wd{display:flex;justify-content:space-between;margin:6px 4px}
.dy{text-align:center;color:var(--m);font-size:12px}.dy i{display:block;width:34px;height:34px;border-radius:50%;margin-top:6px;background:var(--l)}
.dy.on i{background:var(--a)}.dy.hoy{color:var(--t)}.dy.hoy i{box-shadow:0 0 0 2px var(--bgc,#000),0 0 0 4px var(--a)}
.st{display:grid;grid-template-columns:1fr 1fr}.st>div+div{border-left:1px solid #242424;padding-left:18px}
.go{background:var(--a);color:#000;border-radius:14px;padding:12px 18px;flex:none}
.rowt{display:flex;justify-content:space-between;align-items:center}.hs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}.hs .chip{flex:none;margin:0}
.rt{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--s);border:1px solid #242424;border-radius:20px;padding:14px 16px;margin:10px 0}
.rt a{color:var(--m);font-size:13px;margin-right:14px;text-decoration:underline}.rt a.d2{color:#ff6b6b}
.wbar{position:sticky;top:0;z-index:5;background:#000d;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);margin:-20px -18px 8px;padding:calc(14px + env(safe-area-inset-top)) 18px 12px;display:flex;justify-content:space-between;align-items:center}
.light .wbar{background:#fffd}.wbar .n{font-size:32px}
.xc{background:var(--s);border:1px solid #242424;border-radius:22px;padding:16px;margin:12px 0}.xc h3{margin:0;font-size:19px}
.set{grid-template-columns:44px 1fr 1fr 52px}.sn{padding:11px 0;background:var(--l);color:var(--m)}
.add{width:100%;background:none;border:1px dashed #3a3a3a;color:var(--m);padding:13px;margin-top:8px}
.mi{display:block;width:100%;text-align:left;margin-top:8px;padding:15px}
`;document.head.appendChild(s)})();
const ring=(r,p,c)=>{const C=2*Math.PI*r;return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${c}" stroke-opacity=".2" stroke-width="11"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,Math.max(.002,p)))}" transform="rotate(-90 70 70)"/>`};
Home=function(){
 const w=wkD(),t=td(),ws=S.h.filter(h=>w.includes(h.d)),days=new Set(ws.map(h=>h.d)).size,vol=ws.reduce((a,h)=>a+h.vol,0),st=streak(),kc=Math.round(S.f.filter(x=>x.d==t).reduce((a,x)=>a+x.k,0)),
 ln=S.h.length?S.h[S.h.length-1].name:'',ix=S.r.findIndex(r=>r.n==ln),nx=S.r.length?S.r[(ix+1)%S.r.length]:null,prs=S.h.slice(-10).reverse().flatMap(h=>h.prs.map(p=>[p,h.d])).slice(0,3),
 hr=new Date().getHours(),a=S.a,P='#ff4d8d',Y='#ffd60a',C='#22d3ee';
 return `<div class="gt-brand" aria-label="GYM TRACK"><img src="gym-symbol.svg" alt="" width="34" height="34"><span>GYM <b>TRACK</b></span></div><div class="hd">${new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</div><h1>${hr<13?'Buenos días':hr<20?'Buenas tardes':'Buenas noches'}${S.p.name?', '+esc(S.p.name):''}</h1>
<div class="hcard"><div class="rings"><svg width="140" height="140" viewBox="0 0 140 140">${ring(60,days/S.p.goal,P)}${ring(46,st/7,Y)}${ring(32,kc/S.p.kcal,C)}</svg><div class="lg"><div><b style="color:${P}">${days}/${S.p.goal}</b><span>entrenos esta semana</span></div><div><b style="color:${Y}">${st}</b><span>días de racha</span></div><div><b style="color:${C}">${kc}</b><span>kcal de ${S.p.kcal} hoy</span></div></div></div></div>
<div class="hcard">${a?`<div class="m">Entreno en curso</div><h2>${esc(a.name)}</h2><div class="r" style="margin-top:14px"><button class="cta" onclick="go('train')">Continuar</button></div>`:`<div class="m">${nx?'Toca hoy':'Sin rutinas todavía'}</div><h2>${nx?esc(nx.n):'Entreno libre'}</h2>${nx?`<div class="m">${esc(nx.e.slice(0,4).join(', '))}${nx.e.length>4?'…':''}</div>`:''}<div class="r" style="margin-top:14px"><button class="cta" onclick="${nx?`startR(${S.r.indexOf(nx)})`:`startE('Entreno libre',[])`}">Empezar</button><button onclick="go('train')" style="padding:15px 18px">Rutinas</button></div>`}</div>
<div class="wd">${w.map((d,i)=>`<div class="dy ${S.h.some(h=>h.d==d)?'on':''} ${d==t?'hoy':''}"><span>${'LMXJVSD'[i]}</span><i></i></div>`).join('')}</div>
<div class="hcard st"><div><div class="n">${vol}</div><div class="m">kg esta semana</div></div><div><div class="n">${S.h.length}</div><div class="m">entrenos en total</div></div></div>
${Date.now()-S.bk>12096e5?`<div class="noteCard">Hace más de 14 días de tu última copia. <button class="chip" style="margin-left:8px" onclick="exp()">Hacer copia</button></div>`:''}
<div class="m" style="text-align:center;margin:26px 0 0">GYM TRACK v5.2</div>${prs.length?`<h2>Últimos récords</h2>${prs.map(([p,d])=>`<div class="r sp" style="padding:8px 0"><b>${esc(p)}</b><span class="m">${d}</span></div>`).join('')}`:''}`};
Tr=function(){return `<div style="height:34px"></div><h1>Entrenar</h1><button class="p" onclick="startE('Entreno libre',[])">Empezar entreno libre</button>
<div class="rowt"><h2>Mis rutinas</h2><button class="chip" onclick="routineEditor()">+ Nueva</button></div>
${S.r.length?S.r.map((r,i)=>`<div class="rt"><div><b>${esc(r.n)}</b><div class="m" style="margin:2px 0 6px">${r.e.length} ejercicios: ${esc(r.e.slice(0,3).join(', '))}${r.e.length>3?'…':''}</div><a onclick="routineEditor(${i})">Editar</a><a class="d2" onclick="delR(${i})">Borrar</a></div><button class="go" onclick="startR(${i})">Empezar</button></div>`).join(''):emptyBox('Aún no tienes rutinas. Crea una o importa un programa.')}
<h2>Programas listos</h2><div class="hs">${Object.keys(PRG).map(k=>`<button class="chip" onclick="impP('${k}')">${esc(k)}</button>`).join('')}</div>
<h2>Herramientas</h2><div class="g2"><button onclick="pick(null)">Ejercicios</button><button onclick="plates()">Discos</button></div>`};
Wo=function(){const a=S.a;return `<div class="wbar"><div><div class="m">${esc(a.name)}</div><div class="n" id="el">${fmt(Date.now()-a.t0)}</div></div><div class="r"><button onclick="wMenu()">⋯</button><button class="go" onclick="fin()">Terminar</button></div></div>
${a.ex.map((x,i)=>{const l=last(x.n);return `<section class="xc"><div class="r sp"><div><h3>${esc(x.n)}</h3><div class="m">${l?`Último ${l.w} kg × ${l.r}, sugerido ${l.sug} kg`:'Sin historial todavía'}</div></div><button class="chip" onclick="xMenu(${i})">⋯</button></div><div class="set m"><span>Serie</span><span>kg</span><span>Reps</span><span></span></div>${x.s.map((s,j)=>`<div class="set ${s.d?'ok':''}"><button class="sn" onclick="sMenu(${i},${j})">${{warm:'C',drop:'D',super:'S'}[s.type]||j+1}</button><input type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="${s.w||''}" onchange="upd(${i},${j},'w',this.value)"><input type="number" min="0" inputmode="numeric" placeholder="0" value="${s.r||''}" onchange="upd(${i},${j},'r',this.value)"><button class="k" onclick="chk(${i},${j})">✓</button></div>`).join('')}<button class="add" onclick="addS(${i})">+ Añadir serie</button></section>`}).join('')}
<button class="add" onclick="pick(addE)">+ Añadir ejercicio</button>`};
const mh=t=>`<h2 style="margin-top:0">${t}</h2>`;
function wMenu(){sheet(`${mh('Entreno')}<textarea placeholder="Notas del entreno" onchange="note(-1,this.value)">${esc(S.a.note)}</textarea><button class="mi" onclick="shut();saveR()">Guardar como rutina</button><button class="mi d" onclick="shut();cancel()">Descartar entreno</button>`)}
function xMenu(i){const x=S.a.ex[i];sheet(`${mh(esc(x.n))}<textarea placeholder="Notas del ejercicio" onchange="note(${i},this.value)">${esc(x.note)}</textarea><button class="mi" onclick="shut();substitute(${i})">Cambiar ejercicio</button><button class="mi" onclick="shut();plates(${x.s[0]?.w||0})">Calculadora de discos</button><button class="mi d" onclick="shut();rmE(${i})">Quitar ejercicio</button>`)}
function sMenu(i,j){const s=S.a.ex[i].s[j];sheet(`${mh('Serie '+(j+1))}<div class="m">Tipo</div><select onchange="meta(${i},${j},'type',this.value)">${[['normal','Normal'],['warm','Calentamiento (C)'],['drop','Dropset (D)'],['super','Superserie (S)']].map(([v,l])=>`<option value="${v}" ${(s.type||'normal')===v?'selected':''}>${l}</option>`).join('')}</select><div class="m" style="margin-top:12px">RIR (repeticiones en reserva)</div><select onchange="meta(${i},${j},'rir',this.value)"><option value="">Sin indicar</option>${[0,1,2,3,4,5].map(v=>`<option ${String(s.rir)===String(v)?'selected':''}>${v}</option>`).join('')}</select><button class="mi" onclick="shut();render()">Listo</button><button class="mi d" onclick="shut();removeSet(${i},${j})">Eliminar serie</button>`)}

render();
