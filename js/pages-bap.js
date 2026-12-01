const bapHero = (title,text) => hero('PT Borneo Alumindo Prima',title,text);
const bapNav = () => `<div class="row">${MENU[2][2].map(([id,n])=>`<a class="btn" href="#${id}" aria-pressed="${location.hash==='#'+id}">${A(n)}</a>`).join('')}</div>`;

PAGES.bap = {html:()=>bapHero(L('Pengalaman Industri','Industry Experience','工业经验'),L('Instrumentasi dan kontrol pada pembangkit dan unit gasifikasi batu bara.','Instrumentation and control for power generation and coal gasification units.','电厂及煤气站的仪表与控制工作。'))
 + `<h2>${L('Pilih area kerja','Choose a work area','选择工作领域')}</h2>` + subCards('bap',['🎚️','🏭','🔥'],[
 ['Transmitter, control valve, sensor suhu, analisis gas.','Transmitters, control valves, temperature sensors, gas analysis.','变送器、调节阀、温度传感器、气体分析。'],
 ['Keandalan pembangkitan dan pemantauan emisi.','Generation reliability and emissions monitoring.','发电可靠性与排放监测。'],
 ['Instrumentasi proses, keselamatan gas, overhaul.','Process instrumentation, gas safety, overhaul.','过程仪表、燃气安全、大修。']]) + pidUI(),
 init:pidInit};

const ins = {pct:50,lo:0,hi:10};
PAGES['bap-instrument'] = {
 html:()=>bapHero(L('Instrumen Lapangan','Field Instruments','现场仪表'),L('Pemeliharaan, kalibrasi, dan troubleshooting transmitter tekanan/level/aliran, positioner control valve, sensor RTD/termokopel, dan sistem analisis gas.','Maintenance, calibration and troubleshooting of pressure/level/flow transmitters, control valve positioners, RTD/thermocouple sensors and gas analysers.','压力/液位/流量变送器、阀门定位器、热电阻/热电偶及气体分析系统的维护、校准与故障排查。'))+bapNav()
 + `<h2>🧮 ${L('Simulator Sinyal 4–20 mA','4–20 mA Signal Simulator','4–20 mA 信号模拟器')}</h2><div class="card">
 <div class="grid"><label>LRV (bar)<input type="number" id="lo" value="${ins.lo}"></label><label>URV (bar)<input type="number" id="hi" value="${ins.hi}"></label></div>
 ${slider('pct',L('Input proses (% span)','Process input (% of span)','过程输入（量程 %）'),0,100,1,ins.pct)}
 <div class="row"><div class="kpi">${L('Arus','Current','电流')} (mA)<b id="ma"></b></div><div class="kpi">PV (bar)<b id="pvb"></b></div><div class="kpi">1–5 V (250 Ω)<b id="volt"></b></div></div><canvas id="cIns"></canvas></div>
 <h2>🌡️ Pt100</h2><div class="card">${slider('temp',L('Suhu (°C)','Temperature (°C)','温度 (°C)'),0,600,5,100)}<div class="row"><div class="kpi">${L('Resistansi','Resistance','电阻')} (Ω)<b id="ohm"></b></div></div><p class="mute">IEC 60751, 0–600 °C</p></div>`,
 init(){
  const calc=()=>{const ma=4+16*ins.pct/100;$('#ma').textContent=ma.toFixed(2);$('#pvb').textContent=(ins.lo+(ins.hi-ins.lo)*ins.pct/100).toFixed(2);$('#volt').textContent=(ma/4).toFixed(2)+' V';
   chart('cIns',[[Array.from({length:150},(_,i)=>4+16*i/149),'#0a84ff'],[Array(150).fill(ma),'#f59e0b']],0,24)};
  bind('pct',ins,'pct');$('#pct').addEventListener('input',calc);
  ['lo','hi'].forEach(k=>$('#'+k).oninput=e=>{ins[k]=+e.target.value;calc()});
  const t={v:100},rtd=()=>$('#ohm').textContent=(100*(1+3.9083e-3*t.v-5.775e-7*t.v*t.v)).toFixed(2);
  bind('temp',t,'v');$('#temp').addEventListener('input',rtd);rtd();calc();
 }};

const BOILER=[
 [['Boiler','Boiler','锅炉'],['Batu bara dibakar untuk mengubah air menjadi uap. Instrumen umum: level drum, tekanan, suhu, O₂ gas buang.','Coal firing turns water into steam. Typical instruments: drum level, pressure, temperature, flue-gas O₂.','燃煤将水加热成蒸汽。常见仪表：汽包液位、压力、温度、烟气含氧量。']],
 [['Turbin','Turbine','汽轮机'],['Uap memutar turbin. Dipantau: kecepatan, vibrasi, suhu bantalan.','Steam drives the turbine. Monitored: speed, vibration, bearing temperature.','蒸汽推动汽轮机。监测：转速、振动、轴承温度。']],
 [['Generator','Generator','发电机'],['Mengubah energi mekanik menjadi listrik. Dipantau: tegangan, arus, frekuensi, suhu belitan.','Converts mechanical to electrical energy. Monitored: voltage, current, frequency, winding temperature.','将机械能转化为电能。监测：电压、电流、频率、绕组温度。']],
 [['Kondensor','Condenser','凝汽器'],['Uap bekas diembunkan kembali. Dipantau: vakum dan level hotwell.','Exhaust steam is condensed. Monitored: vacuum and hotwell level.','乏汽冷凝成水。监测：真空度与热井水位。']],
 [['Pompa Umpan','Feed Pump','给水泵'],['Mengembalikan air ke boiler. Dipantau: aliran dan tekanan discharge.','Returns water to the boiler. Monitored: flow and discharge pressure.','将水送回锅炉。监测：流量与出口压力。']]];
