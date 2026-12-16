/* ====== ISI DATA KONTAK ANDA DI SINI (yang kosong tidak ditampilkan) ====== */
const CONTACT = { email: "", linkedin: "", github: "" };

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang = +store.get('lang') || 0;
if (![0,1,2].includes(lang)) lang = 0;
const L = (id,en,zh) => [id,en,zh][lang];
const A = a => a[lang];
let timer = null;
const loop = (fn,ms) => { clearInterval(timer); fn(); timer = setInterval(fn,ms); };

/* ---------- Menu ---------- */
const MENU = [
 ['home',['Beranda','Home','首页'],[]],
 ['ugm',['Universitas Gadjah Mada','Universitas Gadjah Mada','加查马达大学'],[
   ['ugm-awal',['Awal Kuliah','First Year','入学初期']],
   ['ugm-perkuliahan',['Perkuliahan','Coursework','课程学习']],
   ['ugm-magang',['Magang','Internship','实习']],
   ['ugm-kkn',['KKN','Community Service (KKN)','社会实践 (KKN)']],
   ['ugm-wisuda',['Wisuda','Graduation','毕业']]]],
 ['bap',['Borneo Alumindo Prima','Borneo Alumindo Prima','Borneo Alumindo Prima'],[
   ['bap-instrument',['Instrumen','Instrumentation','仪表']],
   ['bap-pltu',['PLTU','Coal-Fired Power Plant','电厂']],
   ['bap-gas',['Gasifikasi Batu Bara','Coal Gasification','煤气站']]]],
 ['bahasa',['Bahasa','Languages','语言'],[
   ['lang-en',['Inggris','English','英语']],
   ['lang-zh',['Mandarin','Mandarin','中文']]]]
];

/* ---------- Grafik & Komponen Bersama ---------- */
function chart(id,series,min,max){
  const c = $('#'+id); if(!c) return;
  const d = window.devicePixelRatio||1, w = c.clientWidth, h = c.clientHeight;
  c.width = w*d; c.height = h*d;
  const x = c.getContext('2d'); x.scale(d,d);
  const css = getComputedStyle(document.documentElement);
  x.font = '11px system-ui'; x.fillStyle = css.getPropertyValue('--mute'); x.strokeStyle = css.getPropertyValue('--line');
  for(let i=0;i<=4;i++){
    const y = 10+(h-20)*i/4;
    x.beginPath(); x.moveTo(34,y); x.lineTo(w-8,y); x.stroke();
    x.fillText(Math.round(max-(max-min)*i/4),6,y+4);
  }
  series.forEach(([data,color])=>{
    x.beginPath(); x.strokeStyle = (document.documentElement.dataset.theme==='dark'&&color==='#1473d1')?'#5cb0ff':color; x.lineWidth = 2.5;
    data.forEach((v,i)=>{
      const px = 34+(w-42)*i/149, py = 10+(h-20)*(1-(Math.min(max,Math.max(min,v))-min)/(max-min));
      i ? x.lineTo(px,py) : x.moveTo(px,py);
    });
    x.stroke();
  });
}
const push = (a,v) => { a.push(v); if(a.length>150) a.shift(); };
const slider = (id,label,min,max,step,val) =>
  `<label for="${id}">${label}: <span id="${id}v">${val}</span></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
function bind(id,obj,key){ $('#'+id).oninput = e => { obj[key] = +e.target.value; $('#'+id+'v').textContent = e.target.value; }; }
const hero = (tag,title,text,extra='') => `<div class="hero"><span class="tag">${tag}</span><h1>${title}</h1><p>${text}</p>${extra}</div>`;
const subCards = (key,icons,texts) => `<div class="grid">${MENU.find(m=>m[0]===key)[2].map(([id,n],i)=>
  `<a class="card" href="#${id}"><div class="big">${icons[i]}</div><h3>${A(n)}</h3><p class="mute">${A(texts[i])}</p></a>`).join('')}</div>`;
const flowUI = steps => `<div class="card"><div class="flow">${steps.map((s,i)=>`${i?'<span>→</span>':''}<button class="btn" data-step="${i}">${A(s[0])}</button>`).join('')}</div><div class="note" id="info" aria-live="polite"></div></div>`;
function flowInit(steps){const show=i=>{$('#info').textContent=A(steps[i][1]);$$('[data-step]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.step===i))};$$('[data-step]').forEach(b=>b.onclick=()=>show(+b.dataset.step));show(0);}
const simNote = () => `<p class="mint" style="margin-top:12px;font-size:14px;font-weight:600">ℹ️ ${L('Simulasi ilustratif untuk edukasi, bukan data operasi pabrik.','Illustrative educational simulation, not plant operating data.','仅为教学示意仿真，并非工厂实际运行数据。')}</p>`;

/* ---------- Router ---------- */
const PAGES = {};
function route(){const h=location.hash.slice(1);return PAGES[h]?h:'home';}
function render(){
  clearInterval(timer);
  const id=route(),app=$('#app');
  document.documentElement.lang=['id','en','zh-CN'][lang];
  app.innerHTML=PAGES[id].html();
  app.classList.remove('fade');void app.offsetWidth;app.classList.add('fade');
  $('#side').innerHTML=`<div class="row" style="margin:0;justify-content:space-between"><b>${L('Navigasi','Navigation','导航')}</b><button class="icon" id="closeBtn" aria-label="Close">✕</button></div>`+
    MENU.map(([k,n,subs])=>`<a class="top ${k===id?'on':''}" href="#${k}">${A(n)}</a>`+(subs.length?`<div class="sub">${subs.map(([s,sn])=>`<a class="${s===id?'on':''}" href="#${s}">${A(sn)}</a>`).join('')}</div>`:'')).join('');
  $('#closeBtn').onclick=closeMenu;
  $$('#side a').forEach(a=>a.addEventListener('click',closeMenu));
  const links=[CONTACT.email&&`<a class="btn" href="mailto:${CONTACT.email}">Email</a>`,CONTACT.linkedin&&`<a class="btn" href="${CONTACT.linkedin}">LinkedIn</a>`,CONTACT.github&&`<a class="btn" href="${CONTACT.github}">GitHub</a>`].filter(Boolean).join('');
  $('#foot').innerHTML=`<div class="row" style="justify-content:center;margin:0 0 8px">${links}</div>© ${new Date().getFullYear()} Faizal Azmi Nurwardani`;
  $$('#langs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===lang));
  PAGES[id].init?.();
}
const closeMenu=()=>document.body.classList.remove('menu');
$('#menuBtn').onclick=()=>document.body.classList.add('menu');
$('#overlay').onclick=closeMenu;
addEventListener('keydown',e=>e.key==='Escape'&&closeMenu());
$$('#langs button').forEach(b=>b.onclick=()=>{lang=+b.dataset.l;store.set('lang',lang);const y=scrollY;render();scrollTo({top:y,behavior:'instant'})});
const setTheme=t=>{document.documentElement.dataset.theme=t;store.set('theme',t)};
setTheme(store.get('theme')||'light');
$('#themeBtn').onclick=()=>{setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');render()};
addEventListener('hashchange',()=>{closeMenu();render();scrollTo({top:0,behavior:'instant'})});
addEventListener('DOMContentLoaded',render);
