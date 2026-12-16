PAGES.home = {
 html:()=> hero(L('Profil Pribadi & Portofolio','Personal Profile & Portfolio','个人简介与作品集'),
  'Faizal Azmi <span class="hl">Nurwardani</span>',
  L('Lulusan Sarjana Terapan (D4) Teknologi Rekayasa Elektro, Universitas Gadjah Mada. Berfokus pada sistem kelistrikan industri, instrumentasi proses, pembangkitan, dan visualisasi data teknis.',
    'Applied Bachelor (D4) graduate in Electrical Engineering Technology, Universitas Gadjah Mada. Focused on industrial electrical systems, process instrumentation, power generation and technical data visualisation.',
    '加查马达大学电气工程技术应用学士（D4）毕业生。专注于工业电气系统、过程仪表、发电及技术数据可视化。'),
  `<div class="row"><button class="btn main" id="goSim">▶ ${L('Coba simulasi','Try the simulator','体验仿真')}</button><a class="btn" href="#bap">${L('Pengalaman industri','Industry experience','工业经验')} →</a></div>`)
 + `<h2>${L('Jelajahi','Explore','探索')}</h2><div class="grid">
 <a class="card" href="#ugm"><div class="big">🎓</div><h3>${L('Pendidikan','Education','教育经历')}</h3><p class="mute">Universitas Gadjah Mada</p></a>
 <a class="card" href="#bap"><div class="big">🏭</div><h3>${L('Pengalaman Industri','Industry Experience','工业经验')}</h3><p class="mute">PT Borneo Alumindo Prima</p></a>
 <a class="card" href="#bahasa"><div class="big">🌏</div><h3>${L('Bahasa','Languages','语言能力')}</h3><p class="mute">Indonesia · English · 中文</p></a></div>`
 + `<div class="statement"><small>${L('Prinsip kerja','Working principle','工作理念')}</small>${L('Instrumen yang akurat, <em>kontrol yang stabil</em>, sistem yang aman.','Accurate instruments, <em>stable control</em>, safe systems.','仪表精准，<em>控制稳定</em>，系统安全。')}</div>`
 + pidUI()
 + `<h2>💬 ${L('Tanya tentang saya','Ask about me','问问我')}</h2><div class="card"><div class="chat" id="chat" aria-live="polite"><div>${L('Halo! Pilih pertanyaan di bawah.','Hello! Pick a question below.','你好！请选择下面的问题。')}</div></div><div class="row" id="asks"></div></div>`,
 init(){
  pidInit();
  $('#goSim').onclick=()=>$('#cPid').scrollIntoView({block:'center'});
  const QA=[
   [L('Apa latar pendidikan Anda?','What did you study?','你的专业是什么？'),L('Saya lulusan D4 Teknologi Rekayasa Elektro, Universitas Gadjah Mada.','I hold a D4 in Electrical Engineering Technology from Universitas Gadjah Mada.','我毕业于加查马达大学电气工程技术专业（D4）。')],
   [L('Apa keahlian utama Anda?','What is your focus?','你的专长是什么？'),L('Instrumentasi proses, sistem kelistrikan industri, pembangkitan, dan visualisasi data teknis.','Process instrumentation, industrial electrical systems, power generation and technical data visualisation.','过程仪表、工业电气系统、发电和技术数据可视化。')],
   [L('Bisa bahasa apa?','Which languages?','会哪些语言？'),L('Indonesia, Inggris (teknis & profesional), dan Mandarin (percakapan serta istilah 电仪).','Indonesian, English (technical and professional) and Mandarin (conversation and E&I terms).','印尼语、英语（技术与职场）和中文（日常会话及电仪术语）。')]];
  QA.forEach(([q,a])=>{const b=document.createElement('button');b.className='btn';b.textContent=q;
   b.onclick=()=>{const c=$('#chat');[[q,'me'],[a,'']].forEach(([t,k])=>{const d=document.createElement('div');d.textContent=t;d.className=k;c.append(d)});c.scrollTop=c.scrollHeight};
   $('#asks').append(b)});
 }
};

