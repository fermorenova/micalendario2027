{
const $=s=>document.querySelector(s), main=$('#main');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const ym=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}`;
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const addD=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x};
const monday=d=>addD(d,-((d.getDay()+6)%7));
const diff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const dim=m=>{const d=pd(m);return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()};
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const MS=MES.map(m=>m.slice(0,3));
const DS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'], DL=['L','M','M','J','V','S','D'];
const money=n=>'$'+Number(n||0).toLocaleString('es-EC',{maximumFractionDigits:2});
const pct=(a,b)=>b?Math.round(a/b*100):0;
const TODAY=new Date(), TK=ymd(TODAY);
const MCOL=['#0f4c5c','#ff6b4a','#d99a1e','#3a9a6e','#7a4e9e','#c2453a','#1f7a8c','#e0812f','#4f7d3a','#b0477a','#2d5f8f','#8a5a3c'];
const QL=['T1 · Ene–Mar','T2 · Abr–Jun','T3 · Jul–Sep','T4 · Oct–Dic'];
const fdate=k=>{const d=pd(k);return`${DS[(d.getDay()+6)%7]} ${d.getDate()} de ${MES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`};
const G=(o,p)=>String(p).split('.').reduce((a,k)=>a==null?a:a[k],o);
const SP=(o,p,v)=>{const ks=String(p).split('.');let a=o;for(let i=0;i<ks.length-1;i++){if(a[ks[i]]==null)a[ks[i]]=/^\d+$/.test(ks[i+1])?[]:{};a=a[ks[i]]}a[ks[ks.length-1]]=v};

const mkArea=()=>({obj:'',why:'',measure:'',q:['','','',''],steps:[],monthly:Array.from({length:12},()=>({p:'',n:''})),obst:[],reward:''});
const mkCont=()=>({n:'',a:'',e:'',t:'',b:''});
const mkMeet=()=>({tema:'',asis:'',fecha:'',hora:'',obj:'',pts:'',acu:'',steps:[]});
const mkCli=()=>({nom:'',con:'',cargo:'',correo:'',tel:'',ind:'',serv:'',fecha:'',estado:'',info:'',nec:'',todo:[],sf:'',sn:'',av:Array(12).fill('')});
const blankDay=()=>({h:[],water:0,energy:0,sleep:'',move:false,tasks:[],sym:[],note:''});

const seed=()=>{const w=ymd(monday(TODAY));return{
 sample:true,word:'',answer:'',goals:[],habits:[],
 months:{},weeks:{[w]:{intent:'',meals:{}}},period:[],symList:['Cansancio','Dolor de cabeza','Hinchazón','Antojos','Insomnio','Estrés'],
 health:[],groceries:[],stores:['Supermaxi','Mercado','Mi Comisariato'],gcats:['Frutas y verduras','Lácteos y huevos','Carnes y pescado','Despensa','Limpieza','Otros'],
 bcats:[{id:'c1',n:'Casa y servicios',lim:800},{id:'c2',n:'Súper',lim:400},{id:'c3',n:'Transporte',lim:200},{id:'c4',n:'Salud',lim:150},{id:'c5',n:'Gustitos',lim:150},{id:'c6',n:'Viajes',lim:300},{id:'c7',n:'Ahorro',lim:400}],
 budget:{},books:[],docs:[],projects:[],board:[]}};
const fill=s=>{const b=seed();for(const k in b)if(s[k]===undefined)s[k]=b[k];
 s.plan=Object.assign({mission:'',metas:Array.from({length:5},()=>({t:'',fecha:'',pct:0})),q:['','','',''],atras:'',atraer:''},s.plan||{});
 s.areas=s.areas||{};['trabajo','finanzas','personal','viajes'].forEach(a=>s.areas[a]=Object.assign(mkArea(),s.areas[a]||{}));
 s.areas.viajes.dest=s.areas.viajes.dest||[];
 s.salud=Object.assign({obj:'',why:'',citas:[]},s.salud||{});
 s.cal=s.cal||{};s.keys=s.keys||{};s.routines=s.routines||{am:[],pm:[]};
 s.fin=Object.assign({m:{},goal:'',goalAmt:'',debts:[]},s.fin||{});
 s.affs=s.affs||['Soy capaz de liderar con calma y claridad','Hoy elijo enfocarme en lo que sí puedo controlar','Merezco crecer y disfrutar el camino'].map(t=>({id:uid(),t}));
 s.ideas=s.ideas||[];s.logMonths=s.logMonths||[];return s};

let S,L={},CONT=[],MEET=[],CLI=[],VB=[];
const dirty=new Set();
const migrate=()=>{if(S.log){for(const k in S.log){const m=k.slice(0,7);(L[m]||(L[m]={}))[k]=S.log[k];if(!S.logMonths.includes(m))S.logMonths.push(m);dirty.add('log-'+m)}delete S.log;dirty.add('hub')}};
const sizeUp=()=>{while(CONT.length<50)CONT.push(mkCont());while(MEET.length<50)MEET.push(mkMeet());while(CLI.length<50)CLI.push(mkCli())};
try{const o=JSON.parse(localStorage.getItem('hubvida2'));if(o){S=o.S;L=o.L||{};CONT=o.CONT||[];MEET=o.MEET||[];CLI=o.CLI||[];VB=o.VB||[]}}catch(e){}
if(!S){try{S=JSON.parse(localStorage.getItem('hubvida'))}catch(e){}}
if(!S)S=seed();
S=fill(S);migrate();sizeUp();

const day=k=>{const m=k.slice(0,7);if(!L[m])L[m]={};if(!S.logMonths.includes(m)){S.logMonths.push(m);dirty.add('hub')}dirty.add('log-'+m);return L[m][k]||(L[m][k]=blankDay())};
const gday=k=>(L[k.slice(0,7)]||{})[k];

/* ---------- cursors ---------- */
const Y27=TK>='2027-01-01';
let cur={yr:2027,mon:Y27?ym(TODAY):'2027-01',mday:Y27?TK:'2027-01-01',dk:Y27?TK:'2027-01-01',hm:Y27?ym(TODAY):'2027-01',rw:ymd(monday(Y27?TODAY:pd('2027-01-01'))),gk:TK,fy:2027,cli:0,meet:0,cf:'Todos',cq:'',ctq:'',iq:'',
 week:ymd(monday(TODAY)),sym:ym(TODAY),symDay:TK,bm:ym(TODAY),book:null,proj:null,store:'Todos',hf:false,q:'',bq:''};

/* ---------- field helpers (data-r = root, data-p = path) ---------- */
const root=(r,c,k)=>r==='S'?S:r==='day'?(c?day(k||cur.dk):(gday(k||cur.dk)||{})):r==='cli'?CLI[cur.cli]:r==='meet'?MEET[cur.meet]:r==='cont'?CONT:r==='vb'?VB:S;
const docOf=(r,k)=>r==='day'?'log-'+(k||cur.dk).slice(0,7):({S:'hub',cli:'cli',meet:'meet',cont:'cont',vb:'vb'})[r];
const at=(r,p,k)=>`data-r="${r}" data-p="${esc(p)}"${k?` data-k="${k}"`:''}`;
const val=(r,p,k)=>G(root(r,false,k),p);
const inp=(r,p,ph='',type='text',k='',x='')=>`<input type="${type}" ${at(r,p,k)} value="${esc(val(r,p,k)??'')}" placeholder="${esc(ph)}" aria-label="${esc(ph||p)}" ${x}>`;
const ta=(r,p,ph='',k='',x='')=>`<textarea ${at(r,p,k)} placeholder="${esc(ph)}" aria-label="${esc(ph||p)}" ${x}>${esc(val(r,p,k)??'')}</textarea>`;
const ckb=(r,p,k='',l='Marcar')=>`<button class="ck" data-a="gtog" ${at(r,p,k)} aria-pressed="${!!val(r,p,k)}" aria-label="${l}"></button>`;
const delB=(r,p,id,k='')=>`<button class="x" data-a="gdel" ${at(r,p,k)} data-id="${id}" aria-label="Borrar">×</button>`;
const addF=(r,p,tpl,fields,btn='Agregar',k='')=>`<form class="row add" data-f="gadd" ${at(r,p,k)} data-tpl="${tpl}">${fields}<button class="ghost">${btn}</button></form>`;
const fi=(n,ph,type='text',req=1,x='')=>`<input type="${type}" name="${n}" placeholder="${esc(ph)}" aria-label="${esc(ph)}" ${req?'required':''} ${x}>`;
const vt=(t,a,extra='')=>`<div class="vt"><h2>${t}</h2>${extra}${a?`<button class="arr" data-a="${a}" data-n="-1" aria-label="Anterior">‹</button><button class="arr" data-a="${a}" data-n="1" aria-label="Siguiente">›</button>`:''}</div>`;
const TPL={step:f=>({id:uid(),t:f.t,d:false}),task:f=>({id:uid(),t:f.t,done:false}),obst:f=>({id:uid(),o:f.o,s:f.s}),dest:f=>({id:uid(),place:f.place,months:f.months,budget:f.budget,saved:''}),
 cita:f=>({id:uid(),esp:f.esp,fecha:f.fecha,st:'Por programar',ind:'',next:''}),key:f=>({id:uid(),d:+f.d,t:f.t}),fu:f=>({id:uid(),t:f.t,kind:f.kind,d:false}),
 item:f=>({id:uid(),t:f.t}),debt:f=>({id:uid(),t:f.t,amt:f.amt,due:f.due,paid:false}),mstep:f=>({id:uid(),t:f.t,resp:f.resp,fecha:f.fecha,d:false})};
const list=(r,p,k,txt='t',done='d')=>{const a=val(r,p,k)||[];return`<ul class="list">${a.map((it,i)=>`<li>${done?ckb(r,`${p}.${i}.${done}`,k):''}${inp(r,`${p}.${i}.${txt}`,'','text',k,'class="flat"')}${delB(r,p,it.id,k)}</li>`).join('')||'<li class="empty">Nada todavía.</li>'}</ul>`};
const R={};
/* ---------- Calendario anual ---------- */
const hasInfo=k=>{if(S.cal[k])return 1;const m=k.slice(0,7),d=+k.slice(8),K=S.keys[m];return K&&['fk','ent','cum','evt'].some(t=>(K[t]||[]).some(x=>x.d===d))};
const bdays=m=>CONT.filter(c=>c.b&&c.b.slice(5,7)===m.slice(5,7)&&(c.n||c.a)).map(c=>({d:+c.b.slice(8),t:`${c.n} ${c.a}`.trim()}));
R.cal=()=>{const y=cur.yr;return vt(`Calendario ${y}`,'mvYr')+`<p class="hint">Toca un día para abrir su mes. El punto coral marca los días con notas o fechas clave.</p><div class="yr">${MES.map((n,i)=>{const m=`${y}-${p2(i+1)}`,f=(pd(m).getDay()+6)%7,c=dim(m);let h=DL.map(x=>`<span class="h">${x}</span>`).join('')+'<span></span>'.repeat(f);
 for(let j=1;j<=c;j++){const k=`${m}-${p2(j)}`,wd=(f+j-1)%7;h+=`<button data-a="openMon" data-k="${k}" class="${hasInfo(k)?'has':''} ${k===TK?'today':''} ${wd>4?'we':''}">${j}</button>`}
 return`<section class="ym"><h3 style="background:${MCOL[i]}"><span>${n}</span><span>${p2(i+1)}</span></h3><div class="cal">${h}</div></section>`}).join('')}</div>`};

/* ---------- Visión y metas ---------- */
R.vision=()=>`${vt('Visión anual y metas 2027')}<div class="grid">
 <section class="card"><h3>Mi palabra del año</h3><p class="hint">Aparece arriba en todo tu hub.</p>${inp('S','word','Ej: Enfoque','text','','class="big"')}</section>
 <section class="card"><h3>Mi misión 2027 en una frase</h3><p class="hint">Lo que quiero que defina este año.</p>${ta('S','plan.mission','Ej: Liderar a mi equipo con claridad y crecer sin descuidar mi bienestar')}</section>
 <section class="card wide"><h3>Top 5 metas del año</h3><p class="hint">Con su fecha y cuánto llevas cumplido.</p><div class="metas">${S.plan.metas.map((m,i)=>`<div class="meta"><span class="num">${i+1}</span>${inp('S',`plan.metas.${i}.t`,'Meta '+(i+1))}<label class="sm">Fecha ${inp('S',`plan.metas.${i}.fecha`,'Fecha','date')}</label>
 <label class="sm">Cumplido <span class="out">${+m.pct||0}%</span><input type="range" min="0" max="100" step="5" ${at('S',`plan.metas.${i}.pct`)} value="${+m.pct||0}" aria-label="Porcentaje meta ${i+1}"></label><div class="bar"><i style="width:${+m.pct||0}%;background:var(--grn)"></i></div></div>`).join('')}</div></section>
 <section class="card wide"><h3>Mi año por trimestres</h3><p class="hint">Lo que tengo que hacer en cada trimestre.</p><div class="q4">${QL.map((q,i)=>`<div class="qb"><b>${q}</b>${ta('S',`plan.q.${i}`,'Qué tengo que hacer…')}</div>`).join('')}</div></section>
 <section class="card"><h3>Lo que dejo atrás</h3>${ta('S','plan.atras','Hábitos, miedos o pendientes que no me acompañan en 2027','','rows="5"')}</section>
 <section class="card"><h3>Lo que quiero atraer</h3>${ta('S','plan.atraer','Personas, oportunidades, experiencias…','','rows="5"')}</section></div>`;

/* ---------- Tablero de visión ---------- */
const AREAS=[['trabajo','Trabajo'],['finanzas','Finanzas'],['salud','Salud'],['personal','Vida personal'],['viajes','Viajes']];
const areaPct=a=>{const v=(S.areas[a]||{}).monthly||[];for(let i=11;i>=0;i--)if(v[i]&&v[i].p!=='')return+v[i].p;return 0};
R.vb=()=>`${vt('Mi tablero de visión')}<div class="grid">
 <section class="card wide"><div class="row"><p class="hint" style="margin:0">Sube imágenes de lo que quieres vivir en 2027 y escribe qué representa cada una.</p><label class="btn up">Subir imágenes<input type="file" accept="image/*" multiple id="vbup" hidden></label></div>
 <div class="vbg">${VB.map((v,i)=>`<figure><img src="${v.asset?'/_blob/'+esc(v.asset):(String(v.src||'').startsWith('data:image/')?v.src:'')}" alt="${esc(v.cap||'Imagen del tablero')}">${inp('vb',`${i}.cap`,'¿Qué representa?')}<button class="x del" data-a="dVb" data-id="${v.id}" aria-label="Quitar imagen">×</button></figure>`).join('')||'<p class="empty">Tu tablero está vacío. Empieza con 3 imágenes que te emocionen.</p>'}</div></section>
 <section class="card wide"><h3>Objetivos por área</h3><p class="hint">Tu objetivo principal en cada área. Toca el nombre para ver el plan completo.</p><div class="areas">${AREAS.map(([k,n],i)=>{const p=k==='salud'?'salud.obj':`areas.${k}.obj`,pc=k==='salud'?null:areaPct(k);
 return`<div class="ar" style="--c:${MCOL[i*2]}"><a href="#${k}">${n} ›</a>${ta('S',p,'Mi objetivo de '+n.toLowerCase(),'','rows="2"')}${pc===null?'':`<div class="lbl"><span>Progreso</span><span>${pc}%</span></div><div class="bar"><i style="width:${pc}%;background:var(--c)"></i></div>`}</div>`}).join('')}</div></section></div>`;

/* ---------- Plantilla de objetivo por área ---------- */
const areaView=(k,title,lead='')=>{const P=`areas.${k}`,a=S.areas[k],pc=areaPct(k);
 return`${vt(title)}<div class="grid">${lead}
 <section class="card wide hero"><h3>Objetivo principal</h3>${inp('S',P+'.obj','Escribe tu objetivo principal','text','','class="big"')}<div class="lbl"><span>Progreso actual</span><span>${pc}%</span></div><div class="bar"><i style="width:${pc}%"></i></div></section>
 <section class="card"><h3>¿Por qué es importante para mí?</h3>${ta('S',P+'.why','Lo que cambia en mi vida si lo logro','','rows="4"')}</section>
 <section class="card"><h3>¿Cómo lo voy a medir?</h3>${ta('S',P+'.measure','Ej: número, monto, frecuencia, fecha','','rows="4"')}</section>
 <section class="card wide"><h3>Por trimestre</h3><div class="q4">${QL.map((q,i)=>`<div class="qb"><b>${q}</b>${ta('S',`${P}.q.${i}`,'Qué haré…')}</div>`).join('')}</div></section>
 <section class="card"><h3>Pasos de acción</h3>${list('S',P+'.steps')}${addF('S',P+'.steps','step',fi('t','Nuevo paso'))}</section>
 <section class="card"><h3>Obstáculos y cómo superarlos</h3><ul class="list">${a.obst.map((o,i)=>`<li class="ob"><div>${inp('S',`${P}.obst.${i}.o`,'Obstáculo','text','','class="flat"')}<span class="arrow">→</span>${inp('S',`${P}.obst.${i}.s`,'Cómo lo supero','text','','class="flat"')}</div>${delB('S',P+'.obst',o.id)}</li>`).join('')||'<li class="empty">Anticipa lo que podría frenarte.</li>'}</ul>
 ${addF('S',P+'.obst','obst',fi('o','Obstáculo')+fi('s','Cómo lo supero'))}</section>
 <section class="card wide"><h3>Progreso mensual</h3><p class="hint">Anota tu porcentaje de avance y una nota corta cada mes.</p><div class="m12">${MS.map((m,i)=>{const v=+a.monthly[i].p||0;return`<div class="mb"><b>${m}</b><label class="sm">%${inp('S',`${P}.monthly.${i}.p`,'%','number','','min="0" max="100" data-rr="1"')}</label><div class="bar"><i style="width:${Math.min(100,v)}%"></i></div>${inp('S',`${P}.monthly.${i}.n`,'Nota','text','','class="flat"')}</div>`}).join('')}</div></section>
 <section class="card wide reward"><h3>Mi recompensa</h3>${ta('S',P+'.reward','Cómo voy a celebrar cuando lo logre','','rows="2"')}</section></div>`};
R.trabajo=()=>areaView('trabajo','Objetivo · Trabajo');
R.finanzas=()=>areaView('finanzas','Objetivo · Finanzas');
R.personal=()=>areaView('personal','Objetivo · Vida personal');
R.viajes=()=>{const d=S.areas.viajes.dest,tb=d.reduce((s,x)=>s+(+x.budget||0),0),ts=d.reduce((s,x)=>s+(+x.saved||0),0);
 return areaView('viajes','Objetivo · Viajes',`<section class="card wide"><h3>¿A dónde quiero ir en 2027?</h3><p class="hint">Destinos, meses y presupuesto que necesito.</p>
 <div class="scroll"><table class="stack"><thead><tr><th>Destino</th><th>Meses</th><th>Presupuesto</th><th>Ahorrado</th><th></th></tr></thead><tbody>${d.map((x,i)=>`<tr><td>${inp('S',`areas.viajes.dest.${i}.place`,'Destino')}</td><td>${inp('S',`areas.viajes.dest.${i}.months`,'Ej: julio')}</td><td>${inp('S',`areas.viajes.dest.${i}.budget`,'$','number','','data-rr="1"')}</td><td>${inp('S',`areas.viajes.dest.${i}.saved`,'$','number','','data-rr="1"')}</td><td>${delB('S','areas.viajes.dest',x.id)}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">Agrega tu primer destino.</td></tr>'}</tbody></table></div>
 <div class="stats" style="margin:12px 0"><div class="stat"><b>${money(tb)}</b><span>presupuesto total</span></div><div class="stat"><b>${money(ts)}</b><span>ahorrado</span></div><div class="stat"><b>${pct(ts,tb)}%</b><span>listo para viajar</span></div></div>
 ${addF('S','areas.viajes.dest','dest',fi('place','Destino')+fi('months','Meses')+fi('budget','Presupuesto $','number',0))}</section>`)};

/* ---------- Salud ---------- */
const CST=['Por programar','Programada','Asistí'];
R.salud=()=>{const c=S.salud.citas;return`${vt('Objetivo · Salud')}<div class="grid">
 <section class="card wide hero"><h3>Mi objetivo de salud</h3>${inp('S','salud.obj','Ej: hacerme todos mis chequeos y dormir 7 horas','text','','class="big"')}
 <div class="stats" style="margin-top:12px">${CST.map(s=>`<div class="stat"><b>${c.filter(x=>x.st===s).length}</b><span>${s.toLowerCase()}</span></div>`).join('')}</div><p class="note" style="margin-top:8px"><a href="#labs">Ver mis laboratorios ›</a></p></section>
 <section class="card wide"><h3>Mis citas del año</h3><p class="hint">Las que tengo que programar y a las que tengo que acudir, con lo que me indicaron y los siguientes pasos.</p>
 <div class="grid">${c.slice().map((x,i)=>`<div class="cita"><div class="row">${inp('S',`salud.citas.${i}.esp`,'Especialidad o médico')}<label class="sm" style="flex:0 1 170px">Fecha${inp('S',`salud.citas.${i}.fecha`,'Fecha','date')}</label>${delB('S','salud.citas',x.id)}</div>
 <div class="chips" style="margin:8px 0">${CST.map(s=>`<button class="chip" data-a="gset" ${at('S',`salud.citas.${i}.st`)} data-n="${s}" aria-pressed="${x.st===s}">${s}</button>`).join('')}</div>
 <label class="sm">Lo que me indicaron</label>${ta('S',`salud.citas.${i}.ind`,'Indicaciones, resultados, recetas','','rows="2"')}<label class="sm">Siguientes pasos</label>${ta('S',`salud.citas.${i}.next`,'Qué tengo que hacer después','','rows="2"')}</div>`).join('')||'<p class="empty">Agrega tus citas: chequeo general, dentista, ginecóloga, oftalmólogo…</p>'}</div>
 ${addF('S','salud.citas','cita',fi('esp','Especialidad o médico')+fi('fecha','Fecha','date',0),'Agregar cita')}</section></div>`};

/* ---------- Contactos ---------- */
R.contactos=()=>{const q=cur.ctq.toLowerCase();const up=CONT.filter(c=>c.b&&(c.n||c.a)).map(c=>{const t=pd(c.b);let n=new Date(TODAY.getFullYear(),t.getMonth(),t.getDate());if(ymd(n)<TK)n=new Date(TODAY.getFullYear()+1,t.getMonth(),t.getDate());return{c,n}}).sort((a,b)=>a.n-b.n).slice(0,5);
 const filled=CONT.filter(c=>c.n||c.a||c.e||c.t).length;
 return`${vt('Mis contactos')}<div class="grid"><section class="card"><h3>Próximos cumpleaños</h3><ul class="list">${up.map(({c,n})=>`<li><span class="t">${esc(c.n)} ${esc(c.a)}</span><span class="tag">${n.getDate()} ${MS[n.getMonth()].toLowerCase()}</span></li>`).join('')||'<li class="empty">Agrega cumpleaños para verlos aquí y en tu calendario.</li>'}</ul></section>
 <section class="card"><h3>${filled} de ${CONT.length} contactos</h3><p class="hint">Busca por nombre, correo o teléfono.</p><input type="text" data-s="ctq" value="${esc(cur.ctq)}" placeholder="Buscar contacto" aria-label="Buscar contacto"></section>
 <section class="card wide"><div class="scroll"><table class="stack ct"><thead><tr><th>#</th><th>Nombre</th><th>Apellido</th><th>Correo</th><th>Teléfono</th><th>Cumpleaños</th></tr></thead><tbody>${CONT.map((c,i)=>q&&!(c.n+' '+c.a+' '+c.e+' '+c.t).toLowerCase().includes(q)?'':`<tr><td>${i+1}</td><td>${inp('cont',`${i}.n`,'Nombre')}</td><td>${inp('cont',`${i}.a`,'Apellido')}</td><td>${inp('cont',`${i}.e`,'correo@…','email')}</td><td>${inp('cont',`${i}.t`,'Teléfono','tel')}</td><td>${inp('cont',`${i}.b`,'Cumpleaños','date')}</td></tr>`).join('')}</tbody></table></div>
 <button class="ghost" data-a="more" data-n="cont" style="margin-top:12px">Agregar 10 filas</button></section></div>`};

/* ---------- Mes ---------- */
const KT=[['fk','Fechas clave'],['ent','Entregas'],['cum','Cumpleaños'],['evt','Eventos importantes']];
R.mes=()=>{const m=cur.mon,d=pd(m),n=dim(m),f=(d.getDay()+6)%7,K=S.keys[m]||{},bd=bdays(m);if(cur.mday.slice(0,7)!==m)cur.mday=`${m}-01`;const sk=cur.mday;
 const marks=j=>KT.reduce((s,[t])=>s+(K[t]||[]).filter(x=>x.d===j).length,0)+bd.filter(b=>b.d===j).length;
 let g=DS.map(x=>`<span class="h">${x}</span>`).join('')+'<span></span>'.repeat(f);
 for(let j=1;j<=n;j++){const k=`${m}-${p2(j)}`,mk=marks(j);g+=`<button class="mc ${k===sk?'sel':''} ${k===TK?'today':''}" data-a="selDay" data-k="${k}"><b>${j}</b>${mk?`<i>${mk}</i>`:''}<span>${esc((S.cal[k]||'').slice(0,60))}</span></button>`}
 return`${vt(`${MES[d.getMonth()]} ${d.getFullYear()}`,'mvMon')}<div class="grid">
 <section class="card wide"><div class="mgrid">${g}</div><p class="note">Toca un día para escribir en él. El número coral indica fechas clave de ese día.</p></section>
 <section class="card wide"><div class="row"><h3>${fdate(sk)}</h3><button class="ghost" data-a="openDay" data-k="${sk}">Abrir mi día ›</button></div>${ta('S','cal.'+sk,'Qué pasa este día: reuniones, viajes, recordatorios…','','rows="3"')}</section>
 <section class="card wide"><h3>Fechas del mes</h3><div class="q4">${KT.map(([t,l])=>{const it=(K[t]||[]).slice().sort((a,b)=>a.d-b.d);
 return`<div class="qb"><b>${l}</b><ul class="list">${it.map(x=>`<li><span class="dd">${x.d}</span><span class="t">${esc(x.t)}</span>${delB('S',`keys.${m}.${t}`,x.id)}</li>`).join('')}${t==='cum'?bd.map(b=>`<li><span class="dd">${b.d}</span><span class="t">${esc(b.t)} <span class="note">· contacto</span></span></li>`).join(''):''}</ul>
 ${addF('S',`keys.${m}.${t}`,'key',fi('d','Día','number',1,`min="1" max="${n}" class="dn"`)+fi('t','Qué'),'+')}</div>`}).join('')}</div></section></div>`};

/* ---------- Día ---------- */
const HRS=[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21];
const hl=h=>h<12?`${h} am`:h===12?'12 pm':`${h-12} pm`;
R.dia=()=>{const k=cur.dk,l=gday(k)||{},tasks=l.tasks||[],fu=l.fu||[];
 return`${vt(fdate(k),'mvDk',`<input type="date" id="jump" value="${k}" aria-label="Ir a fecha" style="width:auto">`)}<div class="daygrid">
 <section class="card"><h3>Horario</h3><div class="hours">${HRS.map(h=>`<label><span>${hl(h)}</span>${inp('day',`hours.${h}`,'','text',k,'class="flat"')}</label>`).join('')}</div></section>
 <div class="dcol">
 <section class="card"><h3>Top 3 prioridades</h3><ul class="list">${[0,1,2].map(i=>`<li>${ckb('day',`topd.${i}`,k)}${inp('day',`top.${i}`,'Prioridad '+(i+1),'text',k,'class="flat"')}</li>`).join('')}</ul></section>
 <section class="card"><h3>To-do list</h3><ul class="list">${tasks.map((t,i)=>`<li>${ckb('day',`tasks.${i}.done`,k)}${inp('day',`tasks.${i}.t`,'','text',k,'class="flat"')}${delB('day','tasks',t.id,k)}</li>`).join('')||'<li class="empty">Sin tareas.</li>'}</ul>${addF('day','tasks','task',fi('t','Nueva tarea'),'Agregar',k)}</section>
 <section class="card"><h3>Follow-up de llamadas y mails</h3><ul class="list">${fu.map((t,i)=>`<li>${ckb('day',`fu.${i}.d`,k)}<span class="tag">${esc(t.kind)}</span>${inp('day',`fu.${i}.t`,'','text',k,'class="flat"')}${delB('day','fu',t.id,k)}</li>`).join('')||'<li class="empty">Nada pendiente.</li>'}</ul>
 ${addF('day','fu','fu',`<select name="kind" aria-label="Tipo" style="flex:0 0 110px"><option>Llamada</option><option>Mail</option></select>`+fi('t','A quién y sobre qué'),'+',k)}</section>
 </div>
 <section class="card"><h3>Notas y planning</h3>${ta('day','plan','Ideas, pendientes, preparación de reuniones…',k,'rows="7"')}</section>
 <section class="card"><h3>Hoy agradezco</h3>${[0,1,2].map(i=>inp('day',`grat.${i}`,`Agradezco… (${i+1})`,'text',k,'style="margin-bottom:8px"')).join('')}<label class="sm">Mi afirmación</label>${inp('day','aff','Ej: Soy capaz de lograr lo que me propongo','text',k)}</section>
 <section class="card"><h3>Hábitos y bienestar</h3><div class="chips">${S.habits.map(h=>`<button class="chip" data-a="tHab" data-k="${k}" data-id="${h.id}" aria-pressed="${(l.h||[]).includes(h.id)}">${esc(h.t)}</button>`).join('')||'<p class="empty">Define tus hábitos en <a href="#habitos">Hábitos</a>.</p>'}</div>
 <div class="lbl" style="margin-top:14px"><span>Agua</span><span>${l.water||0} de 8 vasos</span></div><div class="row"><button class="ghost" data-a="water" data-n="-1" aria-label="Menos agua">−</button><div class="bar" style="flex:1"><i style="width:${Math.min(100,(l.water||0)/8*100)}%;background:#3aa7c4"></i></div><button class="ghost" data-a="water" data-n="1" aria-label="Más agua">+</button></div>
 <div class="lbl" style="margin-top:12px"><span>Energía (1 a 5)</span></div><div class="chips">${[1,2,3,4,5].map(n=>`<button class="chip" data-a="energy" data-n="${n}" aria-pressed="${l.energy===n}">${n}</button>`).join('')}</div>
 <div class="row" style="margin-top:12px"><label class="sm">Horas de sueño${inp('day','sleep','Horas','number',k,'min="0" max="14" step="0.5"')}</label><button class="chip" data-a="move" aria-pressed="${!!l.move}" style="align-self:end">Me moví hoy</button></div></section></div>`};

/* ---------- Hábitos ---------- */
R.habitos=()=>{const m=cur.hm,n=dim(m),d=pd(m),lim=m===ym(TODAY)?TODAY.getDate():m<ym(TODAY)?n:0;
 const grp=g=>S.habits.filter(h=>h.goal===g).map(h=>`<span class="chip">${esc(h.t)} <button class="x" data-a="dHab" data-id="${h.id}" aria-label="Borrar hábito" style="width:24px;height:24px">×</button></span>`).join('');
 const hf=g=>`<form class="row add" data-f="addHab"><input type="hidden" name="g" value="${g}">${fi('t','Nuevo hábito para esto')}<button class="ghost">+</button></form>`;
 return`${vt('Mis hábitos')}<div class="grid">
 <section class="card wide"><h3>¿Qué quiero alcanzar en 2027?</h3><p class="hint">Escribe lo que quieres lograr y, debajo, los hábitos que te llevan ahí.</p>
 <div class="grid">${S.goals.map((g,i)=>`<div class="qb"><div class="row">${inp('S',`goals.${i}.t`,'Lo que quiero alcanzar','text','','class="flat" style="font-weight:700"')}<button class="x" data-a="dGoal" data-id="${g.id}" aria-label="Borrar">×</button></div><div class="chips" style="margin:8px 0">${grp(g.id)||'<span class="note">Sin hábitos aún.</span>'}</div>${hf(g.id)}</div>`).join('')}
 <div class="qb"><b>Hábitos sueltos</b><div class="chips" style="margin:8px 0">${grp('')||'<span class="note">Ninguno.</span>'}</div>${hf('')}</div></div>
 <form class="row add" data-f="addGoal" style="margin-top:14px">${fi('t','Ej: Correr mi primer 10K')}<button class="btn">Agregar lo que quiero alcanzar</button></form></section>
 <section class="card wide"><div class="vt" style="margin:0 0 6px"><h3 style="margin-right:auto">Mi progreso diario · ${MES[d.getMonth()]} ${d.getFullYear()}</h3><button class="arr" data-a="mvHm" data-n="-1" aria-label="Mes anterior">‹</button><button class="arr" data-a="mvHm" data-n="1" aria-label="Mes siguiente">›</button></div>
 <div class="scroll"><table class="hg"><thead><tr><th>Hábito</th>${Array.from({length:n},(_,j)=>`<th class="${`${m}-${p2(j+1)}`===TK?'tc':''}">${j+1}</th>`).join('')}<th>%</th></tr></thead><tbody>${S.habits.map(h=>{let c=0;const cells=Array.from({length:n},(_,j)=>{const k=`${m}-${p2(j+1)}`,on=((gday(k)||{}).h||[]).includes(h.id);if(on)c++;return`<td class="${k===TK?'tc':''}"><button class="hc" data-a="tHab" data-k="${k}" data-id="${h.id}" aria-pressed="${on}" aria-label="${esc(h.t)} día ${j+1}"></button></td>`}).join('');
 return`<tr><td>${esc(h.t)}</td>${cells}<td><b>${pct(c,lim)}%</b></td></tr>`}).join('')||`<tr><td colspan="${n+2}" class="empty">Agrega hábitos arriba.</td></tr>`}</tbody></table></div></section></div>`};

/* ---------- Rutinas ---------- */
R.rutinas=()=>{const w=cur.rw,a=pd(w),days=[0,1,2,3,4,5,6].map(i=>ymd(addD(a,i)));
 const rows=t=>S.routines[t].map(s=>`<tr><td>${esc(s.t)}</td>${days.map((k,i)=>`<td><button class="hc ${t}" data-a="tR" data-n="${t}" data-k="${k}" data-id="${s.id}" aria-pressed="${((gday(k)||{})[t]||[]).includes(s.id)}" aria-label="${esc(s.t)} ${DS[i]}"></button></td>`).join('')}</tr>`).join('');
 const tot=S.routines.am.length+S.routines.pm.length;
 return`${vt(`Rutinas · semana del ${a.getDate()} ${MS[a.getMonth()].toLowerCase()}`,'mvRw')}<div class="grid">
 <section class="card"><h3>Rutina de la mañana</h3>${list('S','routines.am','','t','')}${addF('S','routines.am','item',fi('t','Ej: tomar agua, estirar, revisar agenda'))}</section>
 <section class="card"><h3>Rutina de la noche</h3>${list('S','routines.pm','','t','')}${addF('S','routines.pm','item',fi('t','Ej: preparar ropa, leer, apagar pantallas'))}</section>
 <section class="card wide"><h3>Registro diario</h3><div class="scroll"><table class="hg rt"><thead><tr><th>Paso</th>${days.map((k,i)=>`<th class="${k===TK?'tc':''}">${DS[i]} ${pd(k).getDate()}</th>`).join('')}</tr></thead><tbody>
 ${S.routines.am.length?`<tr class="sec"><td colspan="8">Mañana</td></tr>${rows('am')}`:''}${S.routines.pm.length?`<tr class="sec"><td colspan="8">Noche</td></tr>${rows('pm')}`:''}
 ${tot?`<tr><td><b>Cumplido</b></td>${days.map(k=>{const l=gday(k)||{};return`<td><b>${pct((l.am||[]).length+(l.pm||[]).length,tot)}%</b></td>`}).join('')}</tr>`:'<tr><td colspan="8" class="empty">Define los pasos de tus rutinas arriba.</td></tr>'}</tbody></table></div></section>
 <section class="card"><h3>Lo que funcionó</h3>${ta('S',`weeks.${w}.worked`,'Qué me ayudó esta semana','','rows="4"')}</section>
 <section class="card"><h3>Mejorar la próxima semana</h3>${ta('S',`weeks.${w}.improve`,'Qué voy a ajustar','','rows="4"')}</section></div>`};

/* ---------- Mis finanzas ---------- */
R.fin=()=>{const y=cur.fy,F=S.fin,T={inc:0,fix:0,var:0,sav:0};
 const rows=MES.map((n,i)=>{const m=`${y}-${p2(i+1)}`,o=F.m[m]||{},b=(+o.inc||0)-(+o.fix||0)-(+o.var||0)-(+o.sav||0);['inc','fix','var','sav'].forEach(c=>T[c]+=+o[c]||0);
  return`<tr><td>${n}</td>${['inc','fix','var','sav'].map(c=>`<td>${inp('S',`fin.m.${m}.${c}`,'0','number','','step="any" data-rr="1"')}</td>`).join('')}<td class="num" style="color:${b<0?'var(--red)':'inherit'}">${o.inc?money(b):'–'}</td></tr>`}).join('');
 const bal=T.inc-T.fix-T.var-T.sav,goal=+F.goalAmt||0,pend=F.debts.filter(d=>!d.paid).reduce((s,d)=>s+(+d.amt||0),0);
 return`${vt(`Mis finanzas ${y}`,'mvFy')}<div class="grid">
 <section class="card wide"><div class="stats"><div class="stat"><b>${money(T.inc)}</b><span>ingresos del año</span></div><div class="stat"><b>${money(T.fix+T.var)}</b><span>gastos del año</span></div><div class="stat"><b>${money(T.sav)}</b><span>ahorrado</span></div><div class="stat"><b style="color:${bal<0?'var(--red)':'var(--grn)'}">${money(bal)}</b><span>balance libre</span></div><div class="stat"><b>${money(pend)}</b><span>deudas pendientes</span></div></div></section>
 <section class="card wide"><h3>Mes a mes</h3><p class="hint">Balance = ingresos − gastos fijos − gastos variables − ahorro.</p><div class="scroll"><table class="stack fin"><thead><tr><th>Mes</th><th>Ingresos</th><th>Gastos fijos</th><th>Gastos variables</th><th>Ahorro</th><th>Balance</th></tr></thead><tbody>${rows}
 <tr class="tot"><td>Total</td><td class="num">${money(T.inc)}</td><td class="num">${money(T.fix)}</td><td class="num">${money(T.var)}</td><td class="num">${money(T.sav)}</td><td class="num">${money(bal)}</td></tr></tbody></table></div></section>
 <section class="card"><h3>Mi meta financiera</h3>${inp('S','fin.goal','Ej: fondo de emergencia de 6 meses')}<label class="sm" style="margin-top:8px">Monto meta${inp('S','fin.goalAmt','$','number','','data-rr="1"')}</label>
 <div class="lbl"><span>${money(T.sav)} ahorrado</span><span>${pct(T.sav,goal)}%</span></div><div class="bar"><i style="width:${Math.min(100,pct(T.sav,goal))}%;background:var(--grn)"></i></div></section>
 <section class="card"><h3>Deudas o pagos pendientes</h3><ul class="list">${F.debts.map((d,i)=>`<li>${ckb('S',`fin.debts.${i}.paid`,'','Pagado')}<span class="t">${esc(d.t)}<br><span class="note">${d.due?'Vence '+esc(d.due):''}</span></span><b class="num">${money(d.amt)}</b>${delB('S','fin.debts',d.id)}</li>`).join('')||'<li class="empty">Sin pagos pendientes.</li>'}</ul>
 ${addF('S','fin.debts','debt',fi('t','Concepto')+fi('amt','Monto','number')+fi('due','Vence','date',0))}</section></div>`};

/* ---------- Gratitud ---------- */
R.gratitud=()=>{const k=cur.gk,l=gday(k)||{};const ent=[];Object.keys(L).sort().reverse().forEach(m=>Object.keys(L[m]).sort().reverse().forEach(d=>{const x=L[m][d];if((x.grat||[]).some(Boolean)||x.aff)ent.push([d,x])}));
 return`${vt(fdate(k),'mvGk')}<div class="grid">
 <section class="card"><h3>Afirmación de la mañana</h3>${inp('day','aff','Escribe o elige tu afirmación de hoy','text',k,'class="big"')}<p class="hint" style="margin-top:10px">Mis afirmaciones</p><div class="chips">${S.affs.map(a=>`<span class="chip"><button class="lnk" data-a="useAff" data-id="${a.id}">${esc(a.t)}</button><button class="x" data-a="gdel" ${at('S','affs')} data-id="${a.id}" aria-label="Borrar" style="width:24px;height:24px">×</button></span>`).join('')}</div>${addF('S','affs','item',fi('t','Nueva afirmación'))}</section>
 <section class="card"><h3>Hoy agradezco</h3>${[0,1,2].map(i=>inp('day',`grat.${i}`,`${i+1}.`,'text',k,'style="margin-bottom:8px"')).join('')}</section>
 <section class="card wide"><h3>Mi diario de gratitud</h3><ul class="list">${ent.slice(0,40).map(([d,x])=>`<li style="display:block"><b>${fdate(d)}</b>${x.aff?`<div class="note">“${esc(x.aff)}”</div>`:''}<div>${(x.grat||[]).filter(Boolean).map(esc).join(' · ')}</div></li>`).join('')||'<li class="empty">Tus días de gratitud aparecerán aquí.</li>'}</ul></section></div>`};

/* ---------- Ideas ---------- */
const IC=['#fff1b8','#ffd9cf','#d6f0e0','#dbeefa','#eadcf5'];
R.ideas=()=>{const q=cur.iq.toLowerCase();return`${vt('Ideas sueltas')}<div class="row" style="margin-bottom:14px"><input type="text" data-s="iq" value="${esc(cur.iq)}" placeholder="Buscar en mis notas" aria-label="Buscar notas"><button class="btn" data-a="newIdea">Nueva hoja</button></div>
 <div class="ideas">${S.ideas.map((x,i)=>q&&!(x.t+' '+x.body).toLowerCase().includes(q)?'':`<div class="idea" style="background:${IC[x.c%5]}">${inp('S',`ideas.${i}.t`,'Título','text','','class="flat" style="font-weight:700"')}${ta('S',`ideas.${i}.body`,'Escribe lo que quieras…','','rows="6"')}<div class="row"><span class="note">${esc(x.d||'')}</span>${delB('S','ideas',x.id)}</div></div>`).join('')||'<p class="empty">Toca “Nueva hoja” para anotar cualquier idea.</p>'}</div>`};

/* ---------- Reuniones ---------- */
R.reuniones=()=>{const i=cur.meet,M=MEET[i];
 return`${vt('Hojas de reuniones')}<div class="sheets">${MEET.map((m,j)=>`<button class="sh ${j===i?'sel':''} ${m.tema?'on':''}" data-a="openMeet" data-n="${j}" title="${esc(m.tema)}"><b>${j+1}</b><span>${esc(m.tema||'—')}</span></button>`).join('')}</div>
 <button class="ghost" data-a="more" data-n="meet" style="margin:10px 0 18px">Agregar 10 hojas</button>
 <section class="card sheet"><div class="vt" style="margin:0 0 12px"><h2 style="margin-right:auto">Reunión ${i+1}</h2><button class="arr" data-a="mvMeet" data-n="-1" aria-label="Hoja anterior">‹</button><button class="arr" data-a="mvMeet" data-n="1" aria-label="Hoja siguiente">›</button></div>
 <div class="fgrid"><label class="sm wide2">Tema${inp('meet','tema','Tema de la reunión','text','','data-rr="1"')}</label><label class="sm">Fecha${inp('meet','fecha','Fecha','date')}</label><label class="sm">Hora${inp('meet','hora','Hora','time')}</label><label class="sm wide2">Asistentes${inp('meet','asis','Nombres separados por coma')}</label></div>
 <label class="sm">Objetivo de la reunión</label>${ta('meet','obj','¿Para qué nos reunimos?','','rows="2"')}
 <div class="grid" style="margin-top:12px"><div><label class="sm">Puntos clave tratados</label>${ta('meet','pts','•','','rows="6"')}</div><div><label class="sm">Acuerdos</label>${ta('meet','acu','•','','rows="6"')}</div></div>
 <h3 style="margin:16px 0 6px">Próximos pasos</h3><div class="scroll"><table class="stack"><thead><tr><th>¿Hecho?</th><th>Acción</th><th>Responsable</th><th>Fecha máxima</th><th></th></tr></thead><tbody>${M.steps.map((s,j)=>`<tr><td>${ckb('meet',`steps.${j}.d`,'','Hecho')}</td><td>${inp('meet',`steps.${j}.t`,'Acción')}</td><td>${inp('meet',`steps.${j}.resp`,'Responsable')}</td><td>${inp('meet',`steps.${j}.fecha`,'Fecha','date')}</td><td>${delB('meet','steps',s.id)}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">Sin pasos todavía.</td></tr>'}</tbody></table></div>
 ${addF('meet','steps','mstep',fi('t','Acción')+fi('resp','Responsable')+fi('fecha','Fecha máx.','date',0))}</section>`};

/* ---------- Clientes ---------- */
const EST=[['Prospecto','#a8d8e2'],['En negociación','#ffd27a'],['Activo','#9fd8b8'],['Fidelizar','#d9c6ef'],['Recuperar','#ffb39f']];
const ecol=e=>(EST.find(x=>x[0]===e)||[0,'var(--soft)'])[1];
R.clientes=()=>{const i=cur.cli,C=CLI[i],f=cur.cf,q=cur.cq.toLowerCase();
 const show=CLI.map((c,j)=>[c,j]).filter(([c])=>(f==='Todos'||c.estado===f)&&(!q||(c.nom+' '+c.con+' '+c.ind+' '+c.serv).toLowerCase().includes(q)));
 return`${vt('Fichas de clientes')}<div class="stats" style="margin-bottom:14px">${EST.map(([e,c])=>`<div class="stat" style="border-left:6px solid ${c}"><b>${CLI.filter(x=>x.estado===e).length}</b><span>${e.toLowerCase()}</span></div>`).join('')}</div>
 <div class="row" style="margin-bottom:10px"><input type="text" data-s="cq" value="${esc(cur.cq)}" placeholder="Buscar cliente, industria o ruta" aria-label="Buscar cliente"><div class="chips" style="flex:3 1 380px">${['Todos',...EST.map(e=>e[0])].map(e=>`<button class="chip" data-a="cf" data-n="${e}" aria-pressed="${f===e}">${e}</button>`).join('')}</div></div>
 <div class="sheets cl">${show.map(([c,j])=>`<button class="sh ${j===i?'sel':''} ${c.nom?'on':''}" data-a="openCli" data-n="${j}" style="--e:${ecol(c.estado)}"><b>${j+1}</b><span>${esc(c.nom||'Ficha vacía')}</span></button>`).join('')||'<p class="empty">Ningún cliente con ese filtro.</p>'}</div>
 <button class="ghost" data-a="more" data-n="cli" style="margin:10px 0 18px">Agregar 10 fichas</button>
 <section class="card sheet" style="border-top:8px solid ${ecol(C.estado)}"><div class="vt" style="margin:0 0 12px"><h2 style="margin-right:auto">${esc(C.nom||'Ficha '+(i+1))}</h2><button class="arr" data-a="mvCli" data-n="-1" aria-label="Ficha anterior">‹</button><button class="arr" data-a="mvCli" data-n="1" aria-label="Ficha siguiente">›</button></div>
 <div class="chips" style="margin-bottom:14px">${EST.map(([e,c])=>`<button class="chip est" style="--e:${c}" data-a="gset" ${at('cli','estado')} data-n="${e}" aria-pressed="${C.estado===e}">${e}</button>`).join('')}</div>
 <div class="fgrid"><label class="sm wide2">Nombre del cliente${inp('cli','nom','Empresa','text','','data-rr="1"')}</label><label class="sm">Contacto${inp('cli','con','Persona de contacto')}</label><label class="sm">Cargo${inp('cli','cargo','Cargo')}</label>
 <label class="sm">Correo${inp('cli','correo','correo@empresa.com','email')}</label><label class="sm">Teléfono${inp('cli','tel','Teléfono','tel')}</label><label class="sm">Industria${inp('cli','ind','Ej: alimentos, retail')}</label><label class="sm">Servicio o ruta${inp('cli','serv','Ej: FCL Shanghai–GYE')}</label><label class="sm">Fecha${inp('cli','fecha','Fecha','date')}</label></div>
 <div class="q4" style="margin-top:14px"><div class="qb"><b>Información importante de la cuenta</b>${ta('cli','info','Volúmenes, temporadas, decisores, condiciones…','','rows="5"')}</div><div class="qb"><b>Necesidades de la cuenta</b>${ta('cli','nec','Qué busca, qué le duele, qué valora','','rows="5"')}</div>
 <div class="qb"><b>To-do list</b>${list('cli','todo','','t','done')}${addF('cli','todo','task',fi('t','Nueva tarea'),'+')}</div>
 <div class="qb"><b>Próximo seguimiento</b>${inp('cli','sf','Fecha','date')}${ta('cli','sn','Qué voy a tratar','','rows="3" style="margin-top:8px"')}</div></div>
 <h3 style="margin:18px 0 6px">Avance mensual 2027</h3><div class="m12">${MS.map((m,j)=>`<div class="mb"><b>${m}</b>${ta('cli',`av.${j}`,'Avance…','','rows="3"')}</div>`).join('')}</div></section>`};
R.periodo=()=>{const p=[...S.period].sort(),cy=[];for(let i=1;i<p.length;i++)cy.push(diff(p[i-1],p[i]));const l6=cy.slice(-6),avg=l6.length?l6.reduce((a,b)=>a+b,0)/l6.length:0;
 const last=p[p.length-1],nd=last&&avg?addD(pd(last),Math.round(avg)):null,dc=last?diff(last,TK)+1:null;const mn=cy.length?Math.min(...cy):0,mx=cy.length?Math.max(...cy):0;
 return vt('Mi periodo')+`<div class="grid">
 <section class="card"><h3>¿Te vino hoy?</h3><p class="hint">Anota el primer día de tu periodo; con eso calculo tus ciclos.</p><form class="row" data-f="addPer"><input type="date" name="d" value="${TK}" required><button class="btn">Me vino</button></form></section>
 <section class="card"><h3>Próximo periodo</h3>${nd?`<div class="stats"><div class="stat"><b>${nd.getDate()} ${MES[nd.getMonth()].slice(0,3).toLowerCase()}</b><span>en ${diff(TK,ymd(nd))} días (aprox.)</span></div><div class="stat"><b>Día ${dc}</b><span>de tu ciclo hoy</span></div></div><p class="note">Estimado con el promedio de tus últimos ${l6.length} ciclos. Es una guía, no una certeza.</p>`:'<p class="empty">Registra al menos dos periodos para estimar el siguiente.</p>'}</section>
 <section class="card wide"><h3>Mis números</h3><div class="stats"><div class="stat"><b>${avg?avg.toFixed(1):'–'}</b><span>días de ciclo promedio</span></div><div class="stat"><b>${cy.length?mn+'–'+mx:'–'}</b><span>ciclo más corto y más largo</span></div><div class="stat"><b>${p.length}</b><span>periodos registrados</span></div></div>
 <div class="pbars">${cy.slice(-12).map(c=>`<div style="height:${Math.min(100,c/40*100)}%;${Math.abs(c-avg)>4?'background:var(--coral)':''}"><span>${c}</span></div>`).join('')}</div>
 <p class="note">Coral: ciclos a más de 4 días de tu promedio. Si notas un cambio grande que se mantiene varios meses, coméntalo con tu ginecóloga.</p></section>
 <section class="card wide"><h3>Fechas registradas</h3><ul class="list">${p.slice().reverse().map(d=>`<li><span class="t">${pd(d).toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'})}</span><button class="x" data-a="dPer" data-k="${d}" aria-label="Borrar fecha">×</button></li>`).join('')||'<li class="empty">Sin registros todavía.</li>'}</ul></section></div>`};

R.sintomas=()=>{const k=cur.symDay,l=gday(k)||{sym:[],note:''},d=pd(cur.sym),m=cur.sym;const cnt={};let g=0,a=0,r=0;
 const LM=L[m]||{};Object.keys(LM).forEach(x=>{const s=LM[x].sym||[];if(!LM[x].symDone&&!s.length)return;s.forEach(y=>cnt[y]=(cnt[y]||0)+1);s.length===0?g++:s.length<3?a++:r++});
 const top=Object.entries(cnt).sort((x,y)=>y[1]-x[1]).slice(0,6),mx=top.length?top[0][1]:1,dd=pd(k);
 return vt('Mis síntomas')+`<div class="grid">
 <section class="card"><h3>${DS[(dd.getDay()+6)%7]} ${dd.getDate()} de ${MES[dd.getMonth()].toLowerCase()}</h3><p class="hint">Toca lo que sentiste. Sin síntomas, marca “Día tranquilo”.</p>
 <div class="chips">${S.symList.map(s=>`<button class="chip" data-a="tSym" data-n="${esc(s)}" aria-pressed="${(l.sym||[]).includes(s)}">${esc(s)}</button>`).join('')}<button class="chip" data-a="calm" aria-pressed="${!!l.symDone&&!(l.sym||[]).length}">Día tranquilo</button></div>
 <form class="row" data-f="addSym" style="margin-top:12px"><input type="text" name="t" placeholder="Nuevo síntoma" required><button class="ghost">Agregar</button></form>
 <label class="lbl">Notas del día</label><textarea data-s="symNote" placeholder="¿Algo que notaste? Comida, sueño, estrés…">${esc(l.symNote)}</textarea></section>
 <section class="card"><div class="vt" style="margin:0 0 10px"><h3 style="margin-right:auto">${MES[d.getMonth()]} ${d.getFullYear()}</h3><button class="arr" data-a="mvSym" data-n="-1" aria-label="Mes anterior">‹</button><button class="arr" data-a="mvSym" data-n="1" aria-label="Mes siguiente">›</button></div>
 ${miniCal(d,x=>{const q=gday(x);if(!q||(!q.symDone&&!(q.sym||[]).length))return'';const n=q.sym.length;return n===0?'g':n<3?'a':'r'},'symDay',k)}
 <div class="stats" style="margin-top:12px"><div class="stat"><b>${g}</b><span>días verdes</span></div><div class="stat"><b>${a}</b><span>días amarillos</span></div><div class="stat"><b>${r}</b><span>días rojos</span></div></div></section>
 <section class="card wide"><h3>Síntomas más frecuentes del mes</h3>${top.map(([n,c])=>`<div class="lbl"><span>${esc(n)}</span><span>${c} días</span></div><div class="bar"><i style="width:${c/mx*100}%;background:#9b6bb8"></i></div>`).join('')||'<p class="empty">Aún no hay síntomas este mes.</p>'}</section></div>`};

R.labs=()=>{const H=S.health.slice().sort((a,b)=>b.date.localeCompare(a.date));const latest={};H.forEach(h=>{if(!latest[h.name])latest[h.name]=h});const L=Object.values(latest);
 const inR=h=>h.min===''||h.max===''||(+h.val>=+h.min&&+h.val<=+h.max);const ok=L.filter(inR).length;const cats=[...new Set(L.map(h=>h.cat||'General'))];const show=L.filter(h=>!cur.hf||!inR(h));
 return vt("Mis laboratorios")+`<div class="grid">
 <section class="card"><h3>Resumen</h3><div class="stats"><div class="stat"><b>${ok}/${L.length}</b><span>pruebas en rango</span></div><div class="stat"><b>${H[0]?pd(H[0].date).toLocaleDateString('es-EC',{day:'numeric',month:'short'}):'–'}</b><span>último estudio</span></div><div class="stat"><b>${L.length-ok}</b><span>para platicar con tu médica</span></div></div><p class="note" style="margin-top:10px">Es un registro para revisarlo con tu médica; ella interpreta los resultados contigo.</p></section>
 <section class="card"><h3>Agregar resultado</h3><form data-f="addLab" class="row"><input type="text" name="name" placeholder="Prueba (ej: Hemoglobina)" required><input type="text" name="cat" placeholder="Grupo (ej: Biometría)"><input type="number" step="any" name="val" placeholder="Valor" required><input type="text" name="unit" placeholder="Unidad"><input type="number" step="any" name="min" placeholder="Mín. del lab"><input type="number" step="any" name="max" placeholder="Máx. del lab"><input type="date" name="date" value="${TK}" required><button class="btn">Guardar</button></form></section>
 <section class="card wide"><div class="row" style="margin-bottom:8px"><h3>Mis laboratorios</h3><button class="chip" data-a="hf" aria-pressed="${cur.hf}" style="flex:0 0 auto">Solo fuera de rango</button></div><p class="hint">La zona verde es el rango del laboratorio; el punto es tu último valor.</p>
 ${cats.map(c=>{const it=show.filter(h=>(h.cat||'General')===c);if(!it.length)return'';return`<h3 style="font-size:15px;margin:14px 0 4px">${esc(c)}</h3><div class="grid">${it.map(h=>{const has=h.min!==''&&h.max!=='';const lo=+h.min,hi=+h.max,span=(hi-lo)||1,a=lo-span*.5,b=hi+span*.5,pos=x=>Math.max(0,Math.min(100,(x-a)/(b-a)*100));const hist=H.filter(x=>x.name===h.name).length;
 return`<div class="stat"><div class="lbl" style="margin:0"><span>${esc(h.name)}</span><span style="white-space:nowrap;color:${inR(h)?'var(--grn)':'var(--red)'}">${esc(h.val)} ${esc(h.unit)}</span></div>${has?`<div class="rng"><div class="ok" style="left:${pos(lo)}%;width:${pos(hi)-pos(lo)}%"></div><div class="pt" style="left:${pos(+h.val)}%"></div></div><span class="note">Rango ${esc(h.min)}–${esc(h.max)} · ${hist} registro${hist>1?'s':''}</span>`:'<span class="note">Sin rango de referencia</span>'} <button class="x" data-a="dLab" data-id="${h.id}" aria-label="Borrar">×</button></div>`}).join('')}</div>`}).join('')||'<p class="empty">Agrega tu primer resultado arriba.</p>'}</section></div>`};

R.super=()=>{const st=cur.store,it=S.groceries.filter(g=>st==='Todos'||g.store===st);
 return vt('Lista de súper')+`<div class="chips" style="margin-bottom:14px">${['Todos',...S.stores].map(s=>`<button class="chip" data-a="store" data-n="${esc(s)}" aria-pressed="${st===s}">${esc(s)}</button>`).join('')}</div><div class="grid">
 <section class="card wide"><div class="row"><h3>Por comprar <span class="tag">${it.filter(g=>!g.done).length}</span></h3><button class="ghost" data-a="doneShop">Terminé de comprar</button></div><p class="hint">Marca cada cosa al echarla al carrito; al terminar se limpia la lista.</p>
 ${S.gcats.map(c=>{const x=it.filter(g=>g.cat===c);return x.length?`<h3 style="font-size:15px;margin-top:12px">${esc(c)}</h3><ul class="list">${x.map(g=>`<li class="${g.done?'done':''}"><button class="ck" data-a="tGro" data-id="${g.id}" aria-label="Marcar"></button><span class="t">${esc(g.t)}</span><span class="tag">${esc(g.store)}</span><button class="x" data-a="dGro" data-id="${g.id}" aria-label="Borrar">×</button></li>`).join('')}</ul>`:''}).join('')||'<p class="empty">Tu lista está vacía.</p>'}
 <form class="row" data-f="addGro" style="margin-top:14px"><input type="text" name="t" placeholder="Agregar producto" required><select name="cat" aria-label="Categoría">${S.gcats.map(c=>`<option>${esc(c)}</option>`).join('')}</select><select name="store" aria-label="Tienda">${S.stores.map(c=>`<option ${c===st?'selected':''}>${esc(c)}</option>`).join('')}</select><button class="btn">Agregar</button></form></section>
 <section class="card"><h3>Mis tiendas</h3><div class="chips">${S.stores.map(s=>`<span class="chip">${esc(s)} <button class="x" data-a="dStore" data-n="${esc(s)}" aria-label="Quitar tienda" style="width:24px;height:24px">×</button></span>`).join('')}</div><form class="row" data-f="addStore" style="margin-top:10px"><input type="text" name="t" placeholder="Nueva tienda" required><button class="ghost">Agregar</button></form></section></div>`};

R.menu=()=>{const w=cur.week,wk=S.weeks[w]||{meals:{}},a=pd(w),M=['Desayuno','Almuerzo','Merienda','Snack'];
 return vt(`Menú del ${a.getDate()} ${MES[a.getMonth()].slice(0,3).toLowerCase()} al ${addD(a,6).getDate()} ${MES[addD(a,6).getMonth()].slice(0,3).toLowerCase()}`,'mvWeek')+`<section class="card"><h3>Mi menú de la semana</h3><p class="hint">Decide una vez, no todos los días.</p><div class="scroll"><div class="meal"><span></span>${M.map(m=>`<span class="hd">${m}</span>`).join('')}
 ${[0,1,2,3,4,5,6].map(i=>`<span class="dn">${DS[i]} ${addD(a,i).getDate()}</span>`+M.map((m,j)=>`<textarea data-s="meal" data-k="${i}-${j}" aria-label="${DS[i]} ${m}">${esc((wk.meals||{})[i+'-'+j])}</textarea>`).join('')).join('')}</div></div></section>`};

R.presupuesto=()=>{const m=cur.bm,d=pd(m),B=S.budget[m]||{inc:'',exp:[]},sp={};S.bcats.forEach(c=>sp[c.id]=0);B.exp.forEach(e=>sp[e.cat]=(sp[e.cat]||0)+ +e.amt);
 const tot=B.exp.reduce((a,e)=>a+ +e.amt,0),plan=S.bcats.reduce((a,c)=>a+ +c.lim,0),left=(+B.inc||0)-tot;let acc=0;
 const cg=tot?S.bcats.map((c,i)=>{const s=acc/tot*100;acc+=sp[c.id];return`${MCOL[i%12]} ${s}% ${acc/tot*100}%`}).join(','):'var(--soft) 0 100%';
 return vt(`Presupuesto · ${MES[d.getMonth()]} ${d.getFullYear()}`,'mvBud')+`<div class="grid">
 <section class="card wide"><div class="row" style="align-items:center;gap:20px"><div class="donut" style="background:conic-gradient(${cg});flex:none"><div><span>gastado<b>${money(tot)}</b></span></div></div>
 <div style="flex:1 1 260px"><span class="note">Te queda este mes</span><div style="font:800 clamp(30px,5vw,44px) Outfit;color:${left<0?'var(--red)':'var(--grn)'}">${money(left)}</div>
 <div class="row" style="margin-top:8px"><label>Ingresos del mes<input type="number" min="0" step="any" data-s="inc" value="${esc(B.inc)}" placeholder="0"></label><div class="stat"><b>${money(plan)}</b><span>planeado</span></div></div></div></div></section>
 <section class="card wide"><h3>Mis categorías</h3><p class="hint">Ponle un límite a cada una y mira cómo se llena la barra.</p><div class="grid">${S.bcats.map((c,i)=>{const p=pct(sp[c.id],+c.lim);return`<div class="stat"><div class="lbl" style="margin-top:0"><span>${esc(c.n)}</span><button class="x" data-a="dCat" data-id="${c.id}" aria-label="Borrar categoría" style="height:24px">×</button></div><div class="bar"><i style="width:${Math.min(100,p)}%;background:${p>100?'var(--red)':MCOL[i%12]}"></i></div><div class="row" style="margin-top:8px;font-size:14px"><span>${money(sp[c.id])} de</span><input type="number" min="0" data-s="lim" data-id="${c.id}" value="${esc(c.lim)}" aria-label="Límite ${esc(c.n)}" style="min-height:36px;padding:4px 8px"></div></div>`}).join('')}</div>
 <form class="row" data-f="addCat" style="margin-top:12px"><input type="text" name="n" placeholder="Nueva categoría" required><input type="number" name="l" min="0" placeholder="Límite"><button class="ghost">Agregar</button></form></section>
 <section class="card"><h3>Registrar gasto</h3><form data-f="addExp" class="row"><input type="text" name="desc" placeholder="Descripción" required><input type="number" name="amt" min="0" step="any" placeholder="Monto" required><select name="cat" aria-label="Categoría">${S.bcats.map(c=>`<option value="${c.id}">${esc(c.n)}</option>`).join('')}</select><input type="date" name="date" value="${m===ym(TODAY)?TK:m+'-01'}"><button class="btn">Guardar</button></form></section>
 <section class="card"><h3>Gastos del mes</h3><ul class="list">${B.exp.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(e=>`<li><span class="t">${esc(e.desc)}<br><span class="note">${esc((S.bcats.find(c=>c.id===e.cat)||{}).n||'')} · ${esc(e.date.slice(8))}/${esc(e.date.slice(5,7))}</span></span><b style="white-space:nowrap">${money(e.amt)}</b><button class="x" data-a="dExp" data-id="${e.id}" aria-label="Borrar gasto">×</button></li>`).join('')||'<li class="empty">Sin gastos registrados.</li>'}</ul></section></div>`};

const BS=['Leyendo','Leído','Quiero leerlo'];
R.biblioteca=()=>{const q=cur.bq.toLowerCase(),f=cur.bf||'Todos',bs=S.books.filter(b=>(f==='Todos'||b.st===f)&&(!q||(b.t+b.a).toLowerCase().includes(q)));const rv=S.books.filter(b=>b.rev),rt=S.books.filter(b=>b.r),y=String(TODAY.getFullYear());const B=S.books.find(b=>b.id===cur.book);
 return vt('Mi biblioteca')+`<div class="grid">
 <section class="card wide"><div class="stats"><div class="stat"><b>${S.books.length}</b><span>libros en tu repisa</span></div>${BS.map(s=>`<div class="stat"><b>${S.books.filter(b=>b.st===s).length}</b><span>${s.toLowerCase()}</span></div>`).join('')}<div class="stat"><b>${rv.length}</b><span>reseñas escritas</span></div><div class="stat"><b>${rt.length?(rt.reduce((a,b)=>a+b.r,0)/rt.length).toFixed(1):'–'}</b><span>calificación promedio</span></div><div class="stat"><b>${S.books.filter(b=>b.st==='Leído'&&(b.fin||'').startsWith(y)).length}</b><span>terminados en ${y}</span></div></div></section>
 <section class="card wide"><div class="row"><input type="text" data-s="bq" value="${esc(cur.bq)}" placeholder="Buscar un libro o autora" aria-label="Buscar"><div class="chips" style="flex:2 1 300px">${['Todos',...BS].map(s=>`<button class="chip" data-a="bf" data-n="${s}" aria-pressed="${f===s}">${s}</button>`).join('')}</div></div>
 <div class="shelf" style="margin-top:14px">${bs.map((b,i)=>`<button class="spine" data-a="book" data-id="${b.id}" style="background:${MCOL[(S.books.indexOf(b))%12]};height:${150+(b.t.length*7%50)}px" title="${esc(b.t)}">${esc(b.t)}</button>`).join('')||'<p class="empty" style="align-self:center">Tu repisa está esperando su primer libro.</p>'}</div><p class="note">Toca un libro para hacer su reseña.</p>
 ${B?`<div class="card" style="margin-top:14px;background:var(--soft)"><div class="row"><h3>${esc(B.t)}</h3><button class="x" data-a="book" data-id="" aria-label="Cerrar" style="flex:0 0 auto">×</button></div><p class="hint">${esc(B.a)}</p>
 <div class="chips">${BS.map(s=>`<button class="chip" data-a="bst" data-n="${s}" aria-pressed="${B.st===s}">${s}</button>`).join('')}</div>
 <div class="stars" style="margin-top:8px" aria-label="Calificación">${[1,2,3,4,5].map(n=>`<button data-a="brt" data-n="${n}" aria-label="${n} estrellas">${n<=B.r?'★':'☆'}</button>`).join('')}</div>
 <label class="lbl">Lo que me llevo</label><textarea data-s="brev">${esc(B.rev)}</textarea><label class="lbl">Mi frase favorita</label><input type="text" data-s="bq2" value="${esc(B.q)}">
 <div class="row" style="margin-top:10px"><label>Lo terminé el<input type="date" data-s="bfin" value="${esc(B.fin||'')}"></label><button class="ghost" data-a="dBook" style="align-self:end">Quitar de la repisa</button></div></div>`:''}
 <form class="row" data-f="addBook" style="margin-top:14px"><input type="text" name="t" placeholder="Título" required><input type="text" name="a" placeholder="Autor/a"><select name="st" aria-label="Estado">${BS.map(s=>`<option>${s}</option>`).join('')}</select><button class="btn">Agregar libro</button></form></section></div>`};

R.docs=()=>{const q=cur.q.toLowerCase(),cats=[...new Set(['Familia','Casa','Salud','Auto','Finanzas','Trabajo',...S.docs.map(d=>d.cat)])],ds=S.docs.filter(d=>!q||(d.t+d.cat).toLowerCase().includes(q));
 return vt('Mis documentos')+`<div class="grid"><section class="card wide"><p class="hint">Enlaces directos a tus archivos (Drive, OneDrive…). Se abren en una pestaña nueva con tu cuenta.</p><input type="text" data-s="q" value="${esc(cur.q)}" placeholder="Buscar: pasaporte, seguro, contrato…" aria-label="Buscar documento">
 <form class="row" data-f="addDoc" style="margin-top:12px"><input type="text" name="t" placeholder="Nombre" required><input type="url" name="u" placeholder="https://…" required><select name="cat" aria-label="Categoría">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select><button class="btn">Agregar enlace</button></form></section>
 ${cats.map(c=>{const x=ds.filter(d=>d.cat===c);return x.length?`<section class="card"><h3>${esc(c)} <span class="tag">${x.length}</span></h3><ul class="list">${x.map(d=>`<li><span class="t">${/^https:\/\//.test(d.u)?`<a href="${esc(d.u)}" target="_blank" rel="noopener" style="color:inherit">${esc(d.t)}</a>`:esc(d.t)}</span><button class="x" data-a="dDoc" data-id="${d.id}" aria-label="Borrar">×</button></li>`).join('')}</ul></section>`:''}).join('')||'<p class="empty">Aún no hay enlaces.</p>'}</div>`};

R.proyectos=()=>{if(!S.projects.find(p=>p.id===cur.proj))cur.proj=(S.projects[0]||{}).id;const P=S.projects.find(p=>p.id===cur.proj);
 const all=P?P.ph.flatMap(f=>f.t):[],p=pct(all.filter(t=>t.d).length,all.length);
 return vt('Mis proyectos')+`<div class="chips" style="margin-bottom:14px">${S.projects.map(x=>`<button class="chip" data-a="proj" data-id="${x.id}" aria-pressed="${x.id===cur.proj}">${esc(x.name||'Sin nombre')}</button>`).join('')}<button class="chip" data-a="addProj">+ Nuevo proyecto</button></div>
 ${P?`<div class="grid"><section class="card wide"><input type="text" data-s="pname" value="${esc(P.name)}" placeholder="Nombre del proyecto" style="font:700 20px Outfit"><label class="lbl">¿Para qué lo hago?</label><textarea data-s="pwhy" style="min-height:60px">${esc(P.why)}</textarea>
 <div class="row" style="margin-top:10px"><label>Empieza<input type="date" data-s="pstart" value="${esc(P.start)}"></label><label>Termina<input type="date" data-s="pend" value="${esc(P.end)}"></label><div class="stat" style="flex:0 0 130px"><b>${p}%</b><span>listo</span></div></div><div class="bar" style="margin-top:12px"><i style="width:${p}%"></i></div></section>
 ${P.ph.map((f,i)=>`<section class="card"><h3>${i+1}. ${esc(f.n)} <span class="tag">${f.t.filter(t=>t.d).length}/${f.t.length}</span></h3><ul class="list">${f.t.map(t=>`<li class="${t.d?'done':''}"><button class="ck" data-a="tPT" data-n="${i}" data-id="${t.id}" aria-label="Marcar"></button><span class="t">${esc(t.t)}</span><button class="x" data-a="dPT" data-n="${i}" data-id="${t.id}" aria-label="Borrar">×</button></li>`).join('')}</ul><form class="row" data-f="addPT" data-n="${i}" style="margin-top:8px"><input type="text" name="t" placeholder="Nueva tarea" required><button class="ghost">+</button></form></section>`).join('')}
 <section class="card wide"><button class="ghost" data-a="dProj">Borrar este proyecto</button></section></div>`:'<p class="empty">Crea tu primer proyecto.</p>'}`};

const COLS=['Ideas','En proceso','Esperando respuesta','Listo'];
R.tablero=()=>vt('Tablero de pendientes')+`<form class="row" data-f="addCard" style="margin-bottom:14px"><input type="text" name="t" placeholder="Captura rápida: escribe la idea antes de que se te olvide" required><button class="btn">Guardar</button></form>
 <div class="kan">${COLS.map((c,i)=>{const x=S.board.filter(b=>b.col===i);return`<section class="col"><h3>${c} <span class="tag">${x.length}</span></h3>${x.map(b=>`<div class="kc">${esc(b.t)}<div class="row">${i>0?`<button class="ghost" data-a="mvCard" data-id="${b.id}" data-n="-1" aria-label="Mover a la izquierda">‹</button>`:''}${i<3?`<button class="ghost" data-a="mvCard" data-id="${b.id}" data-n="1" aria-label="Mover a la derecha">›</button>`:''}<button class="x" data-a="dCard" data-id="${b.id}" aria-label="Borrar" style="margin-left:auto">×</button></div></div>`).join('')||'<p class="empty">Nada aquí todavía.</p>'}</section>`}).join('')}</div>`;

const miniCal=(d,cls,act,sel)=>{const f=new Date(d.getFullYear(),d.getMonth(),1),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),off=(f.getDay()+6)%7;let h=DL.map(x=>`<span class="h">${x}</span>`).join('')+'<span></span>'.repeat(off);
 for(let i=1;i<=n;i++){const k=ymd(new Date(d.getFullYear(),d.getMonth(),i));h+=`<button class="${cls(k)} ${k===TK?'today':''} ${k===sel?'sel':''}" data-a="${act}" data-k="${k}">${i}</button>`}return`<div class="cal">${h}</div>`};

const V=[['Mi 2027',[['cal','Calendario 2027'],['vision','Visión y metas'],['vb','Tablero de visión']]],
 ['Objetivos',[['trabajo','Trabajo'],['finanzas','Finanzas'],['salud','Salud'],['personal','Vida personal'],['viajes','Viajes']]],
 ['Agenda',[['mes','Mes'],['dia','Día'],['habitos','Hábitos'],['rutinas','Rutinas']]],
 ['Mi espacio',[['fin','Mis finanzas'],['gratitud','Gratitud'],['ideas','Ideas sueltas'],['contactos','Contactos']]],
 ['Trabajo',[['reuniones','Reuniones'],['clientes','Clientes'],['proyectos','Proyectos'],['tablero','Pendientes']]],
 ['Bienestar y casa',[['periodo','Mi periodo'],['sintomas','Síntomas'],['labs','Laboratorios'],['super','Súper'],['menu','Menú semanal'],['presupuesto','Presupuesto'],['biblioteca','Biblioteca'],['docs','Documentos']]]];
const GC=['#ffb39f','#ffd27a','#9fd8b8','#a8d8e2','#d9c6ef','#f5c6d8'];

const mv=(k,n,unit)=>{if(unit==='d')return ymd(addD(pd(k),n));const d=pd(k);d.setMonth(d.getMonth()+n);return ym(d)};
const goto=v=>{if(location.hash==='#'+v)render();else location.hash=v;scrollTo(0,0);return 'NAV'};
const A={
 mvYr:n=>cur.yr+=+n,mvMon:n=>cur.mon=mv(cur.mon,n),mvDk:n=>cur.dk=mv(cur.dk,n,'d'),mvHm:n=>cur.hm=mv(cur.hm,n),mvRw:n=>cur.rw=mv(cur.rw,7*n,'d'),mvFy:n=>cur.fy+=+n,mvGk:n=>cur.gk=mv(cur.gk,n,'d'),
 mvMeet:n=>cur.meet=(cur.meet+ +n+MEET.length)%MEET.length,mvCli:n=>cur.cli=(cur.cli+ +n+CLI.length)%CLI.length,
 openMon:(n,id,k)=>{cur.mon=k.slice(0,7);cur.mday=k;return goto('mes')},selDay:(n,id,k)=>cur.mday=k,openDay:(n,id,k)=>{cur.dk=k;return goto('dia')},
 openMeet:n=>{cur.meet=+n;setTimeout(()=>$('.sheet')?.scrollIntoView({behavior:'smooth'}),30)},openCli:n=>{cur.cli=+n;setTimeout(()=>$('.sheet')?.scrollIntoView({behavior:'smooth'}),30)},cf:n=>cur.cf=n,
 more:n=>{const a=n==='cont'?CONT:n==='meet'?MEET:CLI,mk=n==='cont'?mkCont:n==='meet'?mkMeet:mkCli;for(let i=0;i<10;i++)a.push(mk());save(n)},
 gtog:(n,id,k,el)=>{const r=el.dataset.r,o=root(r,1,k);SP(o,el.dataset.p,!G(o,el.dataset.p));save(docOf(r,k))},
 gset:(n,id,k,el)=>{const r=el.dataset.r,o=root(r,1,k);SP(o,el.dataset.p,G(o,el.dataset.p)===n?'':n);save(docOf(r,k))},
 gdel:(n,id,k,el)=>{const r=el.dataset.r,o=root(r,1,k);SP(o,el.dataset.p,(G(o,el.dataset.p)||[]).filter(x=>x.id!==id));save(docOf(r,k))},
 tHab:(n,id,k)=>{const l=day(k||cur.dk);l.h=l.h||[];l.h=l.h.includes(id)?l.h.filter(x=>x!==id):[...l.h,id];save()},
 tR:(n,id,k)=>{const l=day(k);l[n]=l[n]||[];l[n]=l[n].includes(id)?l[n].filter(x=>x!==id):[...l[n],id];save()},
 water:n=>{const l=day(cur.dk);l.water=Math.max(0,(l.water||0)+ +n);save()},energy:n=>{const l=day(cur.dk);l.energy=l.energy===+n?0:+n;save()},move:()=>{const l=day(cur.dk);l.move=!l.move;save()},
 useAff:(n,id)=>{day(cur.gk).aff=(S.affs.find(a=>a.id===id)||{}).t||'';save()},
 newIdea:()=>{S.ideas.unshift({id:uid(),t:'',body:'',c:S.ideas.length%5,d:fdate(TK)});save('hub')},
 dVb:(n,id)=>{const v=VB.find(x=>x.id===id);if(v&&v.asset&&assets)assets.delete(v.asset).catch(()=>{});VB=VB.filter(x=>x.id!==id);save('vb')},
 dGoal:(n,id)=>{S.goals=S.goals.filter(g=>g.id!==id);S.habits.forEach(h=>{if(h.goal===id)h.goal=''});save('hub')},dHab:(n,id)=>{S.habits=S.habits.filter(h=>h.id!==id);save('hub')},
 dPer:(n,id,k)=>S.period=S.period.filter(d=>d!==k),
 tSym:n=>{const l=day(cur.symDay);l.sym=l.sym||[];l.sym=l.sym.includes(n)?l.sym.filter(x=>x!==n):[...l.sym,n];l.symDone=true},calm:()=>{const l=day(cur.symDay);l.sym=[];l.symDone=!l.symDone},symDay:(n,id,k)=>cur.symDay=k,
 mvSym:n=>cur.sym=mv(cur.sym,n),mvBud:n=>cur.bm=mv(cur.bm,n),mvWeek:n=>cur.week=mv(cur.week,7*n,'d'),
 hf:()=>cur.hf=!cur.hf,dLab:(n,id)=>S.health=S.health.filter(h=>h.id!==id),
 store:n=>cur.store=n,tGro:(n,id)=>{const g=S.groceries.find(x=>x.id===id);g.done=!g.done},dGro:(n,id)=>S.groceries=S.groceries.filter(x=>x.id!==id),doneShop:()=>S.groceries=S.groceries.filter(g=>!g.done),dStore:n=>{S.stores=S.stores.filter(s=>s!==n);if(cur.store===n)cur.store='Todos'},
 dCat:(n,id)=>S.bcats=S.bcats.filter(c=>c.id!==id),dExp:(n,id)=>{const B=S.budget[cur.bm];B.exp=B.exp.filter(e=>e.id!==id)},
 bf:n=>cur.bf=n,book:(n,id)=>cur.book=id||null,bst:n=>{const b=S.books.find(x=>x.id===cur.book);b.st=n;if(n==='Leído'&&!b.fin)b.fin=TK},brt:n=>{const b=S.books.find(x=>x.id===cur.book);b.r=b.r===+n?0:+n},dBook:()=>{S.books=S.books.filter(b=>b.id!==cur.book);cur.book=null},
 dDoc:(n,id)=>S.docs=S.docs.filter(d=>d.id!==id),
 proj:(n,id)=>cur.proj=id,addProj:()=>{const p={id:uid(),name:'',why:'',start:'',end:'',ph:[{n:'Planear',t:[]},{n:'Crear',t:[]},{n:'Cerrar',t:[]}]};S.projects.push(p);cur.proj=p.id},
 tPT:(n,id)=>{const t=S.projects.find(p=>p.id===cur.proj).ph[n].t.find(x=>x.id===id);t.d=!t.d},dPT:(n,id)=>{const f=S.projects.find(p=>p.id===cur.proj).ph[n];f.t=f.t.filter(x=>x.id!==id)},
 dProj:()=>{S.projects=S.projects.filter(p=>p.id!==cur.proj);cur.proj=null},
 mvCard:(n,id)=>{const b=S.board.find(x=>x.id===id);b.col=Math.max(0,Math.min(3,b.col+ +n))},dCard:(n,id)=>S.board=S.board.filter(x=>x.id!==id)
};
const F={
 gadd:(f,el)=>{const r=el.dataset.r,k=el.dataset.k,o=root(r,1,k),p=el.dataset.p;const a=G(o,p)||[];a.push(TPL[el.dataset.tpl](f));SP(o,p,a);save(docOf(r,k))},
 addGoal:f=>S.goals.push({id:uid(),t:f.t}),addHab:f=>S.habits.push({id:uid(),t:f.t,goal:f.g||''}),
 addPer:f=>{if(!S.period.includes(f.d))S.period.push(f.d)},
 addSym:f=>{if(!S.symList.includes(f.t))S.symList.push(f.t)},
 addLab:f=>S.health.push({id:uid(),name:f.name,cat:f.cat,val:f.val,unit:f.unit,min:f.min,max:f.max,date:f.date}),
 addGro:f=>S.groceries.push({id:uid(),t:f.t,cat:f.cat,store:f.store,done:false}),addStore:f=>{if(!S.stores.includes(f.t))S.stores.push(f.t)},
 addCat:f=>S.bcats.push({id:uid(),n:f.n,lim:f.l||0}),
 addExp:f=>{const m=(f.date||TK).slice(0,7);(S.budget[m]||(S.budget[m]={inc:'',exp:[]})).exp.push({id:uid(),desc:f.desc,amt:+f.amt,cat:f.cat,date:f.date||TK})},
 addBook:f=>S.books.push({id:uid(),t:f.t,a:f.a,st:f.st,r:0,rev:'',q:'',fin:f.st==='Leído'?TK:''}),
 addDoc:f=>S.docs.push({id:uid(),t:f.t,u:f.u,cat:f.cat}),
 addPT:(f,el)=>S.projects.find(p=>p.id===cur.proj).ph[el.dataset.n].t.push({id:uid(),t:f.t,d:false}),
 addCard:f=>S.board.push({id:uid(),t:f.t,col:0})
};
/* ---------- Estructura personalizable ---------- */
const LY=()=>{const l=S.layout||(S.layout={});l.hidden=l.hidden||[];l.names=l.names||{};l.custom=l.custom||[];l.order=l.order||{};return l};
const BASE={};V.forEach(([g,it])=>it.forEach(([k,n])=>BASE[k]=n));
const cus=k=>k.startsWith('c-')?LY().custom.find(c=>'c-'+c.id===k):null;
const label=k=>LY().names[k]||(cus(k)||{}).name||BASE[k]||k;
const groups=()=>V.map(([g,it])=>{const ks=[...it.map(x=>x[0]),...LY().custom.filter(c=>c.group===g).map(c=>'c-'+c.id)],o=LY().order[g]||[];
 return[g,ks.map((k,i)=>[k,i]).sort((a,b)=>((o.indexOf(a[0])+1)||900+a[1])-((o.indexOf(b[0])+1)||900+b[1])).map(x=>x[0])]});
const visible=()=>groups().flatMap(([g,ks])=>ks.filter(k=>!LY().hidden.includes(k)));
const view=()=>{const h=location.hash.slice(1);if(h==='ajustes'||BASE[h]||cus(h))return h;return visible()[0]||'ajustes'};
const nav=()=>{const v=view();$('#nav').innerHTML=groups().map(([g,ks],i)=>{const vs=ks.filter(k=>!LY().hidden.includes(k));return vs.length?`<div class="grp">${g}</div>`+vs.map(k=>`<a href="#${k}" style="--c:${GC[i]}" ${v===k?'aria-current="page"':''}>${esc(label(k))}</a>`).join(''):''}).join('')+
 `<div class="grp">Mi hub</div><a href="#ajustes" style="--c:#fff" ${v==='ajustes'?'aria-current="page"':''}>Personalizar</a>`};
const render=()=>{nav();$('#nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'});const h=new Date().getHours(),v=view(),c=cus(v);
 main.innerHTML=`<div class="hello"><h1>${h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'}, Fernanda</h1><div class="word">Mi palabra del año: <b>${esc(S.word||'—')}</b></div></div>`+(c?R.custom(c):R[v]())};

const STYPES=[['notas','Hojas de notas','Varias hojas para escribir libremente'],['lista','Lista de pendientes','Tareas con casilla para marcar'],['tabla','Tabla','Tú defines las columnas y agregas filas'],['objetivo','Objetivo','Plantilla completa: por qué, cómo medir, trimestres, pasos, progreso mensual, obstáculos y recompensa'],['texto','Página libre','Un espacio grande para escribir']];
R.ajustes=()=>`${vt('Personalizar mi hub')}<p class="hint">Muestra u oculta secciones, cámbiales el nombre, ordénalas con las flechas o crea secciones nuevas. Ocultar una sección no borra lo que escribiste en ella.</p><div class="grid">
 <section class="card wide hero"><h3>Agregar una sección</h3><form class="row add" data-f="addSec">${fi('name','Nombre de la sección')}
 <select name="group" aria-label="Dónde va">${V.map(([g])=>`<option>${g}</option>`).join('')}</select>
 <select name="type" aria-label="Tipo de sección">${STYPES.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><button class="btn">Crear sección</button></form>
 <ul class="list" style="margin-top:8px">${STYPES.map(([k,n,d])=>`<li><span class="t"><b>${n}:</b> <span class="note">${d}</span></span></li>`).join('')}</ul></section>
 ${groups().map(([g,ks])=>`<section class="card"><h3>${g}</h3><ul class="list">${ks.map((k,i)=>{const on=!LY().hidden.includes(k),c=cus(k);
 return`<li class="${on?'':'off'}"><button class="eye" data-a="hideSec" data-k="${k}" aria-pressed="${on}" aria-label="${on?'Ocultar':'Mostrar'} ${esc(label(k))}">${on?'Visible':'Oculta'}</button>
 ${inp('S',`layout.names.${k}`,c?c.name:BASE[k],'text','','class="flat ren" data-rr="1"')}
 <button class="x" data-a="upSec" data-n="${g}" data-k="${k}" ${i?'':'disabled'} aria-label="Subir">↑</button><button class="x" data-a="downSec" data-n="${g}" data-k="${k}" ${i<ks.length-1?'':'disabled'} aria-label="Bajar">↓</button>
 ${c?(cur.delc===c.id?`<button class="chip" data-a="delSec" data-id="${c.id}" style="background:var(--red);color:#fff;border:0">¿Borrar todo?</button>`:`<button class="x" data-a="delSec" data-id="${c.id}" aria-label="Borrar sección">×</button>`):''}</li>`}).join('')}</ul></section>`).join('')}

 <section class="card wide"><h3>Respaldo y cambio de equipo</h3><p class="hint">Copia todos tus datos para guardarlos o pasarlos a otra versión del hub (por ejemplo, de Claude a tu sitio en Netlify). Las imágenes del tablero de visión no viajan en el respaldo: vuelve a subirlas.</p>
 <div class="row"><button class="btn" data-a="copyData" style="flex:0 0 auto">Copiar respaldo</button>${typeof claude==='undefined'?`<button class="ghost" data-a="exportData">Descargar archivo</button><label class="ghost up">Importar archivo<input type="file" accept="application/json,.json" id="imp" hidden></label>`:''}</div>
 <textarea id="paste" placeholder="Pega aquí un respaldo copiado y toca Importar" aria-label="Pegar respaldo" style="margin-top:12px"></textarea><div class="row" style="margin-top:8px"><button class="ghost" data-a="pasteData">Importar lo pegado</button><span class="note" id="bkmsg"></span></div>
 ${typeof claude==='undefined'?`<p class="note" style="margin-top:10px"><button class="lnk" data-a="logout" style="text-decoration:underline">Cerrar sesión en este equipo</button></p>`:''}</section>
 <section class="card wide"><button class="ghost" data-a="resetLayout">Restaurar nombres, orden y secciones ocultas</button><p class="note" style="margin-top:8px">No borra tus secciones nuevas ni tus datos.</p></section></div>`;

R.custom=c=>{const P=`cdata.${c.id}`,d=(S.cdata||{})[c.id]||{},t=esc(label('c-'+c.id));
 if(c.type==='objetivo')return areaView('c_'+c.id,t);
 if(c.type==='texto')return`${vt(t)}<section class="card">${ta('S',P+'.text','Escribe aquí…','','rows="18"')}</section>`;
 if(c.type==='lista'){const it=d.items||[],dn=it.filter(x=>x.d).length;return`${vt(t)}<section class="card"><div class="lbl" style="margin-top:0"><span>${dn} de ${it.length} hechas</span><span>${pct(dn,it.length)}%</span></div><div class="bar" style="margin-bottom:10px"><i style="width:${pct(dn,it.length)}%;background:var(--grn)"></i></div>${list('S',P+'.items')}${addF('S',P+'.items','step',fi('t','Nueva tarea'))}</section>`}
 if(c.type==='notas'){const ns=d.notes||[];return`${vt(t)}<button class="btn" data-a="newNote" data-id="${c.id}" style="margin-bottom:14px">Nueva hoja</button><div class="ideas">${ns.map((x,i)=>`<div class="idea" style="background:${IC[i%5]}">${inp('S',`${P}.notes.${i}.t`,'Título','text','','class="flat" style="font-weight:700"')}${ta('S',`${P}.notes.${i}.body`,'Escribe…','','rows="7"')}<div class="row"><span class="note">${esc(x.d||'')}</span>${delB('S',P+'.notes',x.id)}</div></div>`).join('')||'<p class="empty">Toca “Nueva hoja” para empezar.</p>'}</div>`}
 const cols=d.cols||[],rows=d.rows||[];
 return`${vt(t)}<section class="card"><h3>Columnas</h3><div class="chips" style="margin:6px 0">${cols.map((x,j)=>`<span class="chip">${esc(x)} <button class="x" data-a="delCol" data-id="${c.id}" data-n="${j}" aria-label="Quitar columna" style="width:24px;height:24px">×</button></span>`).join('')||'<span class="note">Agrega las columnas que necesitas, por ejemplo: Nombre, Fecha, Estado.</span>'}</div>
 <form class="row add" data-f="addCol" data-id="${c.id}">${fi('t','Nueva columna')}<button class="ghost">Agregar columna</button></form></section>
 ${cols.length?`<section class="card" style="margin-top:16px"><div class="scroll"><table class="stack ct" style="min-width:${Math.max(360,cols.length*170)}px"><thead><tr>${cols.map(x=>`<th>${esc(x)}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr>${cols.map((x,j)=>`<td>${inp('S',`${P}.rows.${i}.v.${j}`,x)}</td>`).join('')}<td>${delB('S',P+'.rows',r.id)}</td></tr>`).join('')||`<tr><td colspan="${cols.length+1}" class="empty">Sin filas todavía.</td></tr>`}</tbody></table></div>
 <button class="ghost" data-a="addRow" data-id="${c.id}" style="margin-top:12px">Agregar fila</button></section>`:''}`};

const reorder=(g,k,dir)=>{const ks=(groups().find(x=>x[0]===g)||[0,[]])[1],i=ks.indexOf(k),j=i+dir;if(i<0||j<0||j>=ks.length)return;[ks[i],ks[j]]=[ks[j],ks[i]];LY().order[g]=ks};
const cd=id=>{S.cdata=S.cdata||{};return S.cdata[id]||(S.cdata[id]={})};
Object.assign(A,{
 hideSec:(n,id,k)=>{const h=LY().hidden;LY().hidden=h.includes(k)?h.filter(x=>x!==k):[...h,k]},
 upSec:(n,id,k)=>reorder(n,k,-1),downSec:(n,id,k)=>reorder(n,k,1),
 delSec:(n,id)=>{if(cur.delc!==id){cur.delc=id;return}LY().custom=LY().custom.filter(c=>c.id!==id);if(S.cdata)delete S.cdata[id];delete S.areas['c_'+id];delete LY().names['c-'+id];cur.delc=null},
 packData:()=>JSON.stringify({S,L,CONT,MEET,CLI,VB:VB.filter(v=>v.src)}),
 loadData:t=>{const o=JSON.parse(t);if(!o||!o.S)throw 0;S=fill(o.S);L=o.L||{};CONT=o.CONT||[];MEET=o.MEET||[];CLI=o.CLI||[];VB=(o.VB||[]).filter(v=>typeof claude!=='undefined'||v.src);migrate();sizeUp();
  ['hub','cont','meet','cli','vb',...Object.keys(L).map(m=>'log-'+m)].forEach(n=>dirty.add(n));Object.keys(L).forEach(m=>{if(!S.logMonths.includes(m))S.logMonths.push(m)});save('hub')},
 copyData:()=>{navigator.clipboard.writeText(A.packData()).then(()=>{$('#bkmsg').textContent='Respaldo copiado. Pégalo en un lugar seguro o en tu otro hub.'},()=>{$('#paste').value=A.packData();$('#bkmsg').textContent='Selecciona y copia el texto de la caja.'});return'NAV'},
 pasteData:()=>{const t=$('#paste').value.trim();if(!t){$('#bkmsg').textContent='Primero pega un respaldo.';return'NAV'}try{A.loadData(t)}catch(e){$('#bkmsg').textContent='Ese texto no es un respaldo válido.';return'NAV'}},
 exportData:()=>{const b=new Blob([A.packData()],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='hub-respaldo-'+TK+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return'NAV'},
 logout:()=>{try{localStorage.removeItem('hubvida-clave')}catch(e){}location.reload();return'NAV'},
 resetLayout:()=>{const l=LY();l.hidden=[];l.names={};l.order={}},
 newNote:(n,id)=>{const d=cd(id);(d.notes||(d.notes=[])).unshift({id:uid(),t:'',body:'',d:fdate(TK)})},
 addRow:(n,id)=>{const d=cd(id);(d.rows||(d.rows=[])).push({id:uid(),v:[]})},
 delCol:(n,id)=>{const d=cd(id),j=+n;d.cols.splice(j,1);(d.rows||[]).forEach(r=>(r.v||[]).splice(j,1))}
});
Object.assign(F,{
 addSec:f=>{const id=uid().replace(/[^a-z0-9]/g,'');LY().custom.push({id,name:f.name,group:f.group,type:f.type});if(f.type==='objetivo')S.areas['c_'+id]=mkArea();setTimeout(()=>{location.hash='c-'+id},0)},
 addCol:(f,el)=>{const d=cd(el.dataset.id);(d.cols||(d.cols=[])).push(f.t)}
});
const P=()=>S.projects.find(p=>p.id===cur.proj), Bk=()=>S.books.find(b=>b.id===cur.book);
const SET={symNote:v=>{day(cur.symDay).symNote=v},
 meal:(v,el)=>{const w=S.weeks[cur.week]||(S.weeks[cur.week]={meals:{}});(w.meals||(w.meals={}))[el.dataset.k]=v},
 inc:v=>(S.budget[cur.bm]||(S.budget[cur.bm]={inc:'',exp:[]})).inc=v,lim:(v,el)=>S.bcats.find(c=>c.id===el.dataset.id).lim=v,
 brev:v=>Bk().rev=v,bq2:v=>Bk().q=v,bfin:v=>Bk().fin=v,
 pname:v=>P().name=v,pwhy:v=>P().why=v,pstart:v=>P().start=v,pend:v=>P().end=v,
 q:v=>cur.q=v,bq:v=>cur.bq=v,ctq:v=>cur.ctq=v,iq:v=>cur.iq=v,cq:v=>cur.cq=v};
const LIVE=['q','bq','ctq','iq','cq'],RERENDER=['inc','lim','pname','bfin',...LIVE];

main.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A[b.dataset.a])return;e.preventDefault();const r=A[b.dataset.a](b.dataset.n,b.dataset.id,b.dataset.k,b);save('hub');if(r!=='NAV')render()});
main.addEventListener('submit',e=>{e.preventDefault();const el=e.target,f=Object.fromEntries(new FormData(el));for(const k in f)f[k]=String(f[k]).trim();if(Object.entries(f).every(([k,v])=>!v||k==='g'||k==='kind'))return;
 F[el.dataset.f](f,el);save('hub');const sel=el.dataset.p?`form[data-p="${el.dataset.p}"]`:`form[data-f="${el.dataset.f}"]`;render();const again=main.querySelector(sel+' input:not([type=hidden])');if(again)again.focus()});
main.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.p&&el.dataset.r){const r=el.dataset.r,k=el.dataset.k;SP(root(r,1,k),el.dataset.p,el.value);save(docOf(r,k));
  if(el.type==='range'){const o=el.parentElement.querySelector('.out');if(o)o.textContent=el.value+'%';const b=el.closest('.meta')?.querySelector('.bar i');if(b)b.style.width=el.value+'%'}
  if(el.dataset.p==='word'){const w=main.querySelector('.word b');if(w)w.textContent=el.value||'—'}return}
 if(el.dataset.s&&SET[el.dataset.s]){SET[el.dataset.s](el.value,el);if(!LIVE.includes(el.dataset.s))save('hub')}});
