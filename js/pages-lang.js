let card=0,flip=false,score=0,total=0;
function speak(text,code){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=code;u.rate=.85;speechSynthesis.speak(u);}
function langPage(focus){return{
 html:()=>hero(L('Bahasa','Languages','语言'),focus==='en'?L('Bahasa Inggris','English','英语'):focus==='zh'?L('Bahasa Mandarin','Mandarin Chinese','中文'):L('Komunikasi Lintas Bahasa','Cross-Language Communication','多语言沟通'),
  focus==='en'?L('Membaca dokumentasi teknis, manual instrumentasi, standar rekayasa, dan komunikasi profesional.','Reading technical documents, instrument manuals and engineering standards, plus professional communication.','阅读技术文件、仪表手册、工程标准，并进行职场沟通。'):
  focus==='zh'?L('Percakapan dan istilah teknis kelistrikan serta instrumentasi (电仪) dalam kerja operasional sehari-hari.','Conversation and electrical and instrumentation (电仪) terms in daily operations.','日常运行工作中的会话与电仪专业术语。'):
  L('Kamus teknis interaktif: Indonesia, Inggris, dan Mandarin.','Interactive technical glossary: Indonesian, English and Mandarin.','互动技术词汇：印尼语、英语和中文。'))
 +subCards('bahasa',['🇬🇧','🇨🇳'],[['Dokumentasi teknis dan komunikasi profesional.','Technical documents and professional communication.','技术文件与职场沟通。'],['Percakapan dan istilah 电仪.','Conversation and E&I terms.','会话与电仪术语。']])
 +`<h2>🃏 ${L('Kartu istilah (klik untuk membalik)','Flashcards (click to flip)','术语卡片（点击翻面）')}</h2><button class="flash" id="flash"></button>
 <div class="row"><button class="btn main" id="next">${L('Berikutnya','Next','下一个')} →</button><button class="btn" id="sEn">🔊 English</button><button class="btn" id="sZh">🔊 中文</button></div>
 <h2>🧠 ${L('Kuis cepat','Quick quiz','小测验')}</h2><div class="card"><h3 id="q"></h3><div class="row" id="opts"></div><div class="note" id="res" aria-live="polite"></div></div>`,
 init(){
  const show=()=>{const t=TERMS[card],front=focus==='en'?t[1]:t[2];$('#flash').innerHTML=flip?`<b>${focus==='en'?t[2]:t[1]}</b>${t[0]}<br>${t[2]} (${t[3]})`:`<b>${front}</b>${focus==='en'?'':t[3]}`};
  $('#flash').onclick=()=>{flip=!flip;show()};$('#next').onclick=()=>{card=(card+1)%TERMS.length;flip=false;show()};
  $('#sEn').onclick=()=>speak(TERMS[card][1],'en-US');$('#sZh').onclick=()=>speak(TERMS[card][2],'zh-CN');
  const m=focus==='en'?1:2, k=lang===m?0:lang;
  const quiz=()=>{const ans=Math.floor(Math.random()*TERMS.length),set=new Set([ans]);while(set.size<4)set.add(Math.floor(Math.random()*TERMS.length));
   $('#q').textContent=TERMS[ans][m]+' = ?';$('#opts').innerHTML='';let done=false;
   [...set].sort(()=>Math.random()-.5).forEach(i=>{const b=document.createElement('button');b.className='btn';b.textContent=TERMS[i][k];b.onclick=()=>{if(done)return;done=true;total++;if(i===ans)score++;
     $('#res').textContent=(i===ans?'✅ ':'❌ '+TERMS[ans][k]+' · ')+`${L('Skor','Score','得分')}: ${score}/${total}`;const n=document.createElement('button');n.className='btn main';n.textContent=L('Soal baru','New question','下一题');n.onclick=()=>{$('#res').textContent='';quiz()};$('#opts').append(n)};$('#opts').append(b)})};
  show();$('#res').textContent=`${L('Skor','Score','得分')}: ${score}/${total}`;quiz();
 }};}
PAGES.bahasa=langPage('');PAGES['lang-en']=langPage('en');PAGES['lang-zh']=langPage('zh');
