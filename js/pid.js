const pid = {sp:60,kp:2,ki:0.8,kd:0.2,pv:20,i:0,last:20,load:0,out:0,run:true,h:[[],[],[]]};
function pidStep(){
  const dt=.1, e=pid.sp-pid.pv, deriv=-(pid.pv-pid.last)/dt;
  const raw=pid.kp*e+pid.ki*pid.i+pid.kd*deriv;
  pid.out=Math.min(100,Math.max(0,raw));
  if(raw===pid.out || (raw>100&&e<0) || (raw<0&&e>0)) pid.i+=e*dt;
  pid.last=pid.pv;
  pid.pv+=dt*(-pid.pv+pid.out-pid.load)/2;
  push(pid.h[0],pid.sp); push(pid.h[1],pid.pv); push(pid.h[2],pid.out);
}
const pidUI = () => `<h2>🎛️ ${L('Simulasi Kontrol PID','PID Control Simulator','PID 控制仿真')}</h2>
<div class="grid"><div class="card" style="grid-column:1/-1">
<p class="mute">${L('Geser parameter dan lihat respons proses secara langsung.','Move the parameters and watch the process respond live.','拖动参数，实时观察过程响应。')}</p>
<canvas id="cPid" aria-label="PID"></canvas>
<div class="legend"><span><i style="background:#f59e0b"></i>SP</span><span><i style="background:#0a84ff"></i>PV</span><span><i style="background:#10b981"></i>OUT %</span></div>
<div class="grid"><div>${slider('sp','Setpoint',0,90,1,pid.sp)}${slider('kp','Kp',0,10,.1,pid.kp)}</div><div>${slider('ki','Ki',0,5,.1,pid.ki)}${slider('kd','Kd',0,2,.05,pid.kd)}</div></div>
<div class="row"><button class="btn main" id="dist" aria-pressed="${pid.load>0}">⚡ ${L('Gangguan beban','Load disturbance','负载扰动')}</button>
<button class="btn" id="pause">⏯ ${L('Jeda / Lanjut','Pause / Resume','暂停 / 继续')}</button>
<button class="btn" id="reset">↺ Reset</button></div></div></div>`;
function pidInit(){
  ['sp','kp','ki','kd'].forEach(k=>bind(k,pid,k));
  const draw=()=>chart('cPid',[[pid.h[0],'#f59e0b'],[pid.h[2],'#10b981'],[pid.h[1],'#0a84ff']],0,100);
  $('#dist').onclick=e=>{pid.load=pid.load?0:25;e.currentTarget.setAttribute('aria-pressed',pid.load>0)};
  $('#pause').onclick=()=>pid.run=!pid.run;
  $('#reset').onclick=()=>{Object.assign(pid,{sp:60,kp:2,ki:.8,kd:.2,pv:20,i:0,last:20,load:0,out:0,run:true,h:[[],[],[]]});render()};
  loop(()=>{if(pid.run)pidStep();draw()},100);
}