const UGM = [
 ['🌱',['Catatan awal perjalanan menempuh pendidikan D4 Teknologi Rekayasa Elektro: pengenalan dasar kelistrikan, praktikum rangkaian, dan adaptasi lingkungan kampus.','The start of the D4 journey: electrical fundamentals, circuit labs and adapting to campus life.','D4 学习的起点：电气基础、电路实验与适应校园生活。']],
 ['📘',['Mata kuliah inti, proyek laboratorium mikrokontroler, desain gambar teknik, sistem tenaga listrik, serta peran sebagai asisten praktikum.','Core courses, microcontroller lab projects, technical drawing, power systems and work as a lab assistant.','核心课程、单片机实验项目、工程制图、电力系统，并担任实验助教。']],
 ['🌋',['Praktik lapangan di bidang audit energi dan pemeliharaan sistem kelistrikan pembangkit panas bumi.','Field practice in energy auditing and electrical maintenance at a geothermal power plant.','在地热电厂进行能源审计和电气系统维护实习。']],
 ['🤝',['Pengabdian masyarakat multidisiplin melalui KKN-PPM UGM dan koordinasi program kerja lapangan.','Multidisciplinary community service (KKN-PPM UGM) and coordination of field programmes.','参与 UGM 跨学科社区服务项目（KKN-PPM）并协调现场工作。']],
 ['🎓',['Penyelesaian tugas akhir serta kelulusan resmi dari Program Studi Teknologi Rekayasa Elektro.','Completion of the final project and graduation from the Electrical Engineering Technology programme.','完成毕业设计，从电气工程技术专业正式毕业。']]
];
const el = {v:380,i:10,pf:.85};
function ugmPage(sel){ return {
 html:()=>{const subs=MENU[1][2];return hero('Universitas Gadjah Mada',L('Perjalanan Akademik','Academic Journey','学习历程'),L('D4 Teknologi Rekayasa Elektro. Klik setiap tahap untuk membaca ceritanya.','D4 Electrical Engineering Technology. Click each stage to read the story.','电气工程技术 D4。点击各阶段了解详情。'))
 + `<h2>${L('Lini masa','Timeline','时间线')}</h2><div class="card"><div class="flow">${subs.map(([id,n],k)=>`<a class="btn" style="flex:1;text-align:center" href="#${id}" aria-pressed="${k===sel}">${UGM[k][0]}<br>${A(n)}</a>`).join('')}</div>
 <div class="note"><h3>${A(subs[sel][1])}</h3><p>${A(UGM[sel][1])}</p></div></div>
 <h2>⚡ ${L('Kalkulator Daya 3 Fasa','Three-Phase Power Calculator','三相功率计算器')}</h2><div class="card">
 ${slider('v',L('Tegangan antar fasa (V)','Line voltage (V)','线电压 (V)'),100,690,10,el.v)}${slider('i',L('Arus (A)','Current (A)','电流 (A)'),0,200,1,el.i)}${slider('pf',L('Faktor daya','Power factor','功率因数'),.1,1,.01,el.pf)}
 <div class="row"><div class="kpi">P (kW)<b id="P"></b></div><div class="kpi">Q (kvar)<b id="Q"></b></div><div class="kpi">S (kVA)<b id="S"></b></div></div></div>`},
 init(){
  const calc=()=>{const s=Math.sqrt(3)*el.v*el.i/1000;$('#S').textContent=s.toFixed(2);$('#P').textContent=(s*el.pf).toFixed(2);$('#Q').textContent=(s*Math.sqrt(1-el.pf**2)).toFixed(2)};
  ['v','i','pf'].forEach(k=>{bind(k,el,k);$('#'+k).addEventListener('input',calc)});calc();
 }};}
PAGES.ugm=ugmPage(0);
MENU[1][2].forEach(([id],k)=>PAGES[id]=ugmPage(k));