main.addEventListener('change',async e=>{const el=e.target;
 if(el.id==='imp'&&el.files[0]){try{A.loadData(await el.files[0].text());render()}catch(err){sync('Ese archivo no es un respaldo válido')}return}
 if(el.id==='jump'&&el.value){cur.dk=el.value;render();return}
 if(el.id==='vbup'){const fs=[...el.files];sync('Subiendo imágenes…');for(const f of fs){try{if(assets){const u=await assets.upload(f);VB.push({id:uid(),asset:u.id,cap:''})}else VB.push({id:uid(),src:await shrink(f),cap:''})}catch(err){sync('No se pudo subir una imagen')}}save('vb');render();return}
 if(el.dataset.rr||(el.dataset.s&&RERENDER.includes(el.dataset.s))){const s=el.dataset.s;render();if(LIVE.includes(s)){const n=main.querySelector(`[data-s="${s}"]`);if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}}}});
const shrink=f=>new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.78))};im.onerror=no;im.src=u});
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
let api=null,timer=null,pending=false,assets=null;
const sync=t=>$('#sync').textContent=t;
const docVal=n=>n==='hub'?S:n==='cont'?CONT:n==='meet'?MEET:n==='cli'?CLI:n==='vb'?VB:L[n.slice(4)];
const local=()=>{try{localStorage.setItem('hubvida2',JSON.stringify({S,L,CONT,MEET,CLI,VB}))}catch(e){sync('Sin espacio en este navegador')}};
const save=n=>{if(n)dirty.add(n);local();clearTimeout(timer);pending=true;timer=setTimeout(flush,700)};
const flush=async()=>{clearTimeout(timer);if(!api){pending=false;return}const ns=[...dirty];dirty.clear();
 try{for(const n of ns)await api.set(n,docVal(n)||{});sync(api.label)}catch(e){ns.forEach(n=>dirty.add(n));sync('Sin conexión: se guardó en este equipo y se subirá al volver')}pending=false};
