// ROIVO Business Survival · 05 DELIVER – pelin laskentamalli
// Sama malli ajaa pelin ja laskurin (tools/deliver-laskuri.js). Peli on deterministinen:
// sama päätös tuottaa aina saman tuloksen. Luvut ovat demon esimerkkiarvoja.
(function(root){
const P={
  hours:{T:16,K:24,A:20},       // tarkistus, keräily, asiakaspalvelu (h/vk), yhteensä 60 h
  total:60,minH:8,
  minT:10,minTauto:6,minK:8,    // minuuttia tilausta kohden
  S:150,Sup:210,                // koneiden kapasiteetti, lisälisenssillä tai kilpailutetulla lisenssillä
  dev:8,                        // kehitystunnit viikossa
  fixed:3000,start:800,         // kiinteät kulut viikossa, aloituskassa
  perehdytys:4,                 // tarkistajan tunnit, jotka käyttöönottoviikolla menevät perehdytykseen
  msgPerH:8,msgCost:12,         // vastaamattomia viestejä tunnista, hyvitys viestiä kohden
  cust:{
    av:{n:70,kate:30,sakko:500,from:0},
    va:{n:50,kate:25,sakko:0,from:0},
    uu:{n:40,kate:15,sakko:1200,from:1}
  },
  devCost:{auto:6,vastuu:2,vara:4,mfa:2,bak:3},
  money:{lisa:1200,kilp:600,interim:900},
  scam:{invoice:1200,ceo:800},
  // viikon 3 häiriö: [peruskerroin, varamenettely, testattu varmuuskopio]
  hairio:[[.6,.2,.2],[.5,.15,.2],[.3,.2,.2]], // päivitys epäonnistuu aina: palautus kestää ilman testattua varmuuskopiota
  goalOnTime:.9
};
// Saapuneet-kansio. legit = aito viesti. act = mitä tapahtuu, kun pelaaja toimii viestin mukaan.
const INBOX=[
  {id:'huolto',w:0,legit:true},
  {id:'uutinen',w:0,legit:false,foot:'malware'},
  {id:'tilaus',w:1,legit:true},
  {id:'palautus',w:1,legit:true},
  {id:'salasana',w:1,legit:false,foot:'cred'},
  {id:'lasku',w:1,legit:false,scam:'invoice'},
  {id:'ceo',w:3,legit:false,scam:'ceo'}
];
const ORDER0=['av','va','uu'];

function fresh(start){start=start||P.start;
  return {w:0,kassa:start,start,jono:{av:0,va:0,uu:0},kaappi:false,known:false,confirmed:false,
    autoW:-1,vastuu:false,autoOn:99,stuck:false,interim:false,vara:false,mfa:false,bak:false,lisa:false,kilpOn:99,
    foot:[],reported:0,clicked:[],scamLoss:0,pino:0,sakot:0,pinoCost:0,moneySpent:0,uuOn:0,uuTot:0,minKassa:start,hist:[]};
}
const clone=g=>JSON.parse(JSON.stringify(g));
const devLeft=(dec)=>P.dev-(dec.dev||[]).reduce((a,k)=>a+P.devCost[k],0);

// kapasiteetit annetuilla päätöksillä (ennuste ennen viikon ajamista)
function caps(g,dec){
  const w=g.w,dev=dec.dev||[],mon=dec.money||[];
  const autoNow=dev.includes('auto');
  let autoOn=g.autoOn;
  if(autoNow)autoOn=dev.includes('vastuu')?w+1:w+2;
  if(mon.includes('interim')&&g.stuck)autoOn=w;
  const minT=autoOn<=w?P.minTauto:P.minT;
  const Teff=dec.T-(autoNow?P.perehdytys:0);
  const T=Math.floor(Teff*60/minT),K=Math.floor(dec.K*60/P.minK);
  const S0=(g.lisa||mon.includes('lisa')||g.kilpOn<=w)?P.Sup:P.S;
  // viikon 3 häiriö hidastaa koneita: ne saavat työohjeet toiminnanohjausjärjestelmästä
  let m=1,lvl=0;
  if(w===2){const f=footholds(g,dec);lvl=Math.min(2,f);const h=P.hairio[lvl];
    m=h[0]+(g.vara?h[1]:0)+(g.bak?h[2]:0);m=Math.min(1,m)}
  const S=Math.floor(S0*m),cap=Math.min(T,S,K);
  const slow=cap===S&&S<S0?'S':cap===T?'T':cap===S?'S':'K';
  return {T,S,S0,K,cap,slow,mult:m,lvl,minT};
}
function footholds(g,dec){
  const mfa=g.mfa; // suojauksen pitää olla valmis ennen viikkoa 3
  return g.foot.filter(f=>!(f==='cred'&&mfa)).length;
}
function demand(g){
  const w=g.w,d={};
  for(const k of ORDER0){const c=P.cust[k];d[k]=w>=c.from?c.n:0}
  return d;
}
// toimitusten jako järjestyksen mukaan: ensin jono, sitten viikon uudet
function allocate(g,cap,order){
  const d=demand(g),out={jono:{},uusi:{}};let left=cap;
  const uuBlocked=g.w===1&&!g.confirmedNow;
  for(const k of order){const n=Math.min(left,g.jono[k]);out.jono[k]=n;left-=n}
  for(const k of order){const avail=(k==='uu'&&uuBlocked)?0:d[k];const n=Math.min(left,avail);out.uusi[k]=n;left-=n}
  return {d,out,uuBlocked};
}
function forecast(g,dec){
  const c=caps(g,dec),d=demand(g),tot=ORDER0.reduce((a,k)=>a+d[k]+g.jono[k],0);
  return {...c,demand:tot,deliver:Math.min(c.cap,tot),queue:Math.max(0,tot-c.cap)};
}
// inbox: {id:'act'|'report'|'ignore'}
function run(g0,dec){
  const g=clone(g0),w=g.w,dev=dec.dev||[],mon=dec.money||[],order=dec.order||ORDER0,ib=dec.inbox||{};
  const r={w,log:[],loss:{}};
  // viestit
  for(const m of INBOX.filter(m=>m.w===w)){const a=ib[m.id]||'ignore';
    if(m.legit){if(a==='act'){if(m.id==='huolto')g.known=true;if(m.id==='tilaus')g.confirmed=true}}
    else{if(a==='report')g.reported++;if(a==='act'){g.clicked.push(m.id);if(m.foot)g.foot.push(m.foot);if(m.scam){const v=P.scam[m.scam];g.kassa-=v;g.scamLoss+=v;r.loss.scam=(r.loss.scam||0)+v}}}}
  g.confirmedNow=g.confirmed;
  const c=caps(g,dec);
  // investoinnit
  for(const k of mon){const v=P.money[k];g.kassa-=v;g.moneySpent+=v;if(k==='lisa')g.lisa=true;if(k==='kilp')g.kilpOn=w+2;if(k==='interim'){g.interim=true;g.autoOn=w;g.stuck=false}}
  if(dev.includes('auto')){g.autoW=w;g.vastuu=dev.includes('vastuu');g.autoOn=g.vastuu?w+1:w+2}
  for(const k of ['vara','mfa','bak'])if(dev.includes(k))g[k]=true;
  // toimitukset
  const {d,out,uuBlocked}=allocate(g,c.cap,order);
  let rev=0,del=0,sak=0;const late={};
  for(const k of ORDER0){const n=out.jono[k]+out.uusi[k];rev+=n*P.cust[k].kate;del+=n;
    g.jono[k]-=out.jono[k];const miss=d[k]-out.uusi[k];late[k]=miss;g.jono[k]+=miss;
    if(miss>0&&!(k==='uu'&&uuBlocked)&&P.cust[k].sakko){sak+=P.cust[k].sakko}}
  g.uuTot+=d.uu;g.uuOn+=out.uusi.uu;
  g.kassa+=rev-P.fixed-sak;g.sakot+=sak;if(sak)r.loss.sakko=sak;
  // asiakaspalvelu
  const msgs=Math.max(0,P.hours.A-dec.A)*P.msgPerH;g.pino+=msgs;
  if(w>=2&&g.pino){const v=g.pino*P.msgCost;g.kassa-=v;g.pinoCost+=v;r.loss.pino=v;r.pinoN=g.pino;g.pino=0}
  // jumittunut käyttöönotto näkyy seuraavan viikon alussa
  g.stuck=g.autoW>=0&&!g.vastuu&&!g.interim&&g.autoOn===w+2&&g.autoW===w;
  g.minKassa=Math.min(g.minKassa,g.kassa);
  Object.assign(r,{caps:c,delivered:del,rev,sakko:sak,late,queue:ORDER0.reduce((a,k)=>a+g.jono[k],0),kassa:g.kassa,msgs,uuBlocked,
    dec:{T:dec.T,K:dec.K,A:dec.A,dev:[...dev],money:[...mon],order:[...order]}});
  g.hist.push(r);g.w++;delete g.confirmedNow;
  return {g,r};
}
function result(g){
  const onTime=g.uuTot?g.uuOn/g.uuTot:0,cashOk=g.hist.every(h=>h.kassa>=0);
  const goal=cashOk&&onTime>=P.goalOnTime;
  const del=g.hist.reduce((a,h)=>a+h.delivered,0);
  const score=Math.max(0,Math.round(del*10+Math.max(0,g.kassa)));
  return {goal,cashOk,onTime,delivered:del,score,kassa:g.kassa,queue:ORDER0.reduce((a,k)=>a+g.jono[k],0)};
}
const API={P,INBOX,ORDER0,fresh,clone,caps,forecast,run,result,demand,devLeft,footholds};
if(typeof module!=='undefined')module.exports=API;else root.RBS_DELIVER=API;
})(this);
