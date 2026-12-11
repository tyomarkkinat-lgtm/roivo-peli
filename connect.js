// ROIVO Business Survival · 02 CONNECT (putkipeli: tieto liikkeelle järjestelmästä toiseen)
{
const R=window.RBS,{SAVE,eur,SFX,DIFF,LEVELS,$,$t,pc}=R;
const LBL={'Laskutus':'Billing','Verkkokauppa':'Web shop','Tuotanto':'Production','Varasto':'Inventory','Myynti':'Sales','Vanha CRM':'Legacy CRM','Ostettu kirjanpito':'Acquired accounting','Talous':'Finance','Palkat':'Payroll'};
const lb=x=>R.LANG==='en'?(LBL[x]||x):x;
const N=1,E=2,S=4,W=8,OPP={1:4,2:8,4:1,8:2},DXY={1:[0,-1],2:[1,0],4:[0,1],8:[-1,0]};
const PIECES={H:E|W,V:N|S,NE:N|E,NW:N|W,SE:S|E,SW:S|W,X:15};
const ROT={H:'V',V:'H',NE:'SE',SE:'SW',SW:'NW',NW:'NE',X:'X'}; // käännös myötäpäivään
const PAIRS=[['CRM','Laskutus'],['Verkkokauppa','ERP'],['Tuotanto','Varasto'],['Myynti','Laskutus'],['Vanha CRM','ERP'],['Ostetun yhtiön kirjanpito','Talous'],['HR','Palkat']];
const PCOL=['#8FC9AE','#E5B65D','#FFC99C'];
const ROUNDS=[
  {name:$t('Yhdistä myynti ja laskutus','Connect sales and billing'),pairs:[[0,'CRM','Laskutus']],blocks:0,t0:28,cell:2.3,
   news:$t(['Rakenna putkisto lähdejärjestelmästä kohteeseen ennen kuin data lähtee liikkeelle.','Vedä pala ylhäältä kenttään. Pala kääntyy itsestään kohti viereistä putkea. Napauta asetettua palaa, jos se on väärin päin.','Jos tieto vuotaa putken päästä, se muuttuu käsityöksi ja prosessi epäonnistuu.'],['Build a pipeline from the source system to the target before the data starts moving.','Drag a piece from the top onto the field. It turns itself towards the neighbouring pipe. Tap a placed piece if it faces the wrong way.','If data leaks out of the end of a pipe, it turns into manual work and the process fails.'])},
  {name:$t('Poista manuaaliset tiedonsiirrot','Remove manual data transfers'),pairs:[[1,'Verkkokauppa','ERP']],blocks:4,t0:25,cell:2.1,
   news:$t(['Kentällä on manuaalisia Excel-siirtoja. Niiden läpi putkea ei voi rakentaa.','Joku avaa kesken kaiken uuden Excelin. Vilkkuva ruutu muuttuu esteeksi, ellei ehdi rakentaa siihen ensin.','Datapaketit tuovat lisärahaa, kun tieto kulkee niiden kautta.'],['The field has manual Excel transfers. You can’t build through them.','Someone opens a new spreadsheet mid-process. A flashing tile turns into an obstacle unless you build on it first.','Data packets pay extra when data flows through them.'])},
  {name:$t('Yhdistä tuotanto ja varastonhallinta','Connect production and inventory'),pairs:[[2,'Tuotanto','Varasto'],[3,'Myynti','Laskutus']],blocks:3,t0:30,cell:2.0,
   news:$t(['Kaksi tietovirtaa käynnistyy yhtä aikaa. Kumpikin pitää ohjata omaan kohteeseensa.','Virrat eivät saa koskettaa toisiaan. Rakenna ne rinnakkain.'],['Two data flows start at once. Each must reach its own target.','The flows must not touch. Build them side by side.'])},
  {name:$t('Automatisoi useita prosesseja','Automate several processes'),pairs:[[1,'Verkkokauppa','ERP'],[6,'HR','Palkat']],blocks:5,t0:27,cell:1.75,
   news:$t(['Virtaus on nopeampi ja esteitä on enemmän.','Väärään järjestelmään päätyvä tieto lasketaan vuodoksi.'],['Faster flow and more obstacles.','Data that ends up in the wrong system counts as a leak.'])},
  {name:$t('Yritysoston järjestelmät','Systems from an acquisition'),pairs:[[4,'Vanha CRM','ERP'],[5,'Ostettu kirjanpito','Talous'],[3,'Myynti','Laskutus']],blocks:5,t0:34,cell:1.6,
   news:$t(['Yritysoston mukana tuli kolme järjestelmää, jotka pitää liittää omiin.','Vanhat järjestelmät ja Excel-siirrot täyttävät kenttää.'],['An acquisition brought three systems that need connecting to yours.','Legacy systems and Excel transfers crowd the field.'])}
];
const UPG=[
  {id:'auto',name:$t('Automaatio','Automation'),max:3,price:[300,500,750],desc:l=>$t(`Virtaus alkaa ${(l+1)*4} sekuntia myöhemmin.`,`The flow starts ${(l+1)*4} seconds later.`)},
  {id:'map',name:$t('Prosessikartoitus','Process mapping'),max:2,price:[400,700],desc:l=>$t(`Purkaa ${l+1} manuaalista siirtoa ennen prosessin alkua.`,`Removes ${l+1} manual transfer${l?'s':''} before the process starts.`)},
  {id:'lib',name:$t('Integraatiokirjasto','Integration library'),max:3,price:[250,450,650],desc:l=>$t(`Varapaloja ${SPARE+l+1} kumpaakin (nyt ${SPARE+l}).`,`${SPARE+l+1} spare pieces of each kind (now ${SPARE+l}).`)},
  {id:'buf',name:$t('Puskurointi','Buffering'),max:2,price:[350,600],desc:l=>$t(`Tieto liikkuu ${(l+1)*12} % hitaammin.`,`Data moves ${(l+1)*12}% slower.`)},
  {id:'api',name:$t('Rajapintastandardi','API standard'),max:1,price:[450],desc:()=>$t('Jokainen pala, jonka läpi tieto kulkee, tuottaa 25 % enemmän.','Every piece the data flows through pays 25% more.')}
];
const HUMOR=[...$t(['Integraatio toimii, kunhan kukaan ei avaa Exceliä.','Tieto kulkee. Kukaan ei tiedä mihin.'],['Integration works, as long as nobody opens Excel.','Data is flowing. Nobody knows where.']),...R.C.humor];
const S_=64; // logiikan ruutukoko
const SPARE=2; // varapaloja kumpaakin lajia toimivan reitin lisäksi
const KIND={H:'S',V:'S',NE:'C',NW:'C',SE:'C',SW:'C'};
const KTYPES={S:['H','V'],C:['NE','SE','SW','NW']};
const KNAME={S:$t('Suora','Straight'),C:$t('Kulma','Corner')};
let api,G=null,raf=0,last=0,running=false;
const W2=()=>SAVE.w2,lv=id=>W2().up[id]||0;

function start(){
  api=R.mkScreen('w-connect','CONNECT','connect');
  api.stats([{k:'cash',label:$t('Kassa','Cash')},{k:'cd',label:$t('Virtaus alkaa','Flow starts')},{k:'eff',label:$t('Tehokkuus','Efficiency'),bar:1},{k:'proc',label:$t('Käsitellyt','Processed')}]);
  api.el.querySelector('.pz').onclick=()=>running&&pause();
  R.show('w-connect');requestAnimationFrame(()=>R.rulesFirst('w2',intro));
}
function stop(){running=false;cancelAnimationFrame(raf)}
function intro(){
  const r=W2().round,RD=ROUNDS[r];
  R.showPanel(`<div class="kick">CONNECT · ${$t('Prosessi','Process')} ${r+1}/5</div><h2>${RD.name}</h2><ul>${RD.news.map(n=>`<li>${n}</li>`).join('')}</ul>
  <div class="tip"><b>${$t('Roivon havainto','Roivo’s observation')}</b>${$t(['Kun järjestelmät eivät keskustele keskenään, tieto kulkee ihmisten kautta: kopioimalla, liittämällä ja sähköpostilla.','Jokainen manuaalinen tiedonsiirto on piilokustannus ja virheen paikka. Ne löytyvät, kun prosessi kartoitetaan.','Integraatio ilman omistajaa toimii, kunnes jokin muuttuu. Sen jälkeen kukaan ei tiedä, kenen asia korjaus on.','Automaatio kannattaa rakentaa vasta, kun prosessi on selvä. Muuten automatisoidaan sekava tapa toimia.','Yritysostossa järjestelmien yhteensopivuus selviää usein vasta kaupan jälkeen. Roivon IT360-kartoitus tekee sen näkyväksi etukäteen.'],['When systems don’t talk to each other, data moves through people: copy, paste and email.','Every manual data transfer is a hidden cost and a place for errors. You find them by mapping the process.','An integration without an owner works until something changes. Then nobody knows whose job the fix is.','Build automation only once the process is clear. Otherwise you automate a messy way of working.','In an acquisition, system compatibility often only becomes clear after the deal. Roivo’s IT360 assessment makes it visible beforehand.'])[r]}</div>
  <p class="small">${$t('Vedä paloja ylhäältä kenttään. Varastossa on aina tarpeeksi paloja yhteyteen ja lisäksi varapaloja. Pidä palaa pohjassa, niin se palaa varastoon. Kun putki on valmis, käynnistä virtaus itse ja saat bonuksen jäljellä olevasta ajasta.','Drag pieces from the top onto the field. There are always enough pieces for the connection, plus spares. Long-press a piece to put it back. When the pipe is ready, start the flow yourself and earn a bonus for the time left.')}</p>
  <div class="row"><button class="btn" id="go">${$t('Aloita prosessi','Start process')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="toHub">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#rl').onclick=()=>R.rules('w2',intro);
  $('#go').onclick=()=>{R.hidePanel();newRound()};$('#toHub').onclick=R.toHub;
}
function rnd(n){return Math.floor(Math.random()*n)}
function layout(){
  const st=api.stage,land=st.clientWidth>=st.clientHeight*.9;
  const COLS=land?10:7,ROWS=land?6:8;
  const qW=land?S_*1.7:0,qH=land?0:S_*1.7;
  return{COLS,ROWS,land,qW,qH,W:COLS*S_+qW,H:ROWS*S_+qH};
}
function newRound(){
  const r=W2().round,RD=ROUNDS[r],D=DIFF[SAVE.diff],L=layout();
  const fc=R.fitCanvas(api,L.W,L.H);
  G={r,RD,D,L,x:fc.x,sc:fc.sc,t:0,cash0:SAVE.cash,grid:[],srcs:[],tgts:[],flows:[],queue:[],phase:'build',
    cd:RD.t0+lv('auto')*4,cellT:RD.cell/D.speed*(1+lv('buf')*.12),stock:{S:0,C:0},sel:'S',drag:null,placed:0,used:0,proc:0,fast:false,hover:null,floats:[],
    stats:W2().stats||{fails:0,eff:[],replaced:0,cdBonus:0},bonus:[],pend:null,nextEx:7+Math.random()*3,combo:0,lastPl:-9,shake:0,parts:[],rots:0,press:null};
  for(let y=0;y<L.ROWS;y++){G.grid.push([]);for(let x=0;x<L.COLS;x++)G.grid[y].push(null)}
  // lähteet ja kohteet
  const rows=a=>{const s=new Set();while(s.size<a)s.add(rnd(L.ROWS));return[...s]};
  let ok=false,tries=0;
  while(!ok&&tries++<60){
    // kohteet samaan järjestykseen kuin lähteet, jotta virtojen ei tarvitse risteytyä
    const sr=rows(RD.pairs.length),tr=rows(RD.pairs.length).sort((a,b)=>a-b),ord=[...sr].sort((a,b)=>a-b);
    G.srcs=RD.pairs.map((p,i)=>({x:0,y:sr[i],label:lb(p[1]),pair:i}));G.tgts=RD.pairs.map((p,i)=>({x:L.COLS-1,y:tr[ord.indexOf(sr[i])],label:lb(p[2]),pair:i}));
    for(let y=0;y<L.ROWS;y++)for(let x=0;x<L.COLS;x++)G.grid[y][x]=null;
    let b=RD.blocks;while(b>0){const x=1+rnd(L.COLS-2),y=rnd(L.ROWS);if(!G.grid[y][x]&&!(x===1&&G.srcs.some(s=>s.y===y))&&!(x===L.COLS-2&&G.tgts.some(t=>t.y===y))){G.grid[y][x]={block:true,legacy:r>=4&&Math.random()<.5};b--}}
    ok=!!solve();
  }
  // prosessikartoitus purkaa esteitä
  let m=lv('map');for(let y=0;y<L.ROWS&&m>0;y++)for(let x=0;x<L.COLS&&m>0;x++)if(G.grid[y][x]&&G.grid[y][x].block){G.grid[y][x]=null;m--}
  // datapaketit: lisärahaa, kun tieto kulkee ruudun kautta
  let nb=r===0?1:Math.min(3,1+Math.ceil(r/2)),tr2=0;
  while(nb>0&&tr2++<200){const x=1+rnd(L.COLS-2),y=rnd(L.ROWS);if(!G.grid[y][x]&&!G.bonus.some(b=>b.x===x&&b.y===y)){G.bonus.push({x,y,v:Math.round(90*(1+r*.25)*D.cash)});nb--}}
  {const need=solve()||{S:6,C:6},sp=SPARE+lv('lib');G.stock={S:need.S+sp,C:need.C+sp}}
  api.clearLog();
  if(lv('map'))api.log('ok',$t(`Prosessikartoitus purki ${Math.min(lv('map'),RD.blocks)} manuaalista siirtoa.`,`Process mapping removed ${Math.min(lv('map'),RD.blocks)} manual transfer(s).`));
  if(RD.blocks-lv('map')>0)api.log('warn',R.C.log.excel);
  api.log('info',`${$t('Rakenna yhteys','Build the connection')}: ${RD.pairs.map(p=>lb(p[1])+' → '+lb(p[2])).join(', ')}.`);
  api.round(`${$t('Prosessi','Process')} ${r+1}/5<span class="rn"> · ${RD.name}</span>`);
  ctrls();running=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
// etsii toimivan reitin jokaiselle virralle (ei risteyksiä) ja laskee tarvittavat palat
function solve(){
  const L=G.L,n=G.srcs.length,perms=n===1?[[0]]:n===2?[[0,1],[1,0]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  for(const pm of perms){const used=new Set(),need={S:0,C:0};let fail=false;
    for(const i of pm){const sy=G.srcs[i].y,ty=G.tgts[i].y,res=new Set();
      G.srcs.forEach((s,k)=>{if(k!==i){res.add('1,'+s.y);res.add((L.COLS-2)+','+G.tgts[k].y)}});
      const free=(x,y)=>x>=1&&x<=L.COLS-2&&y>=0&&y<L.ROWS&&!(G.grid[y][x]&&G.grid[y][x].block)&&!used.has(x+','+y)&&!res.has(x+','+y);
      if(!free(1,sy)){fail=true;break}
      const prev=new Map([['1,'+sy,null]]),q=[[1,sy]];let hit=false;
      while(q.length){const [x,y]=q.shift();if(x===L.COLS-2&&y===ty){hit=true;break}
        for(const d of[2,1,4,8]){const nx=x+DXY[d][0],ny=y+DXY[d][1],k=nx+','+ny;if(prev.has(k)||!free(nx,ny))continue;prev.set(k,x+','+y);q.push([nx,ny])}}
      if(!hit){fail=true;break}
      const path=[];for(let k=(L.COLS-2)+','+ty;k;k=prev.get(k))path.unshift(k.split(',').map(Number));
      path.forEach((p,k)=>{used.add(p[0]+','+p[1]);const a=k?path[k-1]:[p[0]-1,p[1]],b=k<path.length-1?path[k+1]:[p[0]+1,p[1]];if(a[0]===b[0]||a[1]===b[1])need.S++;else need.C++})}
    if(!fail)return need}
  return null;
}
function ctrls(){
  const c=api.ctrl(`<button id="cGo">${G.phase==='build'?$t('Käynnistä','Start flow'):$t('Kiihdytä','Speed up')}</button>`);
  c.querySelector('#cGo').onclick=()=>{if(G.phase==='build')startFlow(true);else{G.fast=!G.fast;c.querySelector('#cGo').classList.toggle('on',G.fast)}};
  
  const fc=R.fitCanvas(api,G.L.W,G.L.H);G.x=fc.x;G.sc=fc.sc;
}
function startFlow(manual){
  if(G.phase!=='build')return;G.phase='flow';
  if(manual&&G.cd>0){const b=Math.round(G.cd*10*G.D.cash);SAVE.cash+=b;G.stats.cdBonus+=b;api.log('ok',$t(`Virtaus käynnistetty etuajassa. Bonus ${eur(b)}.`,`Flow started early. Bonus ${eur(b)}.`))}
  G.cd=0;G.flows=G.srcs.map(s=>({pair:s.pair,x:0,y:s.y,entry:W,exit:E,prog:0,done:false}));
  api.log('warn',$t('Data liikkuu. Työjono purkautuu putkiston kautta.','Data is moving. The work queue drains through your pipes.'));SFX.warn();ctrls();
}
function exitOf(type,entry){if(type==='X')return OPP[entry];const m=PIECES[type]&~entry;return m}
function loop(now){
  if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);if(running){draw();raf=requestAnimationFrame(loop)}
}
function update(dt){
  G.t+=dt;G.floats=G.floats.filter(f=>(f.l-=dt)>0);G.shake=Math.max(0,G.shake-dt);
  G.parts=G.parts.filter(p=>(p.l-=dt)>0);for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt}
  if(G.r>=1)excelEvent(dt);
  if(G.phase==='build'){G.cd-=dt;
    if(G.cd<6&&!G.warned){const open=G.srcs.map((s,i)=>i).filter(i=>!trace(i).ok);if(open.length){G.warned=true;api.log('warn',$t(`Kesken: ${open.map(i=>lb(G.RD.pairs[i][1])+' → '+lb(G.RD.pairs[i][2])).join(', ')}. Vilkkuva ruutu näyttää, mistä putki jatkuu.`,`Not finished: ${open.map(i=>lb(G.RD.pairs[i][1])+' → '+lb(G.RD.pairs[i][2])).join(', ')}. The flashing tile shows where the pipe continues.`))}}
    if(G.cd<=0)startFlow(false)}
  else{
    const sp=G.fast?3.2:1;
    for(const f of G.flows){if(f.done)continue;f.prog+=dt*sp/G.cellT;
      if(f.prog>=1){f.prog=0;advance(f);if(!running)return}}
    if(G.flows.every(f=>f.done))return roundDone();
  }
  if(Math.random()<dt/25)api.log('info',HUMOR[rnd(HUMOR.length)]);
  hud();
}
function excelEvent(dt){
  const L=G.L;
  if(G.pend){G.pend.t-=dt;if(G.pend.t<=0){const {x,y}=G.pend;G.pend=null;
      if(!G.grid[y][x]&&!G.flows.some(f=>!f.done&&f.x===x&&f.y===y)){G.grid[y][x]={block:true};G.bonus=G.bonus.filter(b=>!(b.x===x&&b.y===y));G.stock.S++;G.stock.C++;G.shake=.25;SFX.hit();api.log('warn',$t('Uusi Excel-siirto ilmestyi kentälle. Kiertotietä varten sait yhden suoran ja yhden kulman lisää.','A new spreadsheet transfer appeared on the field. You got one extra straight and one extra corner for the detour.'))}}
    return}
  G.nextEx-=dt;if(G.nextEx>0)return;G.nextEx=Math.max(5,9-G.r)+Math.random()*3;
  for(let i=0;i<40;i++){const x=1+rnd(L.COLS-2),y=rnd(L.ROWS);if(G.grid[y][x]||G.bonus.some(b=>b.x===x&&b.y===y))continue;
    if(G.flows.some(f=>!f.done&&Math.abs(f.x-x)+Math.abs(f.y-y)<2))continue;
    G.grid[y][x]={block:true};const ok=!!solve();G.grid[y][x]=null;if(!ok)continue;
    G.pend={x,y,t:2.6,max:2.6};SFX.warn();api.log('warn',$t('Joku avaa Exceliä. Rakenna vilkkuvaan ruutuun ennen kuin se jumittuu.','Someone is opening a spreadsheet. Build on the flashing tile before it locks.'));return}
}
function burst(px,py,col,n=14){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=50+Math.random()*120;G.parts.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:.7,c:col})}}
function advance(f){
  const L=G.L,[dx,dy]=DXY[f.exit],nx=f.x+dx,ny=f.y+dy,ent=OPP[f.exit];
  const tg=G.tgts.find(t=>t.x===nx&&t.y===ny);
  if(tg){if(tg.pair===f.pair&&ent===W){f.done=true;f.x=nx;f.y=ny;burst((nx+.5)*S_,(ny+.5)*S_,PCOL[f.pair],26);const b=Math.round(250*(1+G.r*.2)*G.D.cash);SAVE.cash+=b;api.log('ok',`${R.C.log.integrationOk} ${lb(G.RD.pairs[f.pair][1])} → ${lb(G.RD.pairs[f.pair][2])}, bonus ${eur(b)}.`);SFX.win();return}
    return leak($t(`Tieto päätyi väärään järjestelmään (${tg.label})`,`Data ended up in the wrong system (${tg.label})`))}
  if(nx<1||ny<0||ny>=L.ROWS||nx>L.COLS-2)return leak($t('Putki päättyi kentän reunaan','The pipe ran into the edge of the field'));
  const c=G.grid[ny][nx];
  if(!c)return leak($t('Putki päättyi tyhjään','The pipe ended in nothing'));
  if(c.block)return leak($t('Tieto törmäsi manuaaliseen Excel-siirtoon','Data hit a manual Excel transfer'));
  if(!(PIECES[c.type]&ent))return leak($t('Palat eivät sovi yhteen','The pieces don’t fit together'));
  if(c.type==='X'){const ax=(ent===E||ent===W)?'h':'v';c.ax=c.ax||{};if(c.ax[ax])return leak($t('Risteys oli jo käytössä','The crossing was already in use'));c.ax[ax]=f.pair+1}
  else{if(c.fill)return leak($t('Kaksi virtaa samassa putkessa','Two flows in the same pipe'));}
  if(!c.fill){G.used++}
  c.fill=c.fill||[];c.fill.push({pair:f.pair,entry:ent,exit:exitOf(c.type,ent)});
  f.x=nx;f.y=ny;f.entry=ent;f.exit=exitOf(c.type,ent);
  const v=Math.round(30*(1+G.r*.15)*G.D.cash*(1+.25*lv('api')));SAVE.cash+=v;G.proc++;G.floats.push({x:(nx+.5)*S_+G.L.qW,y:ny*S_+G.L.qH+10,t:'+'+v+' €',l:.9});SFX.coin();
  const bi=G.bonus.findIndex(b=>b.x===nx&&b.y===ny);if(bi>=0){const b=G.bonus.splice(bi,1)[0];SAVE.cash+=b.v;G.floats.push({x:(nx+.5)*S_+G.L.qW,y:ny*S_+G.L.qH-14,t:$t('Datapaketti','Data packet')+' +'+b.v+' €',l:1.4,big:1});burst((nx+.5)*S_,(ny+.5)*S_,'#E5B65D',18);SFX.win()}
  G.cellT*=.985; // virta kiihtyy, mitä pidemmälle se pääsee
}
function leak(why){
  G.shake=.4;running=false;G.stats.fails++;W2().stats=G.stats;SAVE.cash=G.cash0;R.persist();SFX.hit();R.track('round_fail',{world:2,round:G.r+1});
  draw();
  R.showPanel(`<div class="kick">CONNECT · ${$t('Prosessi','Process')} ${G.r+1}/5</div><h2>${$t('Tieto vuoti käsityöksi','Data leaked into manual work')}</h2><p>${why}. ${$t('Joku joutuu nyt siirtämään tiedot käsin. Kassa palautuu prosessin alun tilanteeseen.','Someone now has to move the data by hand. Your cash resets to the start of the process.')}</p><p class="small">${$t('Vinkki: rakenna putki ensin valmiiksi ja käynnistä virtaus vasta sitten. Väärin päin olevaa palaa napautetaan, ja turhan palan saa takaisin varastoon pitämällä sitä pohjassa.','Tip: finish the pipe first and only then start the flow. Tap a piece that faces the wrong way, and long-press a piece you don’t need to put it back.')}</p><div class="row"><button class="btn" id="again">${$t('Yritä uudelleen','Try again')}</button><button class="btn ghost" id="hbx">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#again').onclick=()=>{R.hidePanel();newRound()};$('#hbx').onclick=R.toHub;
}
function eff(){return G.placed?Math.round(G.used/G.placed*100):100}
function hud(){
  api.set('cash',eur(SAVE.cash));
  api.set('cd',G.phase==='build'?Math.ceil(G.cd)+' s':$t('Käynnissä','Running'));
  const e=eff();api.set('eff',pc(e),e,e<50?'var(--terra)':e<75?'var(--gold)':'var(--green)');
  api.set('proc',G.proc+$t(' tilausta',' orders'));
}
function roundDone(){
  running=false;const e=eff();G.stats.eff.push(e);
  const bonus=Math.round(e*5*G.D.cash);SAVE.cash+=bonus;
  const w=W2();w.score+=Math.max(100,Math.round(G.proc*60+e*25+G.stats.cdBonus/4));w.stats=G.stats;w.round=G.r+1;w.time=(w.time||0)+G.t;
  R.track('round_complete',{world:2,round:G.r+1,secs:Math.round(G.t)});R.persist();draw();
  if(w.round>=5)return finish();
  R.shop2({wk:'w2',kick:$t(`Prosessi ${w.round}/5 valmis · Tehokkuusbonus +${eur(bonus)}`,`Process ${w.round}/5 complete · Efficiency bonus +${eur(bonus)}`),title:$t(`Investoi ennen prosessia ${w.round+1}`,`Invest before process ${w.round+1}`),text:$t('Parannukset ovat pysyviä koko Connect-maailman ajan.','Upgrades last for the whole Connect world.'),
    upg:UPG,lv,buy:id=>{w.up[id]=lv(id)+1},next:`${$t('Prosessi','Process')} ${w.round+1}: ${ROUNDS[w.round].name}`,onNext:intro});
}
function finish(){
  const w=W2();w.done=true;w.best=Math.max(w.best||0,w.score);R.track('world_complete',{world:2,score:w.score,mins:Math.round((w.time||0)/60)});R.persist();
  const s=w.stats,avgE=s.eff.length?s.eff.reduce((a,b)=>a+b,0)/s.eff.length:60;
  const upTot=UPG.reduce((a,u)=>a+lv(u.id)/u.max,0)/UPG.length;
  const v=avgE*.5+Math.max(0,100-s.fails*15)*.3+upTot*100*.2,idx=v<35?0:v<50?1:v<65?2:v<80?3:4;
  const [pName,pText]=avgE>=80?$t(['Integraattori','Rakensit lyhyitä ja siistejä yhteyksiä ilman turhia paloja.'],['Integrator','You built short, clean connections without wasted pieces.']):s.fails>=3?$t(['Kokeilija','Opit virheistä. Jokainen vuoto näytti, missä tieto pysähtyy.'],['Experimenter','You learned from mistakes. Every leak showed where data gets stuck.']):lv('map')+lv('auto')>=3?$t(['Prosessikehittäjä','Selvitit ensin prosessin ja automatisoit vasta sitten.'],['Process Developer','You mapped the process first and automated after.']):$t(['Tasapainoinen IT-johtaja','Yhdistit järjestelmät ja pidit työjonon hallinnassa.'],['Balanced IT Leader','You connected the systems and kept the work queue under control.']);
  R.worldEnd({key:'w2',num:'02',world:'Connect',title:'Data Connector',img:'connect',score:w.score,idx,pName,pText,next:'Optimize',
    dims:{prod:avgE,sec:100-s.fails*15,cost:100-(s.replaced||0)*6},
    line:$t('Sain tiedon liikkumaan ilman manuaalisia siirtoja.','I got the data moving without manual transfers.'),levelNote:$t('Taso lasketaan tehokkuudesta, vuodoista ja investoinneista.','The level is based on efficiency, leaks and investments.'),
    real:$t([`<b>Manuaaliset siirrot.</b> Keskimääräinen tehokkuutesi oli ${Math.round(avgE)} %. Oikeassa yrityksessä jokainen kopioi ja liitä -vaihe on työtä, jota kukaan ei laske kustannukseksi.`,
      `<b>Prosessikartoitus.</b> ${lv('map')?'Purit esteitä ennen rakentamista.':'Rakensit esteiden ympäri ilman kartoitusta.'} Roivon IT360-kartoitus näyttää, missä tieto pysähtyy ja mitkä järjestelmät eivät keskustele keskenään.`,
      `<b>Omistajuus.</b> Pelissä yksi vuoto pysäytti koko prosessin. Roivo määrittää jokaiselle integraatiolle omistajan, jotta vika korjataan ennen kuin työjono kasvaa.`],[`<b>Manual transfers.</b> Your average efficiency was ${Math.round(avgE)}%. In a real company, every copy-and-paste step is work nobody counts as a cost.`,
      `<b>Process mapping.</b> ${lv('map')?'You cleared obstacles before building.':'You built around obstacles without mapping first.'} Roivo’s IT360 assessment shows where data gets stuck and which systems don’t talk to each other.`,
      `<b>Ownership.</b> In the game, a single leak stopped the whole process. Roivo assigns an owner to every integration so faults get fixed before the work queue grows.`])});
}
function pause(){running=false;R.showPanel(`<div class="kick">${$t('Tauko','Paused')}</div><h2>${$t('Prosessi pysäytetty','Process paused')}</h2>${R.note('w2')}<div class="row"><button class="btn" id="res">${$t('Jatka','Resume')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="rst">${$t('Aloita prosessi alusta','Restart process')}</button><button class="btn ghost" id="hb">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#rl').onclick=()=>R.rules('w2',pause);$('#res').onclick=()=>{R.hidePanel();running=true;last=performance.now();raf=requestAnimationFrame(loop)};$('#rst').onclick=()=>{SAVE.cash=G.cash0;R.hidePanel();newRound()};$('#hb').onclick=()=>{SAVE.cash=G.cash0;R.persist();R.toHub()}}

// ---------- syöte ----------
function cellAt(e){const r=api.cv.getBoundingClientRect(),lx=(e.clientX-r.left)/G.sc-G.L.qW,ly=(e.clientY-r.top)/G.sc-G.L.qH;return[Math.floor(lx/S_),Math.floor(ly/S_)]}
// seuraa virran reittiä lähteestä asetettujen palojen läpi. ok = yhteys valmis.
// muuten end = ruutu, josta putki jatkuu, tai bad = pala, joka katkaisee putken
function trace(i){
  const L=G.L,s=G.srcs[i],seen=new Set();let x=0,y=s.y,exit=E,last=null;
  for(let n=0;n<200;n++){const [dx,dy]=DXY[exit],nx=x+dx,ny=y+dy,ent=OPP[exit];
    const tg=G.tgts.find(t=>t.x===nx&&t.y===ny);
    if(tg)return tg.pair===i&&ent===W?{ok:true,last}:{ok:false,bad:last};
    if(nx<1||nx>L.COLS-2||ny<0||ny>=L.ROWS)return{ok:false,bad:last};
    const c=G.grid[ny][nx];
    if(c&&c.block)return{ok:false,bad:last};
    if(!c)return{ok:false,end:[nx,ny],entry:ent,last};
    if(!(PIECES[c.type]&ent)||seen.has(nx+','+ny))return{ok:false,bad:[nx,ny]};
    seen.add(nx+','+ny);x=nx;y=ny;last=[x,y];exit=exitOf(c.type,ent)}
  return{ok:false,bad:last};
}
// askelmatka maaliruutuun Excel-esteiden ohi
function distTo(tx,ty){const L=G.L,d=new Map([[tx+','+ty,0]]),q=[[tx,ty]];
  while(q.length){const [x,y]=q.shift(),v=d.get(x+','+y);for(const k of[1,2,4,8]){const nx=x+DXY[k][0],ny=y+DXY[k][1],key=nx+','+ny;
    if(nx<1||nx>L.COLS-2||ny<0||ny>=L.ROWS||d.has(key)||(G.grid[ny][nx]&&G.grid[ny][nx].block))continue;d.set(key,v+1);q.push([nx,ny])}}return d}
// pala kääntyy itsestään kohti viereistä putkea, lähdettä tai kohdetta
function orient(kind,x,y){
  // jos ruutu jatkaa keskeneräistä putkea, pala jatkaa sitä kohti oikeaa kohdetta
  for(let i=0;i<G.srcs.length;i++){const t=trace(i);if(t.ok||!t.end||t.end[0]!==x||t.end[1]!==y)continue;
    const ty=G.tgts[i].y,dist=distTo(G.L.COLS-2,ty);let best=null,bs=1e9;
    for(const tp of KTYPES[kind]){if(!(PIECES[tp]&t.entry))continue;const out=PIECES[tp]&~t.entry,nx=x+DXY[out][0],ny=y+DXY[out][1];
      let sc=(x===G.L.COLS-2&&y===ty&&out===E)?-100:dist.has(nx+','+ny)?dist.get(nx+','+ny):500;
      const nb=G.grid[ny]&&G.grid[ny][nx];if(nb&&nb.type&&!(PIECES[nb.type]&OPP[out]))sc+=50;
      if(sc<bs){bs=sc;best=tp}}
    if(best)return best}
  return orientNear(kind,x,y);
}
function orientNear(kind,x,y){
  const L=G.L,src=G.srcs.reduce((a,b)=>Math.abs(b.y-y)<Math.abs(a.y-y)?b:a),ty=G.tgts[src.pair].y;let best=KTYPES[kind][0],bs=-99;
  for(const t of KTYPES[kind]){let sc=0;
    for(const d of[1,2,4,8]){if(!(PIECES[t]&d))continue;const nx=x+DXY[d][0],ny=y+DXY[d][1];
      if(ny<0||ny>=L.ROWS){sc-=2;continue}
      if(nx===0){sc+=d===W&&G.srcs.some(o=>o.y===ny)?3:-2;continue}
      if(nx===L.COLS-1){sc+=d===E&&G.tgts.some(o=>o.y===ny)?3:-2;continue}
      const c=G.grid[ny][nx];if(c&&c.block){sc-=2;continue}
      if(c&&c.type){sc+=PIECES[c.type]&OPP[d]?3:-.5;continue}
      sc+=d===E?.3:(d===S&&ty>y)||(d===N&&ty<y)?.2:0}
    if(sc>bs){bs=sc;best=t}}
  return best;
}
function put(kind,x,y){
  const L=G.L;if(x<1||x>L.COLS-2||y<0||y>=L.ROWS)return;
  if(G.flows.some(f=>!f.done&&f.x===x&&f.y===y))return;
  const old=G.grid[y][x];if(old&&(old.block||old.fill))return;
  if(old){if(KIND[old.type]===kind&&G.stock[kind]<=0)return;G.grid[y][x]=null;G.stock[KIND[old.type]]++;G.placed--;G.stats.replaced++}
  if(G.stock[kind]<=0){if(old){G.grid[y][x]=old;G.stock[KIND[old.type]]--;G.placed++}api.log('warn',$t(`${KNAME[kind]}-palat loppuivat. Pidä turhaa palaa pohjassa, niin se palaa varastoon.`,`Out of ${KNAME[kind].toLowerCase()} pieces. Long-press a piece you don’t need to put it back.`));SFX.warn();return}
  G.stock[kind]--;G.grid[y][x]={type:orient(kind,x,y)};G.placed++;SFX.buy();
  if(G.pend&&G.pend.x===x&&G.pend.y===y){G.pend=null;const v=Math.round(40*G.D.cash);SAVE.cash+=v;G.floats.push({x:(x+.5)*S_+L.qW,y:y*S_+L.qH,t:$t('Ehdit ensin','Just in time')+' +'+v+' €',l:1.2,big:1});api.log('ok',$t('Ehdit ensin. Excel jäi avaamatta.','Just in time. The spreadsheet stayed closed.'))}
  G.combo=G.t-G.lastPl<1.6?Math.min(5,G.combo+1):0;G.lastPl=G.t;
  if(G.combo>=2){const v=G.combo*5;SAVE.cash+=v;G.floats.push({x:(x+.5)*S_+L.qW,y:y*S_+L.qH-4,t:`x${G.combo} +${v} €`,l:.8})}
}
function tapCell(x,y){const c=G.grid[y]&&G.grid[y][x];if(c&&c.type&&!c.fill){c.type=ROT[c.type];G.rots++;SFX.shield();return}if(!c)put(G.sel,x,y)}
function takeBack(x,y){const c=G.grid[y]&&G.grid[y][x];if(!c||!c.type||c.fill)return;G.grid[y][x]=null;G.stock[KIND[c.type]]++;G.placed--;G.stats.replaced++;SFX.warn()}
// palavaraston paikat (logiikan koordinaatit)
function slots(){const L=G.L,z=S_*1.15;return L.land?[{k:'S',x:(L.qW-z)/2,y:34,z},{k:'C',x:(L.qW-z)/2,y:34+z+16,z}]:[{k:'S',x:10,y:26,z},{k:'C',x:20+z,y:26,z}]}
function lpos(e){const r=api.cv.getBoundingClientRect();return[(e.clientX-r.left)/G.sc,(e.clientY-r.top)/G.sc]}
function cellAt(e){const [lx,ly]=lpos(e);return[Math.floor((lx-G.L.qW)/S_),Math.floor((ly-G.L.qH)/S_)]}
function trayAt(e){const [lx,ly]=lpos(e);const o=slots().find(o=>lx>=o.x-6&&lx<=o.x+o.z+6&&ly>=o.y-6&&ly<=o.y+o.z+6);return o?o.k:null}
addEventListener('pointerdown',e=>{if(!G||!running||e.target!==api.cv)return;
  const k=trayAt(e);if(k){const [lx,ly]=lpos(e);G.sel=k;G.drag={kind:k,x0:lx,y0:ly,x:lx,y:ly,moved:false};try{api.cv.setPointerCapture(e.pointerId)}catch(_){}return}
  const [x,y]=cellAt(e),c=G.grid[y]&&G.grid[y][x];
  if(c&&c.type&&!c.fill)G.press={x,y,timer:setTimeout(()=>{if(G.press){takeBack(x,y);G.press=null}},520)};else{G.press=null;tapCell(x,y)}});
addEventListener('pointermove',e=>{if(!G)return;
  if(G.drag){const [lx,ly]=lpos(e);G.drag.x=lx;G.drag.y=ly;if(Math.hypot(lx-G.drag.x0,ly-G.drag.y0)>10)G.drag.moved=true;G.hover=cellAt(e);return}
  if(e.target!==api.cv)return;G.hover=cellAt(e)});
addEventListener('pointerup',e=>{if(!G)return;
  if(G.drag){const d=G.drag;G.drag=null;if(d.moved&&running){const [x,y]=cellAt(e);put(d.kind,x,y)}return}
  if(!G.press)return;clearTimeout(G.press.timer);const {x,y}=G.press;G.press=null;if(running)tapCell(x,y)});
addEventListener('pointercancel',()=>{if(!G)return;G.drag=null;if(G.press){clearTimeout(G.press.timer);G.press=null}});
addEventListener('keydown',e=>{if(!api||!api.el.classList.contains('on')||$('#ov').classList.contains('on'))return;
  if(e.key==='p'||e.key==='Escape'){running&&pause()}
  if(e.key===' '&&running){e.preventDefault();G.phase==='build'?startFlow(true):(G.fast=!G.fast)}
  if(e.key==='1'&&running)G.sel='S';if(e.key==='2'&&running)G.sel='C'});
addEventListener('resize',()=>{if(G&&running&&api.el.classList.contains('on')){const L=layout();if(L.land!==G.L.land){running=false;SAVE.cash=G.cash0;intro()}else{const fc=R.fitCanvas(api,G.L.W,G.L.H);G.x=fc.x;G.sc=fc.sc}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&api.el.classList.contains('on'))pause()});

// ---------- piirto ----------
const MID={1:[.5,0],2:[1,.5],4:[.5,1],8:[0,.5]};
function bez(p0,c,p2,t){const u=1-t;return[u*u*p0[0]+2*u*t*c[0]+t*t*p2[0],u*u*p0[1]+2*u*t*c[1]+t*t*p2[1]]}
function seg(x,px,py,a,b,w,col,t1=1){ // a,b sivut
  const p0=[px+MID[a][0]*S_,py+MID[a][1]*S_],p2=[px+MID[b][0]*S_,py+MID[b][1]*S_],c=[px+S_/2,py+S_/2];
  x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...p0);const n=12;for(let i=1;i<=n*t1;i++)x.lineTo(...bez(p0,c,p2,i/n));if(t1<1)x.lineTo(...bez(p0,c,p2,t1));x.stroke();
}
function sides(m){return[1,2,4,8].filter(d=>m&d)}
function drawPiece(x,type,px,py,alpha=1){
  x.globalAlpha=alpha;x.lineCap='round';
  const pairs=type==='X'?[[N,S],[E,W]]:[sides(PIECES[type])];
  for(const [a,b] of pairs){seg(x,px,py,a,b,S_*.38,'#5a2c24');seg(x,px,py,a,b,S_*.28,'#b8613f');seg(x,px,py,a,b,S_*.08,'rgba(255,201,156,.45)')}
  // laipat
  for(const d of sides(PIECES[type])){const [mx,my]=MID[d];x.fillStyle='#DC7B60';const hor=d===E||d===W;x.fillRect(px+mx*S_-(hor?3:S_*.22),py+my*S_-(hor?S_*.22:3),hor?6:S_*.44,hor?S_*.44:6)}
  x.globalAlpha=1;
}
function draw(){
  const x=G.x,L=G.L,ox=L.qW,oy=L.qH;
  x.clearRect(0,0,L.W,L.H);
  // jono
  x.fillStyle='rgba(7,3,28,.88)';x.fillRect(0,0,L.land?L.qW:L.W,L.land?L.H:L.qH);
  x.textAlign='left';
  for(const o of slots()){const on=G.sel===o.k,n=G.stock[o.k];
    x.fillStyle=on?'rgba(229,182,93,.14)':'rgba(255,255,255,.03)';x.strokeStyle=on?'#E5B65D':'rgba(255,201,156,.25)';x.lineWidth=on?2.5:1.5;R.rr(x,o.x,o.y,o.z,o.z,10);x.fill();x.stroke();
    const sc=.62;x.save();x.translate(o.x+(o.z-S_*sc)/2,o.y+6);x.scale(sc,sc);drawPiece(x,o.k==='S'?'H':'SW',0,0,n>0?1:.3);x.restore();
    x.font='800 13px Figtree';x.textAlign='center';x.fillStyle=n>0?'#f6e7da':'#8a7a70';x.fillText(`${KNAME[o.k]} ×${n}`,o.x+o.z/2,o.y+o.z-7)}
  x.fillStyle='#E5B65D';x.font='800 14px Figtree';x.textAlign='left';
  const hints=[$t('Vedä pala kenttään tai vanhan päälle','Drag onto the field or over a piece'),$t('Vilkkuva ruutu: jatka tästä','Flashing tile: continue here'),$t('Punainen ↻: napauta, käännä','Red ↻: tap to rotate')];
  if(L.land){const s0=slots();let y0=s0[1].y+s0[1].z+26;x.font='700 12px Figtree';x.fillStyle='#b9a3a0';
    for(const h of hints){let line='';for(const w of h.split(' ')){const t=line?line+' '+w:w;if(x.measureText(t).width>L.qW-14&&line){x.fillText(line,8,y0);y0+=15;line=w}else line=t}x.fillText(line,8,y0);y0+=22}}
  else{const x0=34+S_*2.3;x.fillText($t('PALAVARASTO','PIECES'),x0,30);x.font='600 13px Figtree';x.fillStyle='#b9a3a0';hints.forEach((h,i)=>x.fillText(h,x0,52+i*19))}
  x.save();if(G.shake>0)x.translate((Math.random()-.5)*10*G.shake/.4,(Math.random()-.5)*10*G.shake/.4);x.translate(ox,oy);
  x.fillStyle='rgba(11,6,40,.82)';x.fillRect(0,0,L.COLS*S_,L.ROWS*S_);
  x.fillStyle='rgba(255,201,156,.04)';for(let y=0;y<L.ROWS;y++)for(let c=1;c<L.COLS-1;c++)if((y+c)%2)x.fillRect(c*S_,y*S_,S_,S_);
  x.strokeStyle='rgba(255,201,156,.08)';x.lineWidth=1;x.beginPath();for(let c=1;c<L.COLS;c++){x.moveTo(c*S_,0);x.lineTo(c*S_,L.ROWS*S_)}for(let y=1;y<L.ROWS;y++){x.moveTo(S_,y*S_);x.lineTo((L.COLS-1)*S_,y*S_)}x.stroke();
  // hover
  if(G.hover&&running&&(G.drag?G.drag.moved:matchMedia('(hover:hover)').matches)){const [hx,hy]=G.hover,k=G.drag?G.drag.kind:G.sel;if(hx>=1&&hx<=L.COLS-2&&hy>=0&&hy<L.ROWS&&(!G.grid[hy][hx]||(G.grid[hy][hx].type&&!G.grid[hy][hx].fill&&G.drag))&&G.stock[k]>0){const was=G.grid[hy][hx];G.grid[hy][hx]=null;const ot=orient(k,hx,hy);G.grid[hy][hx]=was;drawPiece(x,ot,hx*S_,hy*S_,.4);x.strokeStyle='rgba(229,182,93,.7)';x.lineWidth=2;x.strokeRect(hx*S_+1,hy*S_+1,S_-2,S_-2)}}
  for(const b of G.bonus){const cx=(b.x+.5)*S_,cy=(b.y+.5)*S_,s=12+2*Math.sin(G.t*4);x.save();x.translate(cx,cy);x.rotate(Math.PI/4);x.shadowColor='#E5B65D';x.shadowBlur=14;x.fillStyle='rgba(229,182,93,.85)';x.fillRect(-s/2,-s/2,s,s);x.restore();x.shadowBlur=0;
    if(!G.grid[b.y][b.x]){x.fillStyle='#E5B65D';x.font='800 12px Figtree';x.textAlign='center';x.fillText('+'+b.v+' €',cx,cy+S_*.38)}}
  if(G.pend){const p=G.pend,px=p.x*S_,py=p.y*S_,on=Math.sin(G.t*14)>0;x.fillStyle=on?'rgba(220,123,96,.45)':'rgba(220,123,96,.18)';x.fillRect(px+3,py+3,S_-6,S_-6);x.strokeStyle='#DC7B60';x.lineWidth=3;x.strokeRect(px+3,py+3,S_-6,S_-6);
    x.fillStyle='#DC7B60';x.fillRect(px+3,py+S_-9,(S_-6)*p.t/p.max,5);x.fillStyle='#FFC99C';x.font='800 22px Figtree';x.textAlign='center';x.fillText('!',px+S_/2,py+S_/2+8)}
  for(let y=0;y<L.ROWS;y++)for(let c=0;c<L.COLS;c++){const cell=G.grid[y][c];if(!cell)continue;const px=c*S_,py=y*S_;
    if(cell.block){x.fillStyle=cell.legacy?'rgba(120,100,90,.35)':'rgba(220,123,96,.16)';x.fillRect(px+6,py+6,S_-12,S_-12);x.strokeStyle=cell.legacy?'#8a7a70':'#DC7B60';x.setLineDash([4,3]);x.strokeRect(px+6,py+6,S_-12,S_-12);x.setLineDash([]);
      x.fillStyle=cell.legacy?'#b9a3a0':'#DC7B60';x.font='800 13px Figtree';x.textAlign='center';x.fillText(cell.legacy?$t('VANHA','LEGACY'):'EXCEL',px+S_/2,py+S_/2-1);x.font='600 11px Figtree';x.fillText(cell.legacy?$t('järj.','system'):$t('käsin','manual'),px+S_/2,py+S_/2+13);continue}
    drawPiece(x,cell.type,px,py);
    if(cell.fill)for(const f of cell.fill){const fl=G.flows.find(q=>q.pair===f.pair&&q.x===c&&q.y===y&&!q.done&&q.entry===f.entry);x.shadowColor=PCOL[f.pair];x.shadowBlur=10;seg(x,px,py,f.entry,f.exit,S_*.16,PCOL[f.pair],fl?fl.prog:1);x.shadowBlur=0}
  }
  // lähteet ja kohteet
  const box=(o,isSrc)=>{const px=o.x*S_,py=o.y*S_,col=PCOL[o.pair];
    x.fillStyle='rgba(22,15,58,.95)';x.strokeStyle=col;x.lineWidth=2;R.rr(x,px+4,py+8,S_-8,S_-16,8);x.fill();x.stroke();
    x.fillStyle=col;x.fillRect(isSrc?px+S_-6:px,py+S_/2-7,6,14);
    const words=o.label.split(' ');const fs=Math.max(...words.map(w=>w.length))>8?11:13;x.font=`800 ${fs}px Figtree`;x.textAlign='center';x.fillStyle='#f6e7da';words.forEach((w,i)=>x.fillText(w,px+S_/2,py+S_/2+4+(i-(words.length-1)/2)*(fs+1)));
    if(isSrc&&G.phase==='build'){x.globalAlpha=.4+.4*Math.sin(G.t*6);x.strokeStyle=col;x.strokeRect(px+1,py+4,S_-2,S_-8);x.globalAlpha=1}};
  G.srcs.forEach(s=>box(s,true));G.tgts.forEach(t=>box(t,false));
  // korjausvinkit: mistä putki jatkuu tai mikä pala katkaisee sen
  if(running){const pl=.5+.5*Math.sin(G.t*6);
    G.srcs.forEach((s,i)=>{const f=G.flows.find(q=>q.pair===i);if(f&&f.done)return;const t=trace(i),col=PCOL[i];
      if(t.ok){const tg=G.tgts[i];x.fillStyle=col;x.font='900 16px Figtree';x.textAlign='center';x.fillText('✓',tg.x*S_+S_-10,tg.y*S_+16);return}
      if(t.end){const [ex,ey]=t.end;x.save();x.globalAlpha=.35+.5*pl;x.strokeStyle=col;x.lineWidth=3;x.setLineDash([6,4]);x.strokeRect(ex*S_+4,ey*S_+4,S_-8,S_-8);x.setLineDash([]);
        const [mx,my]=MID[t.entry];x.fillStyle=col;x.beginPath();x.arc(ex*S_+mx*S_,ey*S_+my*S_,6,0,7);x.fill();x.restore()}
      else if(t.bad){const [bx,by]=t.bad;x.save();x.globalAlpha=.45+.5*pl;x.strokeStyle='#ff6b5a';x.lineWidth=3;x.strokeRect(bx*S_+3,by*S_+3,S_-6,S_-6);
        x.fillStyle='rgba(7,3,28,.85)';x.beginPath();x.arc(bx*S_+S_-12,by*S_+12,10,0,7);x.fill();x.fillStyle='#ff6b5a';x.font='900 15px Figtree';x.textAlign='center';x.fillText('↻',bx*S_+S_-12,by*S_+17);x.restore()}})}
  // lähdön virta
  for(const f of G.flows)if(f.x===0&&!f.done){x.strokeStyle=PCOL[f.pair];x.lineWidth=S_*.16;x.beginPath();x.moveTo(S_-6,f.y*S_+S_/2);x.lineTo(S_-6+6*f.prog,f.y*S_+S_/2);x.stroke()}
  if(G.phase==='build'){const tx=$t(`Virtaus alkaa ${Math.ceil(G.cd)} s`,`Flow starts in ${Math.ceil(G.cd)} s`);x.font='800 15px Figtree';const tw=x.measureText(tx).width+24;x.fillStyle='rgba(7,3,28,.85)';R.rr(x,L.COLS*S_/2-tw/2,-2,tw,24,8);x.fill();x.fillStyle='#E5B65D';x.textAlign='center';x.fillText(tx,L.COLS*S_/2,15)}
  x.textAlign='center';for(const f of G.floats){x.font=f.big?'800 18px Figtree':'800 15px Figtree';x.globalAlpha=Math.min(1,f.l*1.6);x.fillStyle='#E5B65D';x.strokeStyle='rgba(7,3,28,.9)';x.lineWidth=4;x.strokeText(f.t,f.x-ox,f.y-oy-(0.9-f.l)*24);x.fillText(f.t,f.x-ox,f.y-oy-(0.9-f.l)*24)}x.globalAlpha=1;
  for(const p of G.parts){x.globalAlpha=Math.min(1,p.l*1.6);x.fillStyle=p.c;x.fillRect(p.x-2.5,p.y-2.5,5,5)}x.globalAlpha=1;
  x.restore();
  if(G.drag&&G.drag.moved){x.save();x.translate(G.drag.x-S_*.45,G.drag.y-S_*.45);x.scale(.9,.9);drawPiece(x,G.drag.kind==='S'?'H':'SW',0,0,.85);x.restore()}
}
R.worlds.w2={start,stop};
if(/[?&]testi/.test(location.search))window.__connect={G:()=>G,solve,orient,trace}; // testitilan apu automaattitesteille
}