const pull=async()=>{const hub=await api.get('hub');
 if(hub){S=fill(hub);const [ct,mt,cl,vb]=await Promise.all(['cont','meet','cli','vb'].map(api.get));CONT=ct||[];MEET=mt||[];CLI=cl||[];VB=vb||[];L={};
  const logs=await Promise.all(S.logMonths.map(m=>api.get('log-'+m)));S.logMonths.forEach((m,i)=>{if(logs[i])L[m]=logs[i]});migrate();sizeUp();local();render();if(dirty.size)flush()}
 else{['hub','cont','meet','cli','vb',...Object.keys(L).map(m=>'log-'+m)].forEach(n=>dirty.add(n));await flush()}
 sync(api.label)};
/* Claude: base de datos de tu cuenta */
const viaClaude=async()=>{const db=await claude.use('db'),u=await claude.use('user');claude.use('assets').then(a=>{assets=a}).catch(()=>{});if(!db||!u)return null;
 const c=db.collection('data/users/'+await u.id());
 return{label:'Guardado en tu cuenta',get:async n=>{const r=await c.doc(n).get();const d=r&&typeof r.data==='function'?r.data():r;return d&&d.json?JSON.parse(d.json):null},set:(n,v)=>c.doc(n).set({json:JSON.stringify(v),at:Date.now()})}};
