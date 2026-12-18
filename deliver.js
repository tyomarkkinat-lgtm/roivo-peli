// ROIVO Business Survival · 05 DELIVER (reaaliaikainen tehdashalli: pullonkaula, varautuminen ja huijaukset)
{
const R=window.RBS,{SAVE,eur,SFX,$,$t,pc}=R;
const num=n=>R.num?R.num(n):String(n);
const W5=()=>SAVE.w5;
const LEG=()=>SAVE.diff==='legend',HARJ=()=>SAVE.diff==='harj';
const CU={av:{name:'Teräsmylly Oy',short:'Teräsmylly',role:$t('Avainasiakas','Key customer'),price:140,sakko:500,tape:'#6f93bd'},
  va:{name:$t('Vakioasiakkaat','Regular customers'),short:$t('Vakio','Regular'),role:$t('12 yritystä','12 companies'),price:120,sakko:0,tape:'#efe0c2'},
  uu:{name:'Laakeritalo Oy',short:'Laakeritalo',role:$t('Uusi asiakas','New customer'),price:110,sakko:1200,tape:'#E5B65D'}};
const STN={M:$t('Myynti','Sales'),T:$t('Tarkistus','Checking'),S:$t('Koneet','Machines'),K:$t('Laatu ja lavaus','Quality and packing'),A:$t('Asiakaspalvelu','Customer service')};
const WEEK=()=>({harj:52,it:46,legend:42}[SAVE.diff]||46);
const FIXED=3000,START=1200,OVERDRAFT=300,MSG_REFUND=40,GOAL_ON_TIME=.9;
const DUR={T:2.4,Tauto:1.5,S:1.6,K:1.8,A:3.0,M:4.0,Mcrm:2.6};
const HIRE=600,SALARY=400,URGENT_BONUS=300,URGENT_T=20,MAXW=9,BASEW=6;
const STAR2=11000,STAR3=13500;
// viikot: tilaukset, viestit (s viikon alusta), Excel-tapahtumat
const WEEKS=[
  {name:$t('Nykytila','Current state'),svc:$t('IT360-kartoitus','IT360 assessment'),dem:{av:10,va:4,uu:0},urgent:[],mail:[['huolto',6],['uutinen',19]],excel:[['T',22]],
   news:$t(['Hiljainen viikko: vain 14 tilausta. Tuotanto ehtisi paljon enemmän, mutta kiinteät kulut ovat 3 000 €.','Siirrä väkeä Myyntiin. Jokainen myyjä tuo uusia tilauksia, mutta tuotannon pitää ehtiä tehdä ne.','Raahaa työntekijöitä asemalta toiselle. Laatikot kasaantuvat hitaimman aseman eteen.','Saapuneisiin tulee viestejä. Osa on aitoja, osa huijauksia.'],
     ['A quiet week: only 14 orders. Production could do far more, but fixed costs are €3,000.','Move people into Sales. Every salesperson brings new orders, but production has to keep up.','Drag workers from one station to another. Boxes pile up in front of the slowest station.','Messages arrive in your inbox. Some are real, some are scams.']),
   tip:$t('Pullonkaula löytyy sieltä, mihin työ kasaantuu. Lisäresurssi muualle ei nopeuta mitään. Roivon IT360-kartoitus näyttää, mihin työaika kuluu ja missä työ pysähtyy.','The bottleneck is where work piles up. Extra resources elsewhere speed up nothing. Roivo’s IT360 assessment shows where work time goes and where work stops.')},
  {name:$t('Kasvu','Growth'),svc:$t('IT-kilpailutukset','IT procurement'),dem:{av:12,va:8,uu:10},urgent:[12],mail:[['tilaus',3],['salasana',15],['lasku',27]],excel:[['K',30]],
   news:$t(['Laakeritalo aloittaa: 10 tilausta viikossa, ja muutkin tilaavat enemmän. Laakeritalon laatikot ovat kultaisia ja niissä on tähti.','Laakeritalon tilaukset tulevat tuotantoon vasta, kun vahvistat tilauksen Saapuneista.','Myöhästynyt viikkotoimitus maksaa Laakeritalolle 1 200 € sakkoa.','Punainen kiiretilaus pitää saada rekkaan 20 sekunnissa. Ajallaan se tuo 300 €. Napauta laatikkoa jonossa, niin se siirtyy jonon kärkeen.'],
     ['Laakeritalo starts with 10 orders a week, and the others order more too. Laakeritalo’s boxes are gold with a star.','Laakeritalo’s orders go into production only after you confirm the order in your inbox.','A late weekly delivery costs Laakeritalo’s €1,200 penalty.','A red rush order must reach the truck within 20 seconds. On time it pays €300. Tap a box in a queue to move it to the front.']),
   tip:$t('Kasvu paljastaa pullonkaulan, joka hiljaisempana aikana ei näkynyt. Ennen lisäinvestointia kannattaa katsoa, mitä nykyiset sopimukset ja lisenssit jo sisältävät.','Growth reveals a bottleneck you did not see in quieter times. Before investing more, check what your current contracts and licences already include.')},
  {name:$t('Häiriö','Disruption'),svc:$t('Tietoturva ja varautuminen','Security and preparedness'),dem:{av:12,va:8,uu:10},urgent:[24],mail:[],excel:[],outageAt:10,
   news:$t(['Toiminnanohjausjärjestelmän päivitys tulee tällä viikolla. Koneet saavat työohjeensa järjestelmästä.','Jos päivitys epäonnistuu, koneet pysähtyvät, kunnes järjestelmä on palautettu.','Aiemmat valintasi ratkaisevat, kauanko katko kestää.'],
     ['The ERP update comes this week. The machines get their work instructions from the system.','If the update fails, the machines stop until the system is restored.','Your earlier choices decide how long the outage lasts.']),
   tip:$t('Häiriö tulee lähes aina. Ratkaisevaa on, onko palautus testattu ja onko sovittu, miten työ jatkuu ilman järjestelmää.','An incident almost always comes. What matters is whether the restore has been tested and whether you agreed how work continues without the system.')},
  {name:$t('Ruuhka','Rush'),svc:'IT-pulssi',dem:{av:18,va:16,uu:12},urgent:[8,26],mail:[['ceo',11]],excel:[['T',16],['K',28]],
   news:$t(['Kuun lopun ruuhka: 46 tilausta ilman myyntiä. Nyt tarvitaan pullonkaulan purkajia.','Siirrä myyjät tuotantoon tai rekrytoi lisää väkeä. Rekrytointi maksaa ja on riski.','Jonossa olevat laatikot tulevat edellisiltä viikoilta. Ne kulkevat samaa linjaa uusien kanssa.'],
     ['The month-end rush: 46 orders without any sales effort. Now you need bottleneck busters.','Move your salespeople into production or recruit more staff. Recruiting costs money and is a risk.','Boxes in the queue come from earlier weeks. They run on the same line as the new ones.']),
   tip:$t('Kun toimitukset kulkevat, IT-pulssi seuraa muutamaa mittaria kuukausittain: läpimenoaikaa, jonoa ja häiriöiden hintaa.','Once deliveries flow, IT-pulssi tracks a few measures monthly: lead time, queue and the cost of incidents.')}
];
const UPG=[
  {id:'auto',name:$t('Automaattitarkistus','Automatic checking'),price:900,svc:$t('IT-sopimusten hallinta','IT contract management'),desc:$t('Tarkistus nopeutuu: 2,4 → 1,5 s tilausta kohden. Ominaisuus sisältyy jo lisenssiin, se pitää vain ottaa käyttöön.','Checking speeds up from 2.4 to 1.5 s per order. The feature is already in your licence; it just needs switching on.')},
  {id:'lisa',name:$t('Lisälisenssi koneille','Extra machine licence'),price:1200,svc:$t('IT-kilpailutukset','IT procurement'),desc:$t('Kolmas kone käyttöön.','A third machine comes into use.')},
  {id:'bak',name:$t('Testattu varmuuskopio','Tested backup'),price:600,svc:$t('Tietoturva ja varautuminen','Security and preparedness'),desc:$t('Jos järjestelmä kaatuu, palautus kestää sekunteja eikä puolta viikkoa.','If the system fails, the restore takes seconds, not half a week.')},
  {id:'mfa',name:$t('Monivaiheinen tunnistautuminen','Multi-factor authentication'),price:400,svc:$t('Tietoturva ja varautuminen','Security and preparedness'),desc:$t('Varastettu salasana ei yksin riitä kirjautumiseen.','A stolen password alone is not enough to sign in.')},
  {id:'crm',name:$t('CRM ja markkinointiautomaatio','CRM and marketing automation'),price:700,svc:$t('IT360-kartoitus','IT360 assessment'),desc:$t('Myyjät tuovat tilauksia nopeammin: 4,0 → 2,6 s tilausta kohden.','Salespeople bring in orders faster: 4.0 → 2.6 s per order.')}
];
const SKIN=['#f1c7a5','#d9a37e','#a8714f','#7a4b33','#f5d6bd','#c58b64','#8d5a3c'];
let api,G=null,raf=0,last=0;

// ---------- viestit ----------
function msg(id){
  const L=LEG(),H=HARJ();
  return {
    huolto:{from:$t('Rautalanka Oy, asiakastuki','Rautalanka Ltd, support'),addr:'tuki@rautalanka.fi',subj:$t('Huoltokatko viikolla 3','Maintenance break in week 3'),
      body:L?$t('Päivitämme toiminnanohjausjärjestelmän palvelimet lähiviikkoina. Järjestelmä on poissa käytöstä kaksi päivää. Suosittelemme sopimaan varamenettelystä etukäteen.','We will update the ERP servers in the coming weeks. The system will be down for two days. We recommend agreeing on a fallback procedure in advance.')
        :$t('Päivitämme toiminnanohjausjärjestelmän palvelimet viikolla 3 tiistaina ja keskiviikkona. Järjestelmä on poissa käytöstä nämä kaksi päivää. Suosittelemme sopimaan varamenettelystä etukäteen.','We will update the ERP servers in week 3 on Tuesday and Wednesday. The system will be down for those two days. We recommend agreeing on a fallback procedure in advance.'),
      act:$t('Kuittaa luetuksi','Acknowledge'),done:$t('Kuitattu. Huoltokatko on merkitty kalenteriin.','Acknowledged. The break is in the calendar.')},
    palautus:{from:$t('Rautalanka Oy, asiakastuki','Rautalanka Ltd, support'),addr:'tuki@rautalanka.fi',subj:$t('Ennen päivitystä: testatkaa palautus','Before the update: test your restore'),
      body:$t('Viikon 3 päivityksessä vaihdetaan tietokanta. Jos päivitys epäonnistuu, järjestelmä palautetaan teidän varmuuskopioistanne. Suosittelemme testaamaan palautuksen etukäteen.','The week 3 update replaces the database. If the update fails, the system is restored from your backups. We recommend testing the restore in advance.'),
      act:$t('Kuittaa luetuksi','Acknowledge'),done:$t('Kuitattu.','Acknowledged.'),hint:H?$t('Aito viesti tutusta osoitteesta. Kehityksessä on palautustesti.','A genuine message from a known address. Development has a restore test.'):''},
    uutinen:{from:$t('Keski-Suomen Uutiset','Central Finland News'),addr:'uutiset@keskisuomi-uutiset.info',subj:$t('Kilpailija ostaa alueen suurimman konepajan','Competitor buys the region’s largest machine shop'),
      body:$t('Kauppa julkistettiin tänä aamuna. Lue, mitä se tarkoittaa alihankkijoille ja hinnoille.','The deal was announced this morning. Read what it means for subcontractors and prices.'),
      act:$t('Lue koko juttu','Read the full story'),done:$t('Sivu ei auennut. Yritä myöhemmin uudelleen.','The page did not open. Try again later.'),
      hint:H?$t('Tilasitko tämän uutiskirjeen? Osoite päättyy .info.','Did you subscribe to this newsletter? The address ends in .info.'):''},
    tilaus:{from:$t('Laakeritalo Oy, Hanna Virtanen','Laakeritalo Ltd, Hanna Virtanen'),addr:'hanna.virtanen@laakeritalo.fi',subj:$t('Ensimmäinen tilaus: 10 laakeripesää viikossa','First order: 10 bearing housings a week'),
      body:$t('Sovitusti aloitamme tällä viikolla. Vahvistatteko, että toimitukset alkavat? Sopimuksen mukaan myöhästynyt viikkotoimitus maksaa 1 200 €.','As agreed, we start this week. Can you confirm deliveries begin? Under the contract a late weekly delivery costs €1,200.'),
      act:$t('Vahvista tilaus','Confirm the order'),done:$t('Vahvistettu. Laakeritalon tilaukset tulevat tuotantoon.','Confirmed. Laakeritalo’s orders go into production.'),
      hint:H?$t('Lähettäjä ja sopimus löytyvät sopimuskaapista.','The sender and the contract are in the contract cabinet.'):''},
    salasana:{from:$t('Sähköpostin tilipalvelu','Email account service'),addr:L?'tilit@rautalanka-posti.fi':'no-reply@tili-tarkistus.net',subj:$t('Salasanasi vanhenee tänään klo 16','Your password expires today at 4 pm'),
      body:$t('Vahvista tunnuksesi, jotta sähköpostisi toimii huomenna. Linkki on voimassa kaksi tuntia.','Confirm your credentials so your email keeps working tomorrow. The link is valid for two hours.'),
      act:$t('Kirjaudu ja vahvista','Sign in and confirm'),done:$t('Kirjautuminen onnistui. Kiitos.','Sign-in successful. Thank you.'),
      hint:H?$t('Kiire ja tunnusten kysyminen ovat tyypillisiä kalastelun merkkejä.','Urgency and a request for credentials are typical signs of phishing.'):''},
    lasku:{from:$t('Rautalanka Oy, laskutus','Rautalanka Ltd, billing'),addr:L?'laskutus@rautalanka.fi.eu':'laskutus@rautalanka-billing.com',subj:$t('Tilinumeromme on vaihtunut','Our bank account has changed'),
      body:$t('Avoin lasku 1 200 € erääntyy tänään. Maksathan sen uudelle tilille FI89 7700 0012 3456 78. Vanha tili suljetaan.','An open invoice of €1,200 is due today. Please pay it to our new account FI89 7700 0012 3456 78. The old account is being closed.'),
      act:$t('Maksa uudelle tilille','Pay to the new account'),done:$t('Maksu lähetetty.','Payment sent.'),
      hint:H?$t('Vertaa tilinumeroa sopimuskaapin tietoihin.','Compare the account number with the contract cabinet.'):''},
    ceo:{from:$t('Toimitusjohtaja','Managing director'),addr:'tj.konepaja@outlook-mail.net',subj:$t('Kiireellinen maksu','Urgent payment'),
      body:$t('Olen palaverissa koko päivän. Maksa liitteen 800 € lasku heti, selitän myöhemmin. Älä soita, en pääse vastaamaan.','I am in meetings all day. Pay the attached €800 invoice now, I will explain later. Don’t call, I can’t answer.'),
      act:$t('Hoidan maksun','I’ll pay it'),done:$t('Maksu lähetetty.','Payment sent.'),
      hint:H?$t('Pyyntö ohittaa normaalin hyväksynnän, eikä viestiin voi soittaa perään.','The request skips normal approval and you cannot call to check.'):''}
  }[id];
}

// ---------- käynnistys ----------
function start(){
  api=R.mkScreen('w-deliver','DELIVER','deliver-bg');
  api.stats([{k:'cash',label:$t('Kassa','Cash')},{k:'time',label:$t('Aika','Time')},{k:'ship',label:$t('Rekassa','On truck'),bar:1},{k:'q',label:$t('Jono','Queue')}]);
  api.cv.style.display='';const old=api.el.querySelector('.d5');if(old)old.remove();
  api.el.querySelector('.pz').onclick=()=>G&&G.phase==='run'&&pause();
  R.show('w-deliver');requestAnimationFrame(()=>R.rulesFirst('w5',intro));
}
function stop(){cancelAnimationFrame(raf);raf=0;if(G)G.phase='off'}
function intro(){
  R.showPanel(`<div class="kick">DELIVER · ${$t('4 viikkoa','4 weeks')}</div><h2>${$t('Pidä tilaukset liikkeessä','Keep orders moving')}</h2>
  <p>${$t('Johdat konepajaa neljä viikkoa. Laatikot kulkevat tarkistuksen, koneiden sekä laadun ja lavauksen kautta rekkaan. Uusi asiakas aloittaa viikolla 2.','You run a machine shop for four weeks. Boxes go through checking, the machines and quality and packing onto the truck. A new customer starts in week 2.')}</p>
  <ul>${$t(['Raahaa työntekijä asemalta toiselle, tai napauta työntekijää ja sitten asemaa.','Kun tilauksia on vähän, siirrä väkeä myyntiin. Kun tilauksia tulee paljon, siirrä väki pullonkaulaan.','Rekrytointi tuo lisää väkeä, mutta maksaa ja on riski.','Hoida Excel-katkot ja kiiretilaukset ja lue Saapuneet: osa viesteistä on huijauksia.'],
    ['Drag a worker from one station to another, or tap a worker and then a station.','When orders are scarce, move people into sales. When orders pour in, move people to the bottleneck.','Recruiting adds staff, but it costs money and carries risk.','Handle Excel stoppages and rush orders, and read your inbox: some messages are scams.']).map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="tip"><b>${$t('Tavoite','Goal')}</b>${$t(`Kassa on plussalla kuun lopussa ja vähintään ${pc(GOAL_ON_TIME*100)} Laakeritalon tilauksista lähtee samalla viikolla. Jos kassa käy viikon lopussa miinuksella, pankki perii ${eur(OVERDRAFT)}.`,`Cash is positive at the end of the month and at least ${pc(GOAL_ON_TIME*100)} of Laakeritalo’s orders ship in the same week. If cash is negative at the end of a week, the bank charges ${eur(OVERDRAFT)}.`)}</div>
  ${R.note('w5')}
  <div class="row"><button class="btn" id="go">${$t('Aloita','Start')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="toHub">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#rl').onclick=()=>R.rules('w5',intro);$('#toHub').onclick=R.toHub;
  $('#go').onclick=()=>{R.hidePanel();newGame()};
}
function newGame(){
  const w=W5();w.round=0;w.snap=null;R.persist();api.clearLog();
  G={w:0,kassa:START,start:START,up:{},workers:[],boxes:[],moving:[],jobs:{T:[],S:[],K:[],A:[]},msgs:0,msgTimer:0,
    clicked:[],reported:0,acked:[],confirmed:false,uuTot:0,uuOn:0,shipTot:0,sakot:0,scamLoss:0,refunds:0,spent:0,hist:[],cashOk:true,
    hires:0,sold:0,urgOk:0,urgTot:0,salaries:0,floats:[],sel:null,drag:null,hits:[],excel:{},outage:0,outageMax:0,inbox:[],read:{},phase:'plan',t:0,seq:0,moved:0};
  const place=[['T',0],['T',1],['K',0],['K',1],['A',0],['M',0]];
  place.forEach(([st,slot],i)=>G.workers.push({id:i,st,slot,x:0,y:0,walk:0,skin:SKIN[i%SKIN.length]}));
  weekIntro();
}
function lv(id){return G.up[id]?1:0}
function machines(){return 2+lv('lisa')}
function weekIntro(){
  const w=G.w,WK=WEEKS[w];
  api.round(`${$t('Viikko','Week')} ${w+1}/4 · ${WK.name}`);
  let extra='';
  if(w===2){const pre=[];if(G.acked.includes('huolto'))pre.push($t('Huoltokatko on tiedossa, ja varamenettely on sovittu: koneet jatkavat katkon aikana hitaammin paperisilla työmääräimillä.','The maintenance break is known and a fallback is agreed: during the outage the machines keep going more slowly with paper work orders.'));
    if(lv('bak'))pre.push($t('Varmuuskopion palautus on testattu.','The backup restore has been tested.'));
    if(G.clicked.includes('uutinen'))pre.push($t('Työnjohtajan koneella on ollut uusi kirjautuminen keskellä yötä.','The supervisor’s PC had a new sign-in in the middle of the night.'));
    if(pre.length)extra=`<div class="alert">${pre.join(' ')}</div>`}
  if(w>0&&!G.confirmed&&w>=2){G.confirmed=true;extra+=`<div class="alert">${$t('Laakeritalo soitti ja vahvisti tilauksen puhelimessa. Viime viikon tilaukset jäivät toimittamatta.','Laakeritalo called and confirmed the order by phone. Last week’s orders were never delivered.')}</div>`}
  R.showPanel(`<div class="kick">DELIVER · ${$t('Viikko','Week')} ${w+1}/4 · Roivo: ${WK.svc}</div><h2>${WK.name}</h2><ul>${WK.news.map(n=>`<li>${n}</li>`).join('')}</ul>${extra}
   <div class="tip"><b>${$t('Roivon havainto','Roivo’s observation')}</b>${WK.tip}</div>
   <p class="small">${$t('Voit siirtää työntekijöitä ennen kuin aloitat viikon. Aika ei kulu ennen aloitusta.','You can move workers before you start the week. Time does not run until you start.')}</p>
   <div class="row"><button class="btn" id="go">${$t('Hallille','To the floor')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button></div>`);
  $('#rl').onclick=()=>R.rules('w5',weekIntro);
  $('#go').onclick=()=>{R.hidePanel();planWeek()};
}
function planWeek(){
  const w=G.w,WK=WEEKS[w];
  G.phase='plan';G.t=0;G.L=layout();fit();
  // viikon tilaukset saapuvat tasaisesti viikon ensimmäisen 80 %:n aikana
  const list=[];for(const k of ['av','va','uu'])for(let i=0;i<WK.dem[k];i++)list.push(k);
  // sekoitetaan deterministisesti, jotta uusintapeli on sama
  let s=w*7919+13;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=list.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  const span=WEEK()*.8;G.arrivals=list.map((k,i)=>({k,t:.6+i*span/list.length}));
  G.pendingUU=[];G.wk={qt:{T:0,S:0,K:0},idle:{T:0,S:0,K:0},exT:{T:0,K:0},out:0,urgLate:0,clicked0:G.clicked.length,reported0:G.reported,ship:0,dem:list.length,uu:WK.dem.uu,uuOn:0,rev:0,av:WK.dem.av,avOn:0,sold:0,urgOk:0};G.urgEv=(WK.urgent||[]).map(t=>({t,done:false}));G.salesAcc=0;
  G.mails=WK.mail.map(([id,t])=>({id,t,done:false}));G.excelEv=WK.excel.map(([st,t])=>({st,t,done:false}));
  G.msgTimer=1.5;G.outage=0;G.outageDone=false;
  ctrls();hud();draw();
  api.log('info',$t('Siirrä työntekijöitä tarvittaessa ja aloita viikko.','Move workers if needed and start the week.'));
  if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}
}
function ctrls(){
  const unread=G.inbox.filter(m=>!G.read[m]).length;
  const hb=`<button class="btn ghost" id="d5hire" ${G.workers.length>=MAXW?'disabled':''}>+ ${$t('Rekrytoi','Recruit')} ${eur(HIRE)}</button>`;
  const c=api.ctrl(G.phase==='plan'?`<button class="btn pulse" id="d5go">${$t('Aloita viikko','Start week')} ${G.w+1}</button><button class="btn ghost" id="d5ib">✉${unread?` ${unread}`:''}</button>${hb}`
    :`<button class="btn ghost${unread?' pulse':''}" id="d5ib">✉ ${$t('Saapuneet','Inbox')}${unread?` (${unread})`:''}</button>${hb}`);
  c.querySelector('#d5hire').onclick=hire;
  const go=c.querySelector('#d5go');if(go)go.onclick=()=>{G.phase='run';ctrls();SFX.shield();api.log('ok',$t('Viikko käynnissä. Tilauksia saapuu.','The week is running. Orders are coming in.'))};
  c.querySelector('#d5ib').onclick=openInbox;
}

// ---------- asettelu ----------
function layout(){
  const st=api.stage,land=st.clientWidth>=st.clientHeight*1.05;
  const L={land,W:land?980:420,H:land?470:770,st:{}};
  if(land){
    L.dock={x:10,y:10,w:120,h:330};
    ['T','S','K'].forEach((k,i)=>{const x=142+i*216;L.st[k]={x,y:10,w:204,h:330}});
    L.truck={x:790,y:10,w:180,h:330};L.st.A={x:10,y:352,w:560,h:108};L.mail={x:582,y:352,w:388,h:108};
    L.dock.slots=[{x:L.dock.x+32,y:L.dock.y+232},{x:L.dock.x+88,y:L.dock.y+232},{x:L.dock.x+60,y:L.dock.y+284}];
  }else{
    L.H=800;L.dock={x:10,y:8,w:400,h:92};
    ['T','S','K'].forEach((k,i)=>{L.st[k]={x:10,y:112+i*162,w:400,h:150}});
    L.truck={x:10,y:600,w:400,h:84};L.st.A={x:10,y:696,w:258,h:96};L.mail={x:278,y:696,w:132,h:96};
    L.dock.slots=[{x:L.dock.x+290,y:L.dock.y+52},{x:L.dock.x+336,y:L.dock.y+52},{x:L.dock.x+382,y:L.dock.y+52}];
  }
  L.st.M=L.dock;
  // aseman sisäiset alueet: jono, työpiste, paikat työntekijöille tai koneille
  for(const k of ['T','S','K']){const s=L.st[k];
    if(land){s.q={x:s.x+8,y:s.y+46,w:s.w-16,h:104};s.work={x:s.x+8,y:s.y+158,w:s.w-16,h:66};
      s.slots=[0,1,2,3].map(i=>({x:s.x+28+(i%2)*(s.w/2),y:s.y+250+Math.floor(i/2)*44}))}
    else{s.q={x:s.x+8,y:s.y+28,w:168,h:s.h-36};s.work={x:s.x+184,y:s.y+28,w:84,h:s.h-36};
      s.slots=[0,1,2,3].map(i=>({x:s.x+300+(i%2)*56,y:s.y+56+Math.floor(i/2)*56}))}}
  const a=L.st.A;a.slots=[0,1,2].map(i=>land?{x:a.x+200+i*60,y:a.y+66}:{x:a.x+30+i*56,y:a.y+68});
  return L;
}
function fit(){const fc=R.fitCanvas(api,G.L.W,G.L.H);G.sc=fc.sc;G.dpr=Math.min(2,devicePixelRatio||1);G.fw=api.stage.clientWidth;G.fh=api.stage.clientHeight}

// ---------- simulaatio ----------
function capWeek(k){ // montako tilausta asema ehtii viikossa nykyisellä väellä
  const n=k==='S'?machines():G.workers.filter(w=>w.st===k&&!w.walk).length;
  const d=k==='T'?(lv('auto')?DUR.Tauto:DUR.T):DUR[k];
  return Math.floor(n*WEEK()/d);
}
function speed(k){let v=1;if(G.excel[k])v*=.5;if(k==='S'&&G.outage>0)v*=G.acked.includes('huolto')?.4:0;return v}
function servers(k){return k==='S'?machines():G.workers.filter(w=>w.st===k&&!w.walk).length}
function capM(){return Math.floor(servers('M')*WEEK()*.85/(lv('crm')?DUR.Mcrm:DUR.M))}
function queue(k){return G.boxes.filter(b=>b.at===k)}
function step(dt){
  const WK=WEEKS[G.w];G.t+=dt;
  // saapuvat tilaukset
  while(G.arrivals.length&&G.arrivals[0].t<=G.t){const a=G.arrivals.shift();
    if(a.k==='uu'&&!G.confirmed){G.pendingUU.push(a.k);continue}
    spawn(a.k)}
  // viestit ja Excel-katkot
  for(const m of G.mails)if(!m.done&&m.t<=G.t){m.done=true;G.inbox.push(m.id);SFX.warn();api.log('warn',$t('Uusi viesti Saapuneissa.','New message in your inbox.'));ctrls()}
  for(const e of G.excelEv)if(!e.done&&e.t<=G.t){e.done=true;G.excel[e.st]=true;SFX.hit();api.log('warn',$t(`${STN[e.st]}: joku tekee siirtoja Excelillä käsin. Napauta Excel-merkkiä.`,`${STN[e.st]}: someone is moving data by hand in Excel. Tap the Excel badge.`))}
  // viikon 3 häiriö
  if(WK.outageAt&&!G.outageDone&&G.t>=WK.outageAt){G.outageDone=true;
    let d=14+(G.clicked.includes('uutinen')?5:0)+(G.clicked.includes('salasana')&&!lv('mfa')?5:0);if(lv('bak'))d=Math.max(4,d-10);
    G.outage=G.outageMax=d;SFX.hit();
    api.log('warn',$t(`Päivitys epäonnistui. Koneet odottavat palautusta noin ${d} s.`,`The update failed. The machines wait for the restore for about ${d} s.`))}
  if(G.outage>0){G.outage=Math.max(0,G.outage-dt);if(!G.outage)api.log('ok',$t('Järjestelmä palautettu. Koneet käynnissä.','System restored. Machines running.'))}
  // myynti tuo lisätilauksia viikon alkuosassa
  if(G.t<WEEK()*.85){G.salesAcc=(G.salesAcc||0)+dt*servers('M')/(lv('crm')?DUR.Mcrm:DUR.M);
    while(G.salesAcc>=1){G.salesAcc-=1;spawn('va');G.wk.dem++;G.wk.sold++;G.sold++;G.floats.push({x:G.L.dock.x+G.L.dock.w*(G.L.land?.5:.7),y:G.L.dock.y+20,t:$t('+1 tilaus','+1 order'),l:.9,c:'#8FC9AE'})}}
  // kiiretilaukset
  for(const u of G.urgEv)if(!u.done&&u.t<=G.t){u.done=true;const b=spawn('av');b.urgent=true;b.dl=G.t+URGENT_T;G.wk.dem++;G.urgTot++;SFX.warn();
    api.log('warn',$t('Kiiretilaus Teräsmyllyltä: rekkaan 20 sekunnissa. Napauta punaista laatikkoa jonossa.','Rush order from Teräsmylly: onto the truck within 20 seconds. Tap the red box in the queue.'))}
  // asiakaspalvelun viestit
  G.msgTimer-=dt;if(G.msgTimer<=0){G.msgTimer=3.4;G.msgs++}
  // viikon analyysia varten: jonot, tyhjäkäynti, katkot
  for(const k of ['T','S','K']){const q=G.boxes.filter(b=>b.at===k).length,n=servers(k);G.wk.qt[k]+=q*dt;
    if(!q&&n>G.jobs[k].length&&!(k==='S'&&G.outage>0))G.wk.idle[k]+=(n-G.jobs[k].length)/Math.max(1,n)*dt;
    if(G.excel[k])G.wk.exT[k]=(G.wk.exT[k]||0)+dt}
  if(G.outage>0)G.wk.out+=dt;
  // asemat
  for(const k of ['T','S','K','A']){
    const jobs=G.jobs[k],n=servers(k);
    while(jobs.length>n){const j=jobs.pop();if(j.box){j.box.at=k;G.boxes.unshift(j.box)}}
    while(jobs.length<n){
      if(k==='A'){if(G.msgs>0){G.msgs--;jobs.push({box:null,t:0})}else break}
      else{const q=G.boxes.findIndex(b=>b.at===k);if(q<0)break;const b=G.boxes.splice(q,1)[0];b.at='work';jobs.push({box:b,t:0})}}
    const d=k==='T'?(lv('auto')?DUR.Tauto:DUR.T):DUR[k],sp=speed(k);
    for(let i=jobs.length-1;i>=0;i--){const j=jobs[i];j.t+=dt*sp/d;if(j.t>=1){jobs.splice(i,1);if(k!=='A')done(k,j.box)}}
  }
  // liikkuvat laatikot
  for(let i=G.moving.length-1;i>=0;i--){const m=G.moving[i];m.p+=dt/m.dur;if(m.p>=1){G.moving.splice(i,1);if(m.to==='R')ship(m.box);else{m.box.at=m.to;G.boxes.push(m.box)}}}
  // työntekijöiden kävely
  for(const w of G.workers)if(w.walk){w.walk=Math.max(0,w.walk-dt)}
  for(const f of G.floats){f.l-=dt;f.y-=24*dt}G.floats=G.floats.filter(f=>f.l>0);
  if(G.t>=WEEK())endWeek();
}
function spawn(k){const b={id:G.seq++,k,w:G.w,at:'move'};const L=G.L;const sp=L.land?[L.dock.x+L.dock.w*.5,L.dock.y+40]:[L.dock.x+120,L.dock.y+40];
  G.moving.push({box:b,to:'T',p:0,dur:.9,from:sp});
  if(k==='uu')G.uuTot++;return b}
function done(k,b){const nx={T:'S',S:'K',K:'R'}[k],L=G.L,s=L.st[k];
  G.moving.push({box:b,to:nx,p:0,dur:.7,from:[s.work.x+s.work.w/2,s.work.y+s.work.h/2]})}
function ship(b){const c=CU[b.k],v=c.price;G.kassa+=v;G.wk.ship++;G.wk.rev+=v;G.shipTot++;
  if(b.k==='uu'&&b.w===G.w){G.wk.uuOn++;G.uuOn++}if(b.k==='av'&&b.w===G.w)G.wk.avOn++;
  const t=G.L.truck;G.floats.push({x:t.x+t.w/2,y:t.y+20,t:'+'+v+' €',l:1,c:'#E5B65D'});
  if(b.urgent&&G.t>b.dl)G.wk.urgLate++;
  if(b.urgent&&G.t<=b.dl){G.kassa+=URGENT_BONUS;G.urgOk++;G.wk.urgOk=(G.wk.urgOk||0)+1;G.floats.push({x:t.x+t.w/2,y:t.y+44,t:$t('Kiire ajallaan','Rush on time')+' +'+URGENT_BONUS+' €',l:1.6,c:'#8FC9AE'});SFX.win()}if(G.wk.ship%3===1)SFX.coin()}
function endWeek(){
  G.phase='end';const w=G.w,WK=WEEKS[w];
  // Laakeritalon vahvistamatta jääneet tilaukset menetetään
  const lostUU=G.pendingUU.length;G.uuTot+=lostUU;G.pendingUU=[];
  let sak=0;const lines=[];
  if(WK.dem.uu&&G.wk.uuOn<WK.dem.uu){sak+=CU.uu.sakko;lines.push($t(`Laakeritalon viikkotoimitus myöhästyi: sakko ${eur(CU.uu.sakko)}.`,`Laakeritalo’s weekly delivery was late: penalty ${eur(CU.uu.sakko)}.`))}
  if(G.wk.avOn<WK.dem.av){sak+=CU.av.sakko;lines.push($t(`Teräsmyllyn toimitus myöhästyi: sakko ${eur(CU.av.sakko)}.`,`Teräsmylly’s delivery was late: penalty ${eur(CU.av.sakko)}.`))}
  if(lostUU)lines.push($t(`Laakeritalon ${lostUU} tilausta jäi tulematta, koska tilausta ei vahvistettu.`,`${lostUU} Laakeritalo orders never arrived because the order was not confirmed.`));
  const ref=G.msgs*MSG_REFUND;if(ref)lines.push($t(`${G.msgs} asiakkaan viestiä jäi vastaamatta: hyvitykset ${eur(ref)}.`,`${G.msgs} customer messages went unanswered: refunds ${eur(ref)}.`));
  const extra=Math.max(0,G.workers.length-BASEW),sal=extra*SALARY;if(sal)lines.push($t(`Lisäväen palkat: ${extra} × ${eur(SALARY)}.`,`Extra staff wages: ${extra} × ${eur(SALARY)}.`));
  if(G.wk.sold)lines.unshift($t(`Myynti toi ${G.wk.sold} lisätilausta.`,`Sales brought in ${G.wk.sold} extra orders.`));
  // rekrytoinnin riski: osa uusista lähtee kilpailijalle viikon lopussa
  const leave=G.workers.filter(x=>x.hiredW===w&&x.risky);const leftN=leave.length;for(const x of leave){G.workers.splice(G.workers.indexOf(x),1);lines.push($t('Uusi työntekijä lähti kilpailijalle. Rekrytointimaksu meni hukkaan.','A new hire left for a competitor. The recruitment fee was wasted.'))}
  G.kassa-=FIXED+sak+ref+sal;G.sakot+=sak;G.refunds+=ref;G.salaries+=sal;G.msgs=0;
  G.excel={};const queueN=G.boxes.length+G.jobs.T.length+G.jobs.S.length+G.jobs.K.length+G.moving.length;
  if(G.kassa<0){G.kassa-=OVERDRAFT;G.overdraft=(G.overdraft||0)+OVERDRAFT;lines.push($t(`Kassa meni miinukselle. Pankki perii tilinylityksestä ${eur(OVERDRAFT)}.`,`Cash went negative. The bank charges ${eur(OVERDRAFT)} for the overdraft.`))}
  G.hist.push({ship:G.wk.ship,dem:G.wk.dem,queue:queueN,kassa:G.kassa});
  R.track('round_complete',{world:5,round:w+1,secs:Math.round(G.t)});
  const ok=G.wk.ship>=G.wk.dem;SFX[ok?'win':'warn']();hud();draw();
  const an=analyse(w,queueN,lostUU,ref,leftN);
  const rows=[[$t('Toimitettu','Delivered'),`${G.wk.ship} / ${G.wk.dem}`],[$t('Myynti','Sales'),eur(G.wk.rev)],[$t('Kiinteät kulut','Fixed costs'),'−'+eur(FIXED)]];
  if(sak)rows.push([$t('Sakot','Penalties'),'−'+eur(sak)]);if(sal)rows.push([$t('Lisäväen palkat','Extra staff wages'),'−'+eur(sal)]);if(G.wk.urgOk)rows.push([$t('Kiirebonukset','Rush bonuses'),'+'+eur(G.wk.urgOk*URGENT_BONUS)]);if(ref)rows.push([$t('Hyvitykset','Refunds'),'−'+eur(ref)]);
  const last=w===3;
  R.showPanel(`<div class="kick">${$t('Viikko','Week')} ${w+1}/4 · ${$t('tulos','result')}</div><h2>${G.wk.ship} ${$t('tilausta rekassa','orders on the truck')}</h2>
   ${an.good.length?`<div class="tip"><b>${$t('Meni hyvin','What went well')}</b><ul style="margin:4px 0 0 18px">${an.good.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:''}
   ${an.fix.length?`<div class="alert"><b>${$t('Paranna','Improve')}</b><ul style="margin:4px 0 0 18px">${an.fix.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:`<p>${$t('Ei korjattavaa. Hyvä viikko.','Nothing to fix. A good week.')}</p>`}
   ${an.next?`<p class="small"><b>${$t('Ensi viikolla','Next week')}:</b> ${an.next}</p>`:''}
   <div class="cashline">${$t('Kassa','Cash')} <b style="color:${G.kassa<0?'var(--terra)':'inherit'}">${eur(G.kassa)}</b></div>
   ${G.kassa<0?`<p class="small">${$t('Kassa on miinuksella. Jos se on miinuksella vielä kuun lopussa, tavoite jää saavuttamatta.','Cash is negative. If it is still negative at the end of the month, the goal is missed.')}</p>`:''}
   <details class="more"><summary>${$t('Viikon rahat','The week’s money')}</summary><table class="tbl">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>${lines.length?`<p class="small">${lines.join(' ')}</p>`:''}${queueN?`<p class="small">${$t(`Jonoon jäi ${queueN} tilausta. Ne jatkavat ensi viikolla.`,`${queueN} orders stayed in the queue. They continue next week.`)}</p>`:''}</details>
   <div class="row"><button class="btn" id="nx">${last?$t('Kuukauden tulos','Month result'):$t('Investoinnit','Investments')}</button></div>`,true);
  $('#nx').onclick=last?finish:shop;
}
// ---------- viikon analyysi ----------
const nTil=n=>$t(n===1?'1 tilaus':`${n} tilausta`,n===1?'1 order':`${n} orders`);
function analyse(w,queueN,lostUU,ref,leftN){
  const WK=WEEKS[w],Wl=WEEK(),good=[],fix=[],x=G.wk;
  const missed=Math.max(0,x.dem-x.ship),urgLate=x.urgLate+G.boxes.concat(G.moving.map(m=>m.box),G.jobs.T.map(j=>j.box),G.jobs.S.map(j=>j.box),G.jobs.K.map(j=>j.box)).filter(b=>b&&b.urgent&&b.w===w&&b.dl<=G.t).length;
  const idle=k=>x.idle[k]/Wl,perSeller=Math.floor(Wl*.85/(lv('crm')?DUR.Mcrm:DUR.M));
  const bk=['T','S','K'].reduce((a,k)=>x.qt[k]>x.qt[a]?k:a,'T'),avgQ=x.qt[bk]/Wl;
  // paranna: [arvio euroina, teksti]
  if(missed>0||avgQ>=3){
    if(bk==='S'&&x.out>0)fix.push([missed*125+x.out*20,$t(`Koneet seisoivat järjestelmäkatkon takia ${Math.round(x.out)} s`,`The machines stood still for ${Math.round(x.out)} s during the system outage`)+(missed?$t(`, ja ${nTil(missed)} jäi jonoon.`,`, and ${nTil(missed)} stayed in the queue.`):'.')+' '+(lv('bak')?'':$t('Testattu varmuuskopio olisi lyhentänyt katkon noin neljään sekuntiin.','A tested backup would have cut the outage to about four seconds.'))+(G.clicked.includes('uutinen')||(G.clicked.includes('salasana')&&!lv('mfa'))?' '+$t('Klikatut huijauslinkit pidensivät katkoa.','The scam links you clicked made the outage longer.'):'')+(G.acked.includes('huolto')?'':' '+$t('Huoltokatkon kuittaus olisi pitänyt koneet käynnissä hitaammin.','Acknowledging the maintenance notice would have kept the machines running more slowly.'))]);
    else if(bk==='S')fix.push([missed*125,$t(`Koneet olivat pullonkaula: jonossa oli keskimäärin ${Math.round(avgQ)} laatikkoa. Lisälisenssi tuo kolmannen koneen.`,`The machines were the bottleneck: about ${Math.round(avgQ)} boxes queued on average. An extra licence adds a third machine.`)]);
    else{const donors=['T','K'].filter(k=>k!==bk&&G.workers.some(v=>v.st===k)&&idle(k)>.3).sort((a,b)=>idle(b)-idle(a));const nM=G.workers.filter(v=>v.st==='M').length;
      let how=donors.length?$t(`${STN[donors[0]]} oli tyhjänä ${pc(idle(donors[0])*100)} ajasta. Siirrä sieltä yksi ihminen asemalle ${STN[bk]}.`,`${STN[donors[0]]} was idle ${pc(idle(donors[0])*100)} of the time. Move one person from there to ${STN[bk]}.`)
        :nM?$t(`Myyjät toivat lisää tilauksia kuin tuotanto ehti tehdä. Siirrä myyjä asemalle ${STN[bk]}.`,`Sales brought in more orders than production could handle. Move a salesperson to ${STN[bk]}.`)
        :bk==='T'&&!lv('auto')?$t('Rekrytoi tai osta automaattitarkistus.','Recruit or buy automatic checking.'):$t('Rekrytoi lisää väkeä.','Recruit more staff.');
      const parts=[];if(avgQ>=2)parts.push($t(`jonossa oli keskimäärin ${Math.round(avgQ)} laatikkoa`,`about ${Math.round(avgQ)} boxes queued on average`));if(missed)parts.push($t(`${nTil(missed)} jäi jonoon`,`${nTil(missed)} left in the queue`));
      fix.push([missed*125+avgQ*20,$t(`Pullonkaula oli ${STN[bk]}`,`The bottleneck was ${STN[bk]}`)+(parts.length?': '+parts.join($t(', ja ',', and ')):'')+'. '+how])}}
  if(w<3&&!missed&&idle('T')>.25&&idle('K')>.25&&G.workers.filter(v=>v.st==='M').length<2)fix.push([perSeller*120*.6,$t(`Tuotanto oli tyhjänä yli ${pc(Math.min(idle('T'),idle('K'))*100)} ajasta. Yksi myyjä tuo noin ${perSeller} tilausta viikossa, eli noin ${eur(perSeller*120)}. Siirrä väkeä myyntiin.`,`Production was idle over ${pc(Math.min(idle('T'),idle('K'))*100)} of the time. One salesperson brings about ${perSeller} orders a week, about ${eur(perSeller*120)}. Move people into sales.`)]);
  const ex=Object.entries(x.exT).filter(([k,v])=>v>6).sort((a,b)=>b[1]-a[1])[0];
  if(ex)fix.push([ex[1]*15,$t(`Excel-katko hidasti asemaa ${STN[ex[0]]} ${Math.round(ex[1])} sekuntia. Napauta Excel-merkkiä heti, niin asema palaa täyteen vauhtiin.`,`The Excel stoppage slowed ${STN[ex[0]]} for ${Math.round(ex[1])} seconds. Tap the Excel badge straight away to get the station back to full speed.`)]);
  if(w===0&&!G.acked.includes('huolto'))fix.push([900,$t('Huoltokatkoviesti jäi kuittaamatta. Ilman sovittua varamenettelyä koneet pysähtyvät viikon 3 katkossa kokonaan.','The maintenance notice was not acknowledged. Without an agreed fallback, the machines stop completely during the week 3 outage.')]);
  if(lostUU)fix.push([lostUU*110+CU.uu.sakko,$t(`Laakeritalon tilaus jäi vahvistamatta, ja ${lostUU} tilausta menetettiin. Aito viesti tuli tutusta osoitteesta, ja sopimus oli olemassa.`,`Laakeritalo’s order was not confirmed and ${lostUU} orders were lost. The genuine message came from a known address, and the contract existed.`)]);
  const SCAM={uutinen:$t('Uutislinkki oli huijaus: osoite päättyi .info, etkä ollut tilannut uutiskirjettä. Hyökkääjä pääsi koneelle ja pidentää viikon 3 häiriötä.','The news link was a scam: the address ended in .info and you had not subscribed. The attacker got onto the PC and will make the week 3 outage longer.'),
    salasana:lv('mfa')?$t('Annoit tunnukset kalastelijalle. Monivaiheinen tunnistautuminen esti niiden käytön.','You gave your credentials to a phisher. Multi-factor authentication stopped them being used.'):$t('Annoit tunnukset kalastelijalle: kiire ja tunnusten kysyminen ovat tyypillisiä merkkejä. Monivaiheinen tunnistautuminen estäisi niiden käytön.','You gave your credentials to a phisher: urgency and a request for credentials are typical signs. Multi-factor authentication would stop them being used.'),
    lasku:$t('Tilinumeron vaihtuminen sähköpostilla on tyypillinen huijaus. Lähettäjän osoite oli väärä. 1 200 € meni huijarille.','A bank account change by email is a classic scam. The sender’s address was wrong. €1,200 went to the scammer.'),
    ceo:$t('Kiireellinen maksupyyntö, joka ohittaa normaalin hyväksynnän ja kieltää soittamasta, on huijaus. 800 € meni huijarille.','An urgent payment request that skips normal approval and forbids calling is a scam. €800 went to the scammer.')};
  for(const id of G.clicked.slice(x.clicked0))fix.push([{lasku:1200,ceo:800,uutinen:700,salasana:lv('mfa')?0:700}[id],SCAM[id]]);
  if(urgLate)fix.push([urgLate*URGENT_BONUS,$t(`Kiiretilaus myöhästyi ${urgLate===1?'kerran':urgLate+' kertaa'}. Napauta punainen laatikko jonon kärkeen heti, kun se ilmestyy (+${eur(URGENT_BONUS)}).`,`A rush order was late ${urgLate} time${urgLate>1?'s':''}. Tap the red box to the front of the queue as soon as it appears (+${eur(URGENT_BONUS)}).`)]);
  if(ref)fix.push([ref,$t(`Asiakaspalvelussa ei ollut tarpeeksi väkeä, ja viestejä jäi vastaamatta (${eur(ref)}). Yksi ihminen riittää.`,`Customer service was short-staffed and messages went unanswered (${eur(ref)}). One person is enough.`)]);
  if(leftN)fix.push([HIRE*leftN,$t('Uusi työntekijä lähti viikon jälkeen. Rekrytointi kannattaa, kun lisäväelle on töitä useammaksi viikoksi.','A new hire left after a week. Recruiting pays off when there is work for the extra staff for several weeks.')]);
  // meni hyvin
  if(!missed)good.push($t(`Kaikki ${x.dem} tilausta lähtivät rekkaan.`,`All ${x.dem} orders went onto the truck.`));
  if(WK.dem.uu&&x.uuOn>=WK.dem.uu)good.push($t('Laakeritalon toimitus lähti ajallaan.','Laakeritalo’s delivery left on time.'));
  if(x.sold)good.push($t(`Myynti toi ${x.sold} tilausta, noin ${eur(x.sold*CU.va.price)}.`,`Sales brought in ${x.sold} orders, about ${eur(x.sold*CU.va.price)}.`));
  if(G.reported>x.reported0)good.push($t(G.reported-x.reported0===1?'Tunnistit yhden huijauksen.':`Tunnistit ${G.reported-x.reported0} huijausta.`,`You spotted ${G.reported-x.reported0} scam${G.reported-x.reported0>1?'s':''}.`));
  if(x.urgOk)good.push($t(`Kiiretilaukset ehtivät ajallaan (+${eur(x.urgOk*URGENT_BONUS)}).`,`Rush orders made it on time (+${eur(x.urgOk*URGENT_BONUS)}).`));
  if(w===0&&G.acked.includes('huolto'))good.push($t('Kuittasit huoltokatkon, joten varamenettely on sovittu.','You acknowledged the maintenance break, so a fallback is agreed.'));
  if(w===2&&x.out&&x.out<6)good.push($t('Testattu palautus piti katkon lyhyenä.','A tested restore kept the outage short.'));
  fix.sort((a,b)=>b[0]-a[0]);
  // ensi viikko
  let next='';
  if(w<3){const N=WEEKS[w+1],base=N.dem.av+N.dem.va+N.dem.uu+(N.urgent||[]).length,need=base+queueN+capM();
    const caps={T:capWeek('T'),S:capWeek('S'),K:capWeek('K')},low=['T','S','K'].reduce((a,k)=>caps[k]<caps[a]?k:a,'T');
    next=$t(`Ensi viikolla tulee noin ${need} tilausta (myynti ja jono mukana). Hitain asema ${STN[low]} ehtii nykyisellä väellä ${caps[low]}.`,`Next week brings about ${need} orders (sales and queue included). The slowest station, ${STN[low]}, can do ${caps[low]} with the current staff.`)+' '+
      (caps[low]<need?$t(`Se ei riitä: siirrä väkeä asemalle ${STN[low]}${capM()?' myynnistä':''} tai rekrytoi.`,`That is not enough: move people to ${STN[low]}${capM()?' from sales':''} or recruit.`)
        :caps[low]>need+10&&w+1<3?$t('Kapasiteettia jää yli. Lisämyynti kannattaa.','There is spare capacity. Extra sales pay off.'):$t('Se riittää.','That is enough.'));
    if(w+1===1)next+=' '+$t('Laakeritalon tilaus pitää vahvistaa Saapuneista.','Laakeritalo’s order must be confirmed in your inbox.');
    if(w+1===2&&!lv('bak'))next+=' '+$t('Viikolla 3 tulee järjestelmäpäivitys. Testattu varmuuskopio lyhentää mahdollista katkoa.','Week 3 brings a system update. A tested backup shortens any outage.');
    if(w+1===3)next+=' '+$t('Viimeinen viikko on ruuhkaviikko.','The last week is the rush week.')}
  return {good:good.slice(0,3),fix:fix.slice(0,3).map(f=>f[1]),next};
}
function shop(){
  const w=G.w;
  const draw_=()=>{R.showPanel(`<div class="kick">${$t('Ennen viikkoa','Before week')} ${w+2}</div><h2>${$t('Investoinnit','Investments')}</h2>
   <p>${$t('Investoinnit maksetaan kassasta ja ovat voimassa kuun loppuun.','Investments are paid from cash and last until the end of the month.')}</p><div class="cashline">${$t('Kassa','Cash')} <b>${eur(G.kassa)}</b></div>
   <div class="shop">${UPG.map(u=>{const own=lv(u.id),can=G.kassa>=u.price;return `<div class="up"><h4>${u.name}</h4><p>${u.desc}</p><p class="small" style="color:var(--gold)">Roivo: ${u.svc}</p><div class="buy"><b>${own?$t('Käytössä','In use'):eur(u.price)}</b>${own?'':`<button class="btn" data-buy="${u.id}" ${can?'':'disabled'}>${$t('Osta','Buy')}</button>`}</div></div>`}).join('')}</div>
   <div class="row"><button class="btn" id="next">${$t('Viikko','Week')} ${w+2}: ${WEEKS[w+1].name}</button></div>`,true);
   $('#panel').querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const u=UPG.find(x=>x.id===b.dataset.buy);if(G.kassa<u.price)return;G.kassa-=u.price;G.spent+=u.price;G.up[u.id]=1;
     R.track('upgrade',{id:u.id});SFX.buy();draw_()});
   $('#next').onclick=()=>{R.hidePanel();G.w++;W5().round=G.w;R.persist();weekIntro()}};
  draw_();
}
function freeSlot(st){const cap=st==='A'||st==='M'?3:4,used=G.workers.filter(w=>w.st===st).map(w=>w.slot);for(let i=0;i<cap;i++)if(!used.includes(i))return i;return null}
function moveWorker(wk,st){
  if(st===wk.st||!['T','K','A','M'].includes(st))return false;
  const s=freeSlot(st);if(s==null){api.log('warn',$t(`${STN[st]} on täynnä.`,`${STN[st]} is full.`));return false}
  const p=slotPos(wk);wk.fx=p.x;wk.fy=p.y;wk.st=st;wk.slot=s;wk.walk=G.phase==='run'?.8:0;wk.walk0=wk.walk;G.moved++;SFX.shield();return true}
function hire(){
  if(G.workers.length>=MAXW){api.log('warn',$t('Halli on täynnä.','The floor is full.'));return}
  const caps={T:capWeek('T'),K:capWeek('K')},order=['T','K'].sort((a,b)=>caps[a]-caps[b]).concat(['M','A']);
  const st=order.find(k=>freeSlot(k)!=null);if(!st){api.log('warn',$t('Vapaita paikkoja ei ole.','No free places.'));return}
  G.kassa-=HIRE;G.hires++;const L=G.L;
  const w={id:G.workers.length+G.hires*10,st,slot:freeSlot(st),x:0,y:0,skin:SKIN[(G.hires+3)%SKIN.length],hiredW:G.w,risky:G.hires%3===2,
    fx:L.dock.x+20,fy:L.dock.y+L.dock.h/2,walk:G.phase==='run'?5:0,walk0:5};
  G.workers.push(w);SFX.buy();R.track('w5_hire',{n:G.hires});
  api.log('info',G.phase==='run'?$t(`Rekrytointi ${eur(HIRE)}. Uusi työntekijä aloittaa perehdytyksen jälkeen (${STN[st]}).`,`Recruited for ${eur(HIRE)}. The new worker starts after onboarding (${STN[st]}).`):$t(`Rekrytointi ${eur(HIRE)}: uusi työntekijä asemalle ${STN[st]}.`,`Recruited for ${eur(HIRE)}: new worker at ${STN[st]}.`));ctrls()}
function slotPos(wk){const s=G.L.st[wk.st].slots[wk.slot];return{x:s.x,y:s.y}}

// ---------- viestit ----------
function openInbox(){
  const wasRun=G.phase==='run';if(wasRun)G.phase='pause';
  const list=G.inbox.slice().reverse();
  const back=()=>{R.hidePanel();if(wasRun)G.phase='run';ctrls()};
  const view=id=>{const m=msg(id);G.read[id]=true;const ans=G.read[id+'_a'];
    R.showPanel(`<div class="kick">${$t('Saapuneet','Inbox')}</div><h2>${m.subj}</h2><p class="small"><b>${m.from}</b> &lt;${m.addr}&gt;</p><p>${m.body}</p>${m.hint?`<div class="tip"><b>${$t('Vihje','Hint')}</b>${m.hint}</div>`:''}
     ${ans?`<p class="small">${ans}</p><div class="row"><button class="btn" id="bk">${$t('Takaisin','Back')}</button></div>`
     :`<div class="row"><button class="btn" id="act">${m.act}</button><button class="btn ghost" id="rep">${$t('Ilmoita huijaukseksi','Report as scam')}</button><button class="btn ghost" id="bk">${$t('Myöhemmin','Later')}</button></div>`}`,true);
    const a=$('#act'),r=$('#rep');$('#bk').onclick=()=>list.length>1?listView():back();
    if(a)a.onclick=()=>{handle(id,'act');G.read[id+'_a']=m.done;view(id)};
    if(r)r.onclick=()=>{handle(id,'report');G.read[id+'_a']=$t('Ilmoitettu tietoturvalle.','Reported to security.');view(id)}};
  const listView=()=>{if(!list.length){R.showPanel(`<h2>${$t('Saapuneet','Inbox')}</h2><p>${$t('Ei viestejä.','No messages.')}</p><div class="row"><button class="btn" id="bk">${$t('Takaisin','Back')}</button></div>`);$('#bk').onclick=back;return}
    if(list.length===1&&!G.read[list[0]])return view(list[0]);
    R.showPanel(`<div class="kick">${$t('Saapuneet','Inbox')}</div><h2>${$t('Viestit','Messages')}</h2><div class="shop">${list.map(id=>{const m=msg(id);return `<button class="up" data-m="${id}" style="text-align:left;cursor:pointer"><h4>${G.read[id]?'':'● '}${m.subj}</h4><p class="small">${m.from}</p></button>`}).join('')}</div><div class="row"><button class="btn" id="bk">${$t('Takaisin halliin','Back to the floor')}</button></div>`,true);
    $('#panel').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>view(b.dataset.m));$('#bk').onclick=back};
  listView();
}
const LEGIT={huolto:1,tilaus:1};
function handle(id,a){
  G.handled=G.handled||{};if(G.handled[id])return;G.handled[id]=a;
  if(a==='report'){if(LEGIT[id]){if(id==='tilaus')api.log('warn',$t('Ilmoitit Laakeritalon aidon tilauksen huijaukseksi. Tilaukset eivät tule tuotantoon.','You reported Laakeritalo’s real order as a scam. The orders won’t enter production.'))}else{G.reported++;api.log('ok',$t('Huijaus ilmoitettu. Hyvä havainto.','Scam reported. Good catch.'));SFX.coin()}return}
  if(id==='huolto'){G.acked.push('huolto');api.log('ok',$t('Huoltokatko kalenterissa. Varamenettely sovittu.','Maintenance break in the calendar. Fallback agreed.'))}
  else if(id==='tilaus'){G.confirmed=true;for(const k of G.pendingUU)spawn(k);G.pendingUU=[];api.log('ok',$t('Laakeritalon tilaus vahvistettu.','Laakeritalo’s order confirmed.'))}
  else{G.clicked.push(id);const loss={lasku:1200,ceo:800}[id]||0;if(loss){G.kassa-=loss;G.scamLoss+=loss;api.log('warn',$t(`Maksoit ${eur(loss)} huijarille.`,`You paid ${eur(loss)} to a scammer.`))}
    else api.log('info',$t('Linkki avattu.','Link opened.'))}
}

// ---------- tulos ----------
function finish(){
  stop();const w=W5(),onTime=G.uuTot?G.uuOn/G.uuTot:0;G.cashOk=G.kassa>=0;const goal=G.cashOk&&onTime>=GOAL_ON_TIME;
  const score=Math.max(0,G.shipTot*50+Math.max(0,G.kassa)+G.reported*100);
  const stars=goal?(score>=STAR3?3:score>=STAR2?2:1):0;
  w.done=w.done||goal;w.score=score;w.best=Math.max(w.best||0,score);w.stars=Math.max(w.stars||0,stars);w.round=0;w.snap=null;
  const gain=Math.max(0,G.kassa-G.start);SAVE.cash+=gain;
  R.track('world_complete',{world:5,score,goal:goal?1:0});R.track('w5_stars',{stars});
  if(['w1','w2','w3','w4','w5'].every(k=>SAVE[k]&&SAVE[k].done)&&goal)R.track('game_complete');R.persist();
  const dem=WEEKS.reduce((a,W)=>a+W.dem.av+W.dem.va+W.dem.uu,0)+G.sold+G.urgTot;
  const losses=[[G.sakot,$t('Sopimussakot','Contract penalties')],[G.scamLoss,$t('Maksut huijareille','Payments to scammers')],[G.refunds,$t('Hyvitykset vastaamattomista viesteistä','Refunds for unanswered messages')],[G.overdraft||0,$t('Tilinylityskulut','Overdraft charges')],[G.hires&&G.workers.length<BASEW+G.hires?HIRE*(BASEW+G.hires-G.workers.length):0,$t('Hukkaan menneet rekrytoinnit','Wasted recruitment fees')]].sort((a,b)=>b[0]-a[0]);
  const cl=[];
  if(G.clicked.includes('uutinen'))cl.push($t('Avasit uutislinkin viikolla 1. Hyökkääjä odotti järjestelmässä ja pidensi häiriötä.','You opened the news link in week 1. The attacker waited in the system and made the outage longer.'));
  if(G.clicked.includes('salasana'))cl.push(lv('mfa')?$t('Annoit tunnukset viikolla 2. Monivaiheinen tunnistautuminen esti niiden käytön.','You gave away your credentials in week 2. Multi-factor authentication stopped them being used.'):$t('Annoit tunnukset viikolla 2. Hyökkääjä käytti niitä häiriöviikolla.','You gave away your credentials in week 2. The attacker used them in the incident week.'));
  if(G.clicked.includes('lasku'))cl.push($t('Maksoit laskun väärälle tilille.','You paid an invoice to the wrong account.'));
  if(G.clicked.includes('ceo'))cl.push($t('Maksoit toimitusjohtajan nimissä tulleen laskun. Oikea toimitusjohtaja ei ollut lähettänyt sitä.','You paid an invoice sent in the managing director’s name. The real managing director never sent it.'));
  R.showPanel(`<div class="kick">DELIVER · ${$t('kuukauden tulos','month result')}</div><h2>${goal?$t('Tavoite saavutettu','Goal reached'):$t('Tavoite jäi saavuttamatta','Goal missed')}</h2>
   <div class="stars" aria-label="${stars}/3">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <table class="tbl"><tr><td>${$t('Toimitettu','Delivered')}</td><td>${G.shipTot} / ${dem}</td></tr><tr><td>${$t('Laakeritalon tilauksista ajallaan','Laakeritalo orders on time')}</td><td>${pc(onTime*100)}</td></tr><tr><td>${$t('Kassa kuun lopussa','Cash at month end')}</td><td>${eur(G.kassa)}</td></tr><tr><td>${$t('Myynnin tuomat tilaukset','Orders from sales')}</td><td>${G.sold}</td></tr><tr><td>${$t('Kiiretilauksia ajallaan','Rush orders on time')}</td><td>${G.urgOk}/${G.urgTot}</td></tr><tr><td>${$t('Rekrytoinnit','Recruits')}</td><td>${G.hires}</td></tr><tr><td>${$t('Ilmoitetut huijaukset','Scams reported')}</td><td>${G.reported}/4</td></tr><tr><td><b>${$t('Pisteet','Points')}</b></td><td><b>${num(score)}</b></td></tr></table>
   ${losses[0][0]>0?`<div class="tip"><b>${$t('Suurin menetys','Biggest loss')}</b>${losses[0][1]}: ${eur(losses[0][0])}</div>`:''}
   ${cl.length?`<div class="alert">${cl.join(' ')}</div>`:''}
   <p class="small">${$t(`Tähdet: kaksi ${num(STAR2)}, kolme ${num(STAR3)} pistettä. Tavoitteen pitää täyttyä.`,`Stars: two from ${num(STAR2)}, three from ${num(STAR3)} points. The goal must be met.`)}</p>
   ${gain?`<p class="small">${$t(`Kuun tulos ${eur(gain)} siirtyy yhteiseen kassaan.`,`The month’s profit of ${eur(gain)} goes to your shared cash.`)}</p>`:''}
   <div class="row">${goal?`<button class="btn" id="card">${$t('Tuloskortti ja havainnot','Result card and insights')}</button><button class="btn ghost" id="again">${$t('Pelaa uudelleen','Play again')}</button>`:`<button class="btn" id="again">${$t('Pelaa uudelleen','Play again')}</button><button class="btn ghost" id="hb">${$t('Päävalikkoon','Main menu')}</button>`}</div>`,true);
  $('#again').onclick=()=>{R.hidePanel();R.track('replay',{world:5});newGame()};
  if(!goal){$('#hb').onclick=R.toHub;return}
  $('#card').onclick=()=>{
    const sec=Math.max(10,100-G.clicked.length*25+G.reported*8+(lv('bak')?10:0));
    const prof=G.moved>=2&&G.hist[1]&&G.hist[1].ship>=G.hist[1].dem?$t(['Pullonkaulan metsästäjä','Siirsit väen sinne, mihin työ kasaantui.'],['Bottleneck Hunter','You moved people to where the work piled up.'])
      :(lv('bak')&&!G.clicked.length)?$t(['Varautuja','Valmistauduit häiriöön ennen kuin se tuli, etkä avannut ovea hyökkääjälle.'],['Prepared Leader','You prepared for the incident before it came and kept the door shut to attackers.'])
      :$t(['Kasvun rakentaja','Pidit uuden asiakkaan toimitukset liikkeessä.'],['Growth Builder','You kept the new customer’s deliveries moving.']);
    R.worldEnd({key:'w5',num:'05',world:'Deliver',title:stars===3?'Flow Master':'Delivery Lead',img:'deliver',score,idx:Math.min(4,stars+1),pName:prof[0],pText:prof[1],next:null,
      dims:{cost:Math.max(10,G.kassa/40),sec,prod:G.shipTot/dem*100},
      line:$t('Johdin konepajaa neljä viikkoa ja etsin pullonkaulan.','I ran a machine shop for four weeks and hunted down the bottleneck.'),
      extra:$t(`${stars}/3 tähteä. Pystytkö parempaan?`,`${stars}/3 stars. Can you beat it?`),
      levelNote:$t('Taso lasketaan tavoitteesta ja pisteistä.','The level is based on the goal and your points.'),
      real:$t([`<b>Pullonkaula.</b> Toimitukset määräytyvät hitaimman vaiheen mukaan. Lisäresurssi muualle ei auta. Roivon IT360-kartoitus näyttää, mihin työaika kuluu ja missä työ pysähtyy.`,
        `<b>Lisenssit.</b> Automaattitarkistus sisältyi jo lisenssiin. Monessa yrityksessä maksetaan ominaisuuksista, joita kukaan ei käytä. Roivo tekee sopimukset, vastuut ja sisällöt näkyviksi.`,
        `<b>Varautuminen.</b> Huoltokatkosta kerrottiin etukäteen, ja huijaukset olivat tunnistettavissa. Testattu palautus ja henkilöstön tietoturvaosaaminen ratkaisevat, paljonko häiriö maksaa.`],
       [`<b>Bottleneck.</b> Deliveries follow the slowest step. Extra resources elsewhere do not help. Roivo’s IT360 assessment shows where work time goes and where work stops.`,
        `<b>Licences.</b> Automatic checking was already in the licence. Many companies pay for features nobody uses. Roivo makes contracts, ownership and contents visible.`,
        `<b>Preparedness.</b> The maintenance break was announced in advance and the scams were recognisable. A tested restore and staff security skills decide what an incident costs.`])})};
}
function pause(){G.phase='pause';R.showPanel(`<div class="kick">${$t('Tauko','Paused')}</div><h2>${$t('Halli pysäytetty','Floor paused')}</h2>${R.note('w5')}<div class="row"><button class="btn" id="res">${$t('Jatka','Resume')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="hb">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#res').onclick=()=>{R.hidePanel();G.phase='run'};$('#rl').onclick=()=>R.rules('w5',pause);$('#hb').onclick=()=>{stop();R.toHub()}}

// ---------- syöte ----------
function lpos(e){const r=api.cv.getBoundingClientRect();return[(e.clientX-r.left)/G.sc,(e.clientY-r.top)/G.sc]}
const inR=(p,r)=>p[0]>=r.x&&p[0]<=r.x+r.w&&p[1]>=r.y&&p[1]<=r.y+r.h;
function stationAt(p){for(const k of ['T','S','K','A','M'])if(inR(p,G.L.st[k]))return k;return null}
function workerAt(p){let best=null,bd=26;for(const w of G.workers){const q=wpos(w),d=Math.hypot(q.x-p[0],q.y-4-p[1]);if(d<bd){bd=d;best=w}}return best}
addEventListener('pointerdown',e=>{if(!G||!api||e.target!==api.cv||!['plan','run'].includes(G.phase))return;const p=lpos(e);
  const wk=workerAt(p);if(wk){G.drag={w:wk,x0:p[0],y0:p[1],x:p[0],y:p[1],moved:false};try{api.cv.setPointerCapture(e.pointerId)}catch(_){}return}
  for(const h of G.hits)if(inR(p,h)){
    if(h.t==='excel'){G.excel[h.k]=false;SFX.coin();api.log('ok',$t(`${STN[h.k]}: Excel-siirto purettu.`,`${STN[h.k]}: Excel transfer cleared.`));return}
    if(h.t==='mail'){openInbox();return}
    if(h.t==='box'){const i=G.boxes.indexOf(h.b);if(i>=0){G.boxes.splice(i,1);G.boxes.unshift(h.b);SFX.shield()}return}}
  const st=stationAt(p);if(G.sel&&st){moveWorker(G.sel,st);G.sel=null}});
addEventListener('pointermove',e=>{if(!G||!G.drag)return;const p=lpos(e);G.drag.x=p[0];G.drag.y=p[1];if(Math.hypot(p[0]-G.drag.x0,p[1]-G.drag.y0)>8)G.drag.moved=true});
addEventListener('pointerup',e=>{if(!G||!G.drag)return;const d=G.drag;G.drag=null;
  if(d.moved){const st=stationAt([d.x,d.y]);if(st)moveWorker(d.w,st);G.sel=null}
  else G.sel=G.sel===d.w?null:d.w});
addEventListener('pointercancel',()=>{if(G)G.drag=null});
addEventListener('keydown',e=>{if(!G||!api||!api.el.classList.contains('on')||$('#ov').classList.contains('on'))return;
  if((e.key==='p'||e.key==='Escape')&&G.phase==='run')pause();
  if(e.key===' '&&G.phase==='plan'){e.preventDefault();const b=$('#d5go');b&&b.click()}});
addEventListener('resize',()=>{if(G&&G.L&&api.el.classList.contains('on')){G.L=layout();fit()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&G.phase==='run'&&api.el.classList.contains('on'))pause()});

// ---------- silmukka ----------
function loop(t){
  raf=requestAnimationFrame(loop);if(!G||G.phase==='off'){return}
  const dt=Math.min(.05,(t-last)/1000);last=t;G.anim=(G.anim||0)+dt;
  if(G.L&&(api.stage.clientWidth!==G.fw||api.stage.clientHeight!==G.fh)){G.L=layout();fit()}
  if(G.phase==='run')step(dt);
  hud();draw();
}
function hud(){
  api.set('cash',eur(G.kassa));
  api.set('time',G.phase==='plan'?$t('Valmistelu','Planning'):Math.max(0,Math.ceil(WEEK()-G.t))+' s');
  api.set('ship',`${G.wk?G.wk.ship:0}/${G.wk?G.wk.dem:0}`,G.wk?G.wk.ship/G.wk.dem*100:0,'var(--green)');
  api.set('q',G.boxes.length+'');
}

// ---------- piirto ----------
function wpos(w){const p=slotPos(w);if(w.walk&&w.walk0){const k=1-w.walk/w.walk0;return{x:w.fx+(p.x-w.fx)*k,y:w.fy+(p.y-w.fy)*k-Math.abs(Math.sin(k*Math.PI*4))*4}}
  if(G.drag&&G.drag.w===w&&G.drag.moved)return{x:G.drag.x,y:G.drag.y+8};return p}
function box(x,c,cx,cy,s,k,a=1){c.globalAlpha=a;c.fillStyle='rgba(0,0,0,.25)';c.fillRect(cx-s/2+2,cy-s/2+3,s,s);
  c.fillStyle=k==='uu'?'#d8a64a':'#c58f5b';R.rr(c,cx-s/2,cy-s/2,s,s,3);c.fill();
  c.fillStyle=CU[k].tape;c.fillRect(cx-s/2,cy-2.5,s,5);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(cx-s/2,cy-s/2,s,3);
  if(k==='uu'){c.fillStyle='#2a1640';c.font=`900 ${Math.round(s*.6)}px Figtree`;c.textAlign='center';c.fillText('★',cx,cy+s*.22)}c.globalAlpha=1}
function urg(c,b,cx,cy,s){if(!b.urgent)return;const left=Math.max(0,b.dl-G.t),late=left<=0;
  c.strokeStyle=late?'#7a6a80':'#ff4d3d';c.lineWidth=2.5;R.rr(c,cx-s/2-3,cy-s/2-3,s+6,s+6,5);c.stroke();
  c.fillStyle=late?'#7a6a80':'#ff4d3d';c.font='900 10px Figtree';c.textAlign='center';c.fillText(late?'×':Math.ceil(left)+'s',cx,cy-s/2-6)}
function person(c,x,y,skin,sel,walking,t,dim){
  c.save();c.translate(x,y);if(dim)c.globalAlpha=.55;
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,15,11,4,0,0,7);c.fill();
  if(sel){c.strokeStyle='#E5B65D';c.lineWidth=3;c.beginPath();c.ellipse(0,15,15,6,0,0,7);c.stroke()}
  const bob=walking?Math.sin(t*18)*1.5:0;
  c.fillStyle='#24173f';R.rr(c,-6,5+bob,5,10,2);c.fill();R.rr(c,1,5-bob,5,10,2);c.fill();
  c.fillStyle='#DC7B60';R.rr(c,-9,-8,18,16,6);c.fill();c.fillStyle='#FFC99C';c.fillRect(-9,-2,18,3);
  c.fillStyle=skin;c.beginPath();c.arc(0,-14,7,0,7);c.fill();
  c.fillStyle='#E5B65D';c.beginPath();c.arc(0,-16,7.5,Math.PI,0);c.fill();c.fillRect(-9,-16.5,18,2.5);
  c.restore()}
function machine(c,x,y,on,down,t){c.save();c.translate(x,y);
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,18,20,5,0,0,7);c.fill();
  c.fillStyle=down?'#5a2433':'#3b2c66';R.rr(c,-20,-18,40,34,7);c.fill();c.strokeStyle=down?'#ff6b5a':'rgba(255,201,156,.35)';c.lineWidth=2;c.stroke();
  c.save();c.translate(0,-2);c.rotate(on&&!down?t*4:0);c.strokeStyle=down?'#ff6b5a':'#8FC9AE';c.lineWidth=3;c.beginPath();c.arc(0,0,8,0,7);c.stroke();
  for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.fillStyle=down?'#ff6b5a':'#8FC9AE';c.fillRect(-2,-12,4,4)}c.restore();
  c.fillStyle=on&&!down?'#8FC9AE':down?'#ff6b5a':'#5c4a86';c.beginPath();c.arc(14,-12,2.5,0,7);c.fill();c.restore()}
function panel(c,r,hot,warn){c.fillStyle='rgba(11,6,40,.86)';R.rr(c,r.x,r.y,r.w,r.h,14);c.fill();c.lineWidth=hot?2.5:1.2;c.strokeStyle=warn?'#ff6b5a':hot?'#DC7B60':'rgba(255,201,156,.22)';c.stroke()}
function draw(){
  if(!G||!G.L)return;const c=api.cv.getContext('2d'),L=G.L,t=G.anim||0;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,api.cv.width,api.cv.height);c.setTransform(G.sc*G.dpr,0,0,G.sc*G.dpr,0,0);
  G.hits=[];
  const dem=G.wk?G.wk.dem:24,caps={T:capWeek('T'),S:G.outage>0?0:capWeek('S'),K:capWeek('K')};
  const minK=['T','S','K'].reduce((a,k)=>caps[k]<caps[a]?k:a,'T');
  const qLen=k=>G.boxes.filter(b=>b.at===k).length;
  // hihnat asemien välillä
  c.strokeStyle='rgba(255,201,156,.14)';c.lineWidth=14;c.lineCap='round';
  const ctr=r=>[r.x+r.w/2,r.y+r.h/2];
  const chain=[L.dock,L.st.T,L.st.S,L.st.K,L.truck].map(ctr);
  c.beginPath();chain.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();
  c.setLineDash([6,10]);c.lineDashOffset=-(t*30)%16;c.strokeStyle='rgba(255,201,156,.35)';c.lineWidth=2;c.beginPath();chain.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.setLineDash([]);
  // myynti ja tilauslaituri
  {const d=L.dock,nM=servers('M');panel(c,d,false,false);c.fillStyle='#FFC99C';c.font='800 15px Figtree';c.textAlign='left';c.fillText($t('Myynti','Sales'),d.x+10,d.y+20);
   const left=G.arrivals?G.arrivals.length:0;c.font='600 12px Figtree';c.fillStyle='#b9a3a0';
   const l1=$t(`Tulossa ${left}`,`Coming ${left}`),l2=nM?$t(`myynti tuo ~${capM()}/vk`,`sales bring ~${capM()}/wk`):$t('ei myyjiä','no salespeople');
   if(L.land){c.fillText(l1,d.x+10,d.y+38);c.fillStyle=nM?'#8FC9AE':'#b9a3a0';wrap(c,l2,d.x+10,d.y+54,d.w-16,14);
     let y=d.y+92;for(const k of ['av','va','uu']){if(!WEEKS[G.w].dem[k])continue;box(0,c,d.x+20,y,14,k);c.fillStyle='#f6e7da';c.font='700 11px Figtree';c.textAlign='left';c.fillText(CU[k].short,d.x+32,y+4);y+=22}
     if(G.pendingUU&&G.pendingUU.length){c.fillStyle='#E5B65D';c.font='700 11px Figtree';wrap(c,$t(`${G.pendingUU.length} odottaa vahvistusta`,`${G.pendingUU.length} awaiting confirmation`),d.x+10,y+6,d.w-16,14)}}
   else{c.fillText(`${l1} · `,d.x+10,d.y+40);const w1=c.measureText(`${l1} · `).width;c.fillStyle=nM?'#8FC9AE':'#b9a3a0';c.fillText(l2,d.x+10+w1,d.y+40);
     let x=d.x+18;for(const k of ['av','va','uu']){if(!WEEKS[G.w].dem[k])continue;box(0,c,x,d.y+62,13,k);c.fillStyle='#f6e7da';c.font='700 11px Figtree';c.textAlign='left';c.fillText(CU[k].short,x+10,d.y+66);x+=c.measureText(CU[k].short).width+26}
     if(G.pendingUU&&G.pendingUU.length){c.fillStyle='#E5B65D';c.font='700 11px Figtree';c.textAlign='left';c.fillText($t(`${G.pendingUU.length} Laakeritalon tilausta odottaa vahvistusta`,`${G.pendingUU.length} Laakeritalo orders await confirmation`),d.x+10,d.y+84)}}
   for(const sl of d.slots){c.strokeStyle='rgba(143,201,174,.3)';c.setLineDash([4,4]);c.lineWidth=1.5;c.beginPath();c.ellipse(sl.x,sl.y+15,13,5,0,0,7);c.stroke();c.setLineDash([])}}
  // asemat
  for(const k of ['T','S','K']){const s=L.st[k],bott=caps[k]<dem&&k===minK,hot=qLen(k)>=6;
    panel(c,s,bott||hot,G.excel[k]||(k==='S'&&G.outage>0));
    c.fillStyle='#FFC99C';c.font='800 15px Figtree';c.textAlign='left';c.fillText(STN[k],s.x+10,s.y+20);
    c.font='600 12px Figtree';c.fillStyle=bott?'#ff8f7a':'#b9a3a0';c.textAlign='right';
    if(L.land){c.textAlign='left';c.fillText($t(`ehtii ${caps[k]} / vk`,`can do ${caps[k]} / wk`),s.x+10,s.y+38)}else c.fillText($t(`ehtii ${caps[k]} / vk`,`can do ${caps[k]} / wk`),s.x+s.w-10,s.y+20);
    if(bott){c.fillStyle='#DC7B60';const tw=c.measureText($t('PULLONKAULA','BOTTLENECK')).width+16;R.rr(c,s.x+s.w-tw-8,s.y-9,tw,18,9);c.fill();c.fillStyle='#1b0f22';c.font='900 11px Figtree';c.textAlign='center';c.fillText($t('PULLONKAULA','BOTTLENECK'),s.x+s.w-tw/2-8,s.y+4)}
    // jono
    const q=G.boxes.filter(b=>b.at===k),bs=L.land?18:17,cols=Math.floor(s.q.w/(bs+4)),maxN=cols*Math.floor(s.q.h/(bs+4));
    c.fillStyle='rgba(255,255,255,.03)';R.rr(c,s.q.x,s.q.y,s.q.w,s.q.h,8);c.fill();
    if(!q.length){c.fillStyle='rgba(185,163,160,.5)';c.font='600 11px Figtree';c.textAlign='center';c.fillText($t('jono tyhjä','queue empty'),s.q.x+s.q.w/2,s.q.y+s.q.h/2+4)}
    q.slice(0,maxN).forEach((b,i)=>{const bx=s.q.x+6+(i%cols)*(bs+4)+bs/2,by=s.q.y+6+Math.floor(i/cols)*(bs+4)+bs/2;box(0,c,bx,by,bs,b.k);urg(c,b,bx,by,bs);G.hits.push({t:'box',b,x:bx-bs/2,y:by-bs/2,w:bs,h:bs})});
    if(q.length>maxN){c.fillStyle='#ff8f7a';c.font='800 12px Figtree';c.textAlign='right';c.fillText('+'+(q.length-maxN),s.q.x+s.q.w-4,s.q.y+s.q.h-4)}
    if(q.length){c.fillStyle=hot?'#ff8f7a':'#b9a3a0';c.font='700 11px Figtree';c.textAlign='left';c.fillText($t(`jonossa ${q.length}`,`${q.length} queued`),s.q.x+4,s.q.y+s.q.h+12>s.y+s.h?s.q.y-4:s.q.y+s.q.h+12)}
    // työpiste
    c.fillStyle='rgba(143,201,174,.07)';R.rr(c,s.work.x,s.work.y,s.work.w,s.work.h,8);c.fill();
    const jobs=G.jobs[k];jobs.forEach((j,i)=>{const n=Math.max(1,jobs.length),bx=s.work.x+s.work.w*(i+.5)/n,by=s.work.y+s.work.h/2;
      box(0,c,bx,by-4,16,j.box.k);urg(c,j.box,bx,by-4,16);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(bx-12,by+10,24,4);c.fillStyle='#8FC9AE';c.fillRect(bx-12,by+10,24*Math.min(1,j.t),4)});
    // koneet tai työntekijöiden paikat
    if(k==='S'){for(let i=0;i<machines();i++){const sl=s.slots[i];machine(c,sl.x,sl.y,G.jobs.S.length>i,G.outage>0,t)}
      if(G.outage>0){c.fillStyle='#ff6b5a';c.font='800 13px Figtree';c.textAlign='center';c.fillText($t(`Järjestelmä alhaalla ${Math.ceil(G.outage)} s`,`System down ${Math.ceil(G.outage)} s`),s.work.x+s.work.w/2,s.work.y-4>s.y+24?s.work.y-4:s.y+s.h-8)}}
    else for(let i=0;i<4;i++){const sl=s.slots[i];c.strokeStyle='rgba(255,201,156,.14)';c.setLineDash([4,4]);c.lineWidth=1.5;c.beginPath();c.ellipse(sl.x,sl.y+15,13,5,0,0,7);c.stroke();c.setLineDash([])}
    // Excel-katko
    if(G.excel[k]){const ex={x:s.work.x+s.work.w/2-34,y:s.work.y+s.work.h/2-16,w:68,h:32};const pl=.6+.4*Math.sin(t*8);
      c.fillStyle=`rgba(220,123,96,${pl})`;R.rr(c,ex.x,ex.y,ex.w,ex.h,8);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();
      c.fillStyle='#1b0f22';c.font='900 12px Figtree';c.textAlign='center';c.fillText('EXCEL',ex.x+ex.w/2,ex.y+14);c.font='700 10px Figtree';c.fillText($t('napauta','tap'),ex.x+ex.w/2,ex.y+26);G.hits.unshift({t:'excel',k,...ex})}
  }
  // asiakaspalvelu
  {const a=L.st.A;panel(c,a,false,G.msgs>3);c.fillStyle='#FFC99C';c.font='800 15px Figtree';c.textAlign='left';c.fillText(STN.A,a.x+10,a.y+20);
   c.font='600 12px Figtree';c.fillStyle=G.msgs>3?'#ff8f7a':'#b9a3a0';
   const nA=G.workers.filter(w=>w.st==='A').length;
   c.fillText(nA?$t(`Viestejä odottaa ${G.msgs}`,`${G.msgs} messages waiting`):$t(`Ei ketään: ${G.msgs} viestiä odottaa`,`Nobody here: ${G.msgs} messages waiting`),a.x+10,a.y+38);
   for(let i=0;i<Math.min(G.msgs,8);i++){const bx=a.x+(L.land?20:16)+i*(L.land?20:13),by=L.land?a.y+70:a.y+54;c.fillStyle='#f6e7da';R.rr(c,bx-7,by-6,14,10,3);c.fill();c.beginPath();c.moveTo(bx-3,by+4);c.lineTo(bx-5,by+8);c.lineTo(bx+1,by+4);c.fill()}
   for(let i=0;i<3;i++){const sl=a.slots[i];c.strokeStyle='rgba(255,201,156,.14)';c.setLineDash([4,4]);c.lineWidth=1.5;c.beginPath();c.ellipse(sl.x,sl.y+15,13,5,0,0,7);c.stroke();c.setLineDash([])}}
  // saapuneet
  {const m=L.mail,un=G.inbox.filter(x=>!G.read[x]).length;panel(c,m,un>0,false);c.fillStyle='#FFC99C';c.font='800 15px Figtree';c.textAlign='left';c.fillText($t('Saapuneet','Inbox'),m.x+10,m.y+20);
   const ex=m.x+m.w/2,ey=m.y+m.h/2+10,pl=un?(1+Math.sin(t*6)*.08):1;c.save();c.translate(ex,ey);c.scale(pl,pl);c.fillStyle=un?'#E5B65D':'#5c4a86';R.rr(c,-22,-14,44,28,5);c.fill();c.strokeStyle='#1b0f22';c.lineWidth=2;c.beginPath();c.moveTo(-22,-14);c.lineTo(0,3);c.lineTo(22,-14);c.stroke();c.restore();
   if(un){c.fillStyle='#DC7B60';c.beginPath();c.arc(ex+22,ey-14,10,0,7);c.fill();c.fillStyle='#fff';c.font='900 12px Figtree';c.textAlign='center';c.fillText(un,ex+22,ey-10)}
   G.hits.push({t:'mail',x:m.x,y:m.y,w:m.w,h:m.h})}
  // rekka
  {const r=L.truck;panel(c,r,false,false);c.fillStyle='#FFC99C';c.font='800 15px Figtree';c.textAlign='left';c.fillText($t('Rekka','Truck'),r.x+10,r.y+20);
   const sh=G.wk?G.wk.ship:0,dm=G.wk?G.wk.dem:1;
   const tw=L.land?140:210,th=L.land?70:46,tx=L.land?r.x+(r.w-tw)/2:r.x+150,ty=L.land?r.y+120:r.y+18;
   c.fillStyle='#e9dccb';R.rr(c,tx,ty,tw*.72,th,6);c.fill();c.fillStyle='#8FC9AE';R.rr(c,tx+2,ty+th-6-(th-12)*Math.min(1,sh/dm),tw*.72-4,(th-12)*Math.min(1,sh/dm)+4,4);c.fill();
   c.fillStyle='#DC7B60';R.rr(c,tx+tw*.74,ty+th*.3,tw*.26,th*.7,6);c.fill();c.fillStyle='#bfe3f2';c.fillRect(tx+tw*.8,ty+th*.38,tw*.14,th*.22);
   c.fillStyle='#24173f';for(const wx of [tx+tw*.15,tx+tw*.55,tx+tw*.88]){c.beginPath();c.arc(wx,ty+th+3,7,0,7);c.fill()}
   c.fillStyle='#f6e7da';c.font='900 24px Figtree';c.textAlign='left';c.fillText(`${sh}`,r.x+10,L.land?r.y+56:r.y+56);c.font='600 12px Figtree';c.fillStyle='#b9a3a0';c.fillText(`/ ${dm} ${$t('tilausta','orders')}`,r.x+10+c.measureText(`${sh}`).width*2+6,L.land?r.y+56:r.y+56);
   if(L.land){c.fillText($t('Laakeritalo','Laakeritalo'),r.x+10,r.y+230);c.fillStyle='#E5B65D';c.font='800 13px Figtree';c.fillText(`★ ${G.wk?G.wk.uuOn:0} / ${G.wk?G.wk.uu:0}`,r.x+10,r.y+248)}
   else if(G.wk&&G.wk.uu){c.fillStyle='#E5B65D';c.font='800 12px Figtree';c.fillText(`★ ${G.wk.uuOn} / ${G.wk.uu}`,r.x+10,r.y+74)}}
  // liikkuvat laatikot
  for(const m of G.moving){const to=m.to==='R'?ctr(L.truck):m.to==='T'||m.to==='S'||m.to==='K'?[L.st[m.to].q.x+14,L.st[m.to].q.y+14]:ctr(L.truck);
    const k=m.p,x=m.from[0]+(to[0]-m.from[0])*k,y=m.from[1]+(to[1]-m.from[1])*k-Math.sin(k*Math.PI)*12;box(0,c,x,y,16,m.box.k);urg(c,m.box,x,y,16)}
  // työntekijät
  const order=[...G.workers].sort((a,b)=>wpos(a).y-wpos(b).y);
  for(const w of order){const p=wpos(w);person(c,p.x,p.y,w.skin,G.sel===w,!!w.walk||(G.drag&&G.drag.w===w&&G.drag.moved),t,false);if(w.hiredW===G.w){c.fillStyle='#8FC9AE';c.font='800 9px Figtree';c.textAlign='center';c.fillText(w.walk>.9?$t('perehdytys','onboarding'):$t('UUSI','NEW'),p.x,p.y-26)}}
  // pudotuskohteen korostus
  if((G.drag&&G.drag.moved)||G.sel){const p=G.drag?[G.drag.x,G.drag.y]:null;for(const k of ['T','K','A','M']){const s=L.st[k];const over=p&&inR(p,s);if(over||G.sel){c.strokeStyle=over?'#E5B65D':'rgba(229,182,93,.35)';c.lineWidth=over?3:1.5;c.setLineDash([8,6]);R.rr(c,s.x+3,s.y+3,s.w-6,s.h-6,12);c.stroke();c.setLineDash([])}}}
  for(const f of G.floats){c.globalAlpha=Math.min(1,f.l*1.5);c.fillStyle=f.c||'#f6e7da';c.font='800 14px Figtree';c.textAlign='center';c.fillText(f.t,f.x,f.y)}c.globalAlpha=1;
}
function wrap(c,txt,x,y,maxW,lh){let line='';for(const w of txt.split(' ')){const t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){c.fillText(line,x,y);y+=lh;line=w}else line=t}c.fillText(line,x,y)}

R.worlds.w5={start,stop,_g:()=>G}; // _g: testauskäyttöön
if(/[?&]testi/.test(location.search))window.__deliver={G:()=>G,moveWorker,handle,openInbox,step,hire,analyse};
}