const plant={load:70,p:70,t:0,h:[[],[]]};
PAGES['bap-pltu']={
 html:()=>bapHero(L('PLTU','Coal-Fired Power Plant','电厂'),L('Dukungan instrumentasi dan kontrol untuk keandalan sistem pembangkitan dan pemantauan emisi.','Instrumentation and control support for generation reliability and emissions monitoring.','为发电系统可靠运行和排放监测提供仪控支持。'))+bapNav()
 +`<h2>🔄 ${L('Siklus uap (klik komponen)','Steam cycle (click a component)','蒸汽循环（点击设备）')}</h2>`+flowUI(BOILER)
 +`<h2>📈 ${L('Tren beban unit','Unit load trend','机组负荷趋势')}</h2><div class="card">${slider('load',L('Target beban (%)','Load target (%)','负荷设定 (%)'),30,100,1,plant.load)}<canvas id="cPl"></canvas>
 <div class="legend"><span><i style="background:#0a84ff"></i>${L('Beban %','Load %','负荷 %')}</span><span><i style="background:#f59e0b"></i>${L('Tekanan uap %','Steam pressure %','蒸汽压力 %')}</span></div>${simNote()}</div>`,
 init(){flowInit(BOILER);bind('load',plant,'load');loop(()=>{plant.t++;plant.p+=(plant.load-plant.p)*.04;push(plant.h[0],plant.p+Math.sin(plant.t/5));push(plant.h[1],80+(plant.load-plant.p)*-.4+Math.sin(plant.t/9)*1.5);chart('cPl',[[plant.h[0],'#0a84ff'],[plant.h[1],'#f59e0b']],0,110)},150);}};

const GASF=[
 [['Pengumpanan','Coal Feed','加煤'],['Batu bara disiapkan dan diumpankan ke gasifier. Dipantau: level bunker.','Coal is prepared and fed to the gasifier. Monitored: bunker level.','备煤并送入气化炉。监测：煤仓料位。']],
 [['Gasifier','Gasifier','气化炉'],['Batu bara bereaksi dengan udara/oksigen dan uap menjadi gas bakar (CO, H₂). Dipantau: suhu dan tekanan.','Coal reacts with air/oxygen and steam to form fuel gas (CO, H₂). Monitored: temperature and pressure.','煤与空气/氧气及蒸汽反应生成煤气（CO、H₂）。监测：温度与压力。']],
 [['Pembersihan','Gas Cleaning','煤气净化'],['Debu, tar, dan pengotor dipisahkan. Dipantau: beda tekanan.','Dust, tar and impurities are removed. Monitored: differential pressure.','除尘、除焦油及杂质。监测：压差。']],
 [['Distribusi','Distribution','煤气输送'],['Gas dikirim ke pengguna. Dipantau: tekanan, aliran, kadar O₂, deteksi kebocoran CO.','Gas goes to consumers. Monitored: pressure, flow, O₂ content and CO leaks.','煤气送往用户。监测：压力、流量、含氧量及 CO 泄漏。']]];
const gas={co:8,leak:false,h:[]};
PAGES['bap-gas']={
 html:()=>bapHero(L('Gasifikasi Batu Bara','Coal Gasification','煤气站'),L('Instrumentasi proses, keselamatan gas, dan turnaround/overhaul pada Coal Gasification Plant.','Process instrumentation, gas safety and turnaround/overhaul at the coal gasification plant.','煤气站的过程仪表、燃气安全及停车大修。'))+bapNav()
 +`<h2>🔥 ${L('Alur proses (klik tahap)','Process flow (click a stage)','工艺流程（点击环节）')}</h2>`+flowUI(GASF)
 +`<h2>🚨 ${L('Simulasi detektor CO','CO detector simulation','CO 报警仿真')}</h2><div class="card"><div class="row"><div class="kpi">CO (ppm)<b id="ppm"></b></div><button class="btn main" id="leak"></button></div><canvas id="cGas"></canvas><div class="note" id="st" aria-live="polite"></div><p class="mute">${L('Ambang alarm simulasi: 24 ppm. Setpoint nyata mengikuti standar dan prosedur site.','Simulated alarm limit: 24 ppm. Real setpoints follow site standards and procedures.','仿真报警值：24 ppm。实际设定值以现场标准和规程为准。')}</p>${simNote()}</div>`,
 init(){flowInit(GASF);const label=()=>$('#leak').textContent=gas.leak?L('Isolasi kebocoran','Isolate leak','隔离泄漏点'):L('Simulasikan kebocoran','Simulate a leak','模拟泄漏');$('#leak').onclick=()=>{gas.leak=!gas.leak;label()};label();
  loop(()=>{gas.co+=((gas.leak?80:8)-gas.co)*.04;const v=gas.co+Math.random()*2-1;push(gas.h,v);$('#ppm').textContent=v.toFixed(0);const bad=v>=24,s=$('#st'),t=bad?L('⚠️ ALARM: CO tinggi. Evakuasi dan ikuti prosedur.','⚠️ ALARM: high CO. Evacuate and follow procedure.','⚠️ 报警：CO 超标，请撤离并按规程处理。'):L('✅ Kondisi normal','✅ Normal','✅ 正常');if(s.textContent!==t)s.textContent=t;s.classList.toggle('alarm',bad);chart('cGas',[[Array(150).fill(24),'#e5484d'],[gas.h,'#0a84ff']],0,100)},150);}};