/* Netlify: función /api/data protegida con contraseña */
const KEY='hubvida-clave';
const viaNetlify=key=>({label:'Sincronizado en todos tus equipos',
 get:async n=>{const r=await fetch('/api/data?doc='+encodeURIComponent(n),{headers:{'x-hub-key':key},cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw new Error(r.status);return r.json()},
 set:async(n,v)=>{const r=await fetch('/api/data?doc='+encodeURIComponent(n),{method:'PUT',headers:{'x-hub-key':key,'content-type':'application/json'},body:JSON.stringify(v)});if(!r.ok)throw new Error(r.status)}});
const probe=async key=>{try{const r=await fetch('/api/data',{headers:{'x-hub-key':key||''},cache:'no-store'});const ct=r.headers.get('content-type')||'';if(!ct.includes('json'))return'none';if(r.status===401)return'auth';if(r.status===500)return'nopass';return r.ok?'ok':'none'}catch(e){return'none'}};
const login=msg=>new Promise(ok=>{const d=document.createElement('div');d.className='gate';d.innerHTML=`<form class="card"><h2>Mi Hub de Vida</h2><p class="hint">${msg}</p><input type="password" placeholder="Contraseña" aria-label="Contraseña" required autocomplete="current-password"><button class="btn">Entrar</button><p class="note">Se recuerda en este equipo; solo la escribes una vez.</p></form>`;
 document.body.appendChild(d);const i=d.querySelector('input');i.focus();d.querySelector('form').onsubmit=e=>{e.preventDefault();d.remove();ok(i.value)}});
(async()=>{try{
 if(typeof claude!=='undefined'){const fail=setTimeout(()=>sync('Guardado en este equipo'),10000);api=await viaClaude();clearTimeout(fail);if(!api){sync('Guardado en este equipo');return}await pull();return}
 let key='';try{key=localStorage.getItem(KEY)||''}catch(e){}
 let st=await probe(key);
 if(st==='none'){sync('Guardado solo en este navegador');return}
 if(st==='nopass'){sync('Falta configurar HUB_PASSWORD en Netlify');return}
 let msg='Escribe la contraseña de tu hub para sincronizar.';
 while(st==='auth'){key=await login(msg);st=await probe(key);msg='Contraseña incorrecta. Inténtalo otra vez.'}
 try{localStorage.setItem(KEY,key)}catch(e){}
 api=viaNetlify(key);await pull();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if(dirty.size)flush()}else{const a=document.activeElement;if(!pending&&!dirty.size&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))pull().catch(()=>{})}});
}catch(e){sync('Guardado en este equipo')}})();

render();
}
