// ROIVO Business Survival · 05 DELIVER (pullonkaulan logiikkapeli, 4 viikkoa)
// Laskenta on tiedostossa deliver-model.js. Luvut tasapainotetaan laskurilla: node tools/deliver-laskuri.js
{
const R=window.RBS,M=window.RBS_DELIVER,{SAVE,eur,SFX,DIFF,LEVELS,$,$t,pc,num}=R,P=M.P;
const W5=()=>SAVE.w5;
// tähtirajat (laskuri: paras 9 208 pistettä)
const STAR2=7800,STAR3=9000;
// suunnitteluaika viikossa (s) ja viestien saapumishetket suunnittelun aikana
const PLAN={harj:100,it:75,legend:55},ARR=[4,14,24,34],TOAST=12;
const ROUTE=$t('Viikko 1: automaattitarkistus ja vastuuhenkilö, 8 h keräilystä tarkistukseen. Viikko 2: tunnit takaisin keräilyyn, varamenettelyn harjoittelu ja varmuuskopioiden palautustesti, lisäkapasiteetti kilpailutetaan ja uusi asiakas hoidetaan ennen vakioasiakkaita. Viikko 3: avainasiakas ja uusi asiakas ensin. Viikko 4: 2 h asiakaspalvelusta tarkistukseen, jono puretaan. Kaikki huijaukset ilmoitetaan.',
  'Week 1: automatic check and a named owner, 8 h moved from picking to checking. Week 2: hours back to picking, practise the fallback, test backup restores, put extra capacity out to tender and serve the new customer before regular customers. Week 3: key customer and new customer first. Week 4: 2 h from customer service to checking, clear the queue. Report every scam.');
const CU={av:{name:'Teräsmylly Oy',role:$t('Avainasiakas','Key customer')},va:{name:$t('Vakioasiakkaat','Regular customers'),role:$t('12 yritystä','12 companies')},uu:{name:'Laakeritalo Oy',role:$t('Uusi asiakas','New customer')}};
const ST={T:$t('Tarkistus','Checking'),S:$t('Koneet','Machines'),K:$t('Laatu ja lavaus','Quality and packing')};
const WEEKS=[
  {name:$t('Nykytila','Current state'),svc:$t('IT360-kartoitus ja IT-sopimusten hallinta','IT360 assessment and IT contract management')},
  {name:$t('Kapasiteetti','Capacity'),svc:$t('IT-kilpailutukset','IT procurement')},
  {name:$t('Häiriö','Disruption'),svc:$t('Tietoturva ja varautuminen','Security and preparedness')},
  {name:$t('Toimitus','Delivery'),svc:'IT-pulssi'}
];
const LEG=()=>SAVE.diff==='legend',HARJ=()=>SAVE.diff==='harj';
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
    tilaus:{from:$t('Laakeritalo Oy, Hanna Virtanen','Laakeritalo Ltd, Hanna Virtanen'),addr:'hanna.virtanen@laakeritalo.fi',subj:$t('Ensimmäinen tilaus: 40 laakeripesää viikossa','First order: 40 bearing housings a week'),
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
// ---------- kehitys ----------
const DEV=[
  {k:'auto',name:$t('Automaattitarkistus käyttöön','Turn on automatic checking'),desc:$t('Tarkistus 10 → 6 min/tilaus seuraavasta viikosta. Tällä viikolla tarkistaja perehtyy: tarkistuksesta lähtee 4 h.','Checking drops from 10 to 6 min per order from next week. This week the checker trains: 4 h less checking.'),svc:$t('IT-sopimusten hallinta','IT contract management')},
  {k:'vastuu',name:$t('Nimeä käyttöönotolle vastuuhenkilö','Name an owner for the rollout'),desc:$t('Vastuu jakautuu yrityksen ja toimittajan kesken. Ilman nimettyä vastuuhenkilöä käyttöönotto viivästyy viikolla.','Responsibility is split between you and the vendor. Without a named owner the rollout slips by a week.'),svc:$t('IT-johtaja palveluna','IT leadership as a service')},
  {k:'vara',name:$t('Harjoittele varamenettely','Practise a fallback procedure'),desc:$t('Paperiset työmääräimet ja sovittu tapa jatkaa, jos järjestelmä on poissa. Valmis ennen viikkoa 3.','Paper work orders and an agreed way to keep going when the system is down. Must be ready before week 3.'),svc:$t('Tietoturva ja varautuminen','Security and preparedness')},
  {k:'mfa',name:$t('Monivaiheinen tunnistautuminen','Multi-factor authentication'),desc:$t('Varastettu salasana ei yksin riitä kirjautumiseen.','A stolen password alone is not enough to sign in.'),svc:$t('Tietoturva ja varautuminen','Security and preparedness')},
  {k:'bak',name:$t('Testaa varmuuskopioiden palautus','Test restoring backups'),desc:$t('Jos järjestelmä salataan, tiedot palautetaan päivässä.','If the system is encrypted, data is restored in a day.'),svc:$t('Tietoturva ja varautuminen','Security and preparedness')}
];
const MON=[
  {k:'lisa',name:$t('Lisälisenssi toimittajalta','Extra licence from the vendor'),desc:$t('Koneiden kapasiteetti 150 → 210 tilausta heti tällä viikolla.','Machine capacity 150 → 210 orders, from this week.'),svc:$t('IT-kilpailutukset','IT procurement')},
  {k:'kilp',name:$t('Kilpailuta lisäkapasiteetti','Put extra capacity out to tender'),desc:$t('Sama 210 tilausta puoleen hintaan. Käytössä kahden viikon päästä.','The same 210 orders at half the price. Available in two weeks.'),svc:$t('IT-kilpailutukset','IT procurement')},
  {k:'interim',name:'Interim CIO',desc:$t('Ottaa käyttöönoton vastuulleen. Automaattitarkistus toimii jo tällä viikolla.','Takes ownership of the rollout. Automatic checking works this week.'),svc:$t('IT-johtaja palveluna','IT leadership as a service')}
];
let api,G=null;
// G: {g (mallin tila), dec (viikon luonnos), ui:{seen:{T,S,K},kaappi,inbox:{id:'act'|'report'}}}
function css(){if($('#d5css'))return;const s=document.createElement('style');s.id='d5css';s.textContent=`
.d5{position:absolute;inset:0;z-index:1;overflow-y:auto;padding:10px max(2vw,10px) 16px}
.d5 .wrap{max-width:1060px;margin:0 auto;display:grid;gap:10px}
.d5 .wk{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between}
.d5 .wk h3{font-size:20px;color:var(--peach)}
.d5 .alert{border:1px solid var(--terra);background:rgba(220,123,96,.14);border-radius:12px;padding:8px 12px;font-size:14px}
.chain{display:grid;gap:8px}
.nd{cursor:pointer;position:relative;border:1px solid var(--line);border-radius:14px;background:rgba(11,6,40,.82);padding:10px 12px;display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;text-align:left;color:var(--ink);width:100%}
.nd h4{margin:0;font-size:15px;color:var(--peach);font-family:Figtree,sans-serif}
.nd .cap{font-size:26px;font-weight:800;line-height:1;text-align:right}
.nd .sub{font-size:12.5px;color:var(--mute);grid-column:1/-1}
.nd.slow{border-color:var(--terra);box-shadow:0 0 0 1px var(--terra),0 0 22px rgba(220,123,96,.35)}
.nd .tag{position:absolute;top:-9px;right:10px;font-size:11px;font-weight:800;background:var(--terra);color:#1b0f22;border-radius:999px;padding:1px 8px}
.nd.unk .cap{color:var(--gold)}
.nd .stp{grid-column:1/-1;display:flex;align-items:center;gap:8px;margin-top:4px}
.stp button{min-width:40px;min-height:36px;border-radius:9px;border:1px solid var(--line);background:rgba(220,123,96,.15);color:var(--peach);font-size:18px;font-weight:800}
.stp button:disabled{opacity:.35}
.stp b{min-width:44px;text-align:center}
.nd.truck .cap{color:var(--green)}
.nd.go{animation:d5go .5s ease both}
@keyframes d5go{50%{box-shadow:0 0 0 2px var(--green),0 0 26px rgba(143,201,174,.55)}}
.arrow{display:none}
.nd .bar{grid-column:1/-1;display:block;height:7px;border-radius:5px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:5px}
.nd .bar i{display:block;height:100%;border-radius:5px;background:var(--green);transition:width .35s ease}
.nd.slow .bar i{background:var(--terra)}.nd.unk .bar i{width:0!important}
.nd[data-st="D"] .bar i{background:var(--gold)}
.lk{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:var(--mute);line-height:1}
.lk span{border:1px solid var(--line);border-radius:999px;padding:3px 10px;background:rgba(11,6,40,.9)}
.lk.cut span{color:var(--terra);border-color:var(--terra)}
.side{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.sd{border:1px solid var(--line);border-radius:14px;background:rgba(11,6,40,.82);padding:10px 12px;text-align:left;color:var(--ink);font-size:13.5px;display:flex;flex-direction:column;gap:3px;min-height:74px}
button.sd{cursor:pointer}button.sd:hover{border-color:var(--peach)}
.sd h4{margin:0;font-size:15px;color:var(--peach);font-family:Figtree,sans-serif;display:flex;justify-content:space-between;gap:6px}
.sd .badge{background:var(--terra);color:#1b0f22;border-radius:999px;font-size:12px;padding:0 8px;font-weight:800}
.sd .m{color:var(--mute)}
.sd.full{grid-column:1/-1}
.ordr{display:grid;gap:6px;margin-top:4px}
.ordr div{display:grid;grid-template-columns:22px 1fr auto auto;gap:8px;align-items:center;font-size:13.5px}
.ordr button{min-height:34px;min-width:40px;border-radius:9px;border:1px solid var(--line);background:rgba(220,123,96,.15);color:var(--peach)}
.ordr i{font-style:normal;color:var(--gold);font-weight:800}
.mail{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:rgba(11,6,40,.6);margin-top:12px}
.mail .fr{font-size:13px;color:var(--mute)}.mail .fr b{color:var(--ink)}
.mail h4{margin:4px 0;font-size:17px;color:var(--peach)}
.mail p{margin:4px 0;font-size:15px}
.mail .st{font-size:13px;color:var(--green);margin-top:6px}.mail .st.bad{color:var(--mute)}
.mail .row{margin-top:10px}.mail .btn{min-height:40px;padding:6px 14px}
.opt{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:start;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px;background:rgba(11,6,40,.6)}
.opt input{width:22px;height:22px;margin-top:2px;accent-color:#DC7B60}
.opt b{color:var(--peach)}.opt p{margin:2px 0 4px;font-size:14px;color:var(--mute)}
.opt .c{color:var(--gold);font-weight:800;white-space:nowrap}
.opt.off{opacity:.45}
.tbl{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.tbl td{padding:4px 0;border-bottom:1px solid rgba(255,201,156,.1)}.tbl td:last-child{text-align:right;white-space:nowrap}
.bars{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:end;height:110px;margin-top:10px}
.bars div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:12px;color:var(--mute)}
.bars i{display:block;width:70%;background:var(--green);border-radius:6px 6px 0 0}
.bars i.lo{background:var(--terra)}
.stars{font-size:30px;color:var(--gold);letter-spacing:4px}
.d5 .ghost{font-size:12px;color:var(--gold)}
#w-deliver .ctrl #run{background:linear-gradient(180deg,#e88d72,#c9654b);color:#1b0f22;font-weight:800;border-color:var(--peach);padding:0 22px}#w-deliver .ctrl #run:disabled{opacity:.5}
#w-deliver .toast5{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:12;width:min(520px,calc(100% - 20px));background:linear-gradient(180deg,#22164f,#130b38);border:1px solid var(--gold);border-radius:14px;padding:12px 14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.6);animation:t5in .25s ease-out;overflow:hidden}
@keyframes t5in{from{transform:translate(-50%,30px);opacity:0}}
.toast5 .fr{font-size:13px;color:var(--mute)}.toast5 .fr b{color:var(--ink)}
.toast5 h4{margin:2px 0;font-size:17px;color:var(--peach)}.toast5 p{margin:2px 0;font-size:14.5px}
.toast5 .tb{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.toast5 .btn{min-height:40px;padding:6px 12px;font-size:14px}
.toast5 .bar{position:absolute;left:0;bottom:0;height:4px;width:100%;background:var(--gold);transform-origin:left;animation-name:t5bar;animation-timing-function:linear;animation-fill-mode:forwards}
@keyframes t5bar{to{transform:scaleX(0)}}
.d5 .wrap{position:relative}
.flow5{position:absolute;inset:0;pointer-events:none;z-index:4}
.flow5 .bx{position:absolute;left:0;top:0;width:14px;height:14px;border-radius:3px;background:#E5B65D;box-shadow:0 0 8px rgba(229,182,93,.75);border:1px solid #7a5a22}
.flow5 .bx.stuck{background:#DC7B60;box-shadow:0 0 8px rgba(220,123,96,.7)}
.flow5 .fl5{position:absolute;transform:translateX(-50%);font-size:22px;font-weight:800;white-space:nowrap;text-shadow:0 0 6px #07031c,0 0 2px #07031c;animation:fl5 1.4s ease-out forwards}
@keyframes fl5{from{opacity:0;margin-top:10px}20%{opacity:1;margin-top:0}to{opacity:1;margin-top:-18px}}
.pulse{animation:p5 1.1s ease-in-out infinite}
@keyframes p5{50%{box-shadow:0 0 0 3px var(--gold),0 0 22px rgba(229,182,93,.6)}}
.d5 .guide{border:1px solid var(--gold);background:rgba(229,182,93,.12);border-radius:12px;padding:8px 12px;font-size:15px;color:var(--ink)}
@media(min-width:780px){.chain{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:8px}.lk{flex-direction:column}.lk span{padding:3px 6px;white-space:nowrap}.nd{grid-template-columns:1fr;align-content:start;min-height:150px}.nd .cap{text-align:left;font-size:30px}
 .lk span::after{content:" →"}
 .side{grid-template-columns:repeat(4,minmax(0,1fr))}.sd.full{grid-column:1/-1}}
@media(max-width:779px){.nd{grid-template-columns:minmax(0,1fr) auto auto;grid-template-areas:"h p c" "s p c";padding:7px 10px;gap:0 8px;row-gap:1px}
 .nd{grid-template-areas:"h p c" "s p c" "b b b"}.nd .bar{grid-area:b;grid-column:auto}.nd h4{grid-area:h}.nd .cap{grid-area:c;font-size:24px;min-width:42px}.nd .sub{grid-area:s;grid-column:auto;font-size:12px;line-height:1.3}.nd .stp{grid-area:p;grid-column:auto;margin:0;gap:4px}
 .stp button{min-width:36px;min-height:36px}.stp b{min-width:34px;font-size:14px}.chain{gap:6px}.sd{min-height:0;padding:8px 10px}
 #w-deliver .toast5{bottom:calc(70px + env(safe-area-inset-bottom))}}
@media(max-width:779px){.lk span::before{content:"↓ "}.lk{margin:-2px 0}}
@media (prefers-reduced-motion:reduce){.nd.go{animation:none}}
`;document.head.appendChild(s)}

function start(){
  css();api=R.mkScreen('w-deliver','DELIVER','deliver-bg');
  api.stats([{k:'cash',label:$t('Kassa','Cash')},{k:'fc',label:$t('Ennuste','Forecast')},{k:'q',label:$t('Jono','Queue')},{k:'dev',label:$t('Kehitystunnit','Dev hours')},{k:'time',label:$t('Aika','Time')}]);
  api.cv.style.display='none';
  if(!api.el.querySelector('.d5')){const d=document.createElement('div');d.className='d5';api.stage.appendChild(d)}
  api.el.querySelector('.pz').onclick=pause;
  R.show('w-deliver');
  R.rulesFirst('w5',()=>W5().round>0&&W5().snap?resume():intro());
}
function stop(){if(typeof stopClock==='function')stopClock();closeToast()}
function intro(){
  R.showPanel(`<div class="kick">DELIVER · ${$t('4 viikkoa','4 weeks')}</div><h2>${$t('Pidä tilaukset liikkeessä','Keep orders moving')}</h2>
  <p>${$t('Johdat konepajaa neljä viikkoa. Tavoite on kasvu: uusi asiakas aloittaa viikolla 2, ja sen tilausten pitää lähteä ajallaan.','You run a machine shop for four weeks. The goal is growth: a new customer starts in week 2 and its orders must ship on time.')}</p>
  <ul>${$t(['Tilauksia valmistuu vain sen verran kuin hitain vaihe sallii.','Napauta asemia ja etsi hitain vaihe. Siirrä työtunteja, käytä kehitystunnit ja päätä investoinneista.','Lue Saapuneet. Osa viesteistä on aitoja ja tarpeellisia, osa ei.','Kun päätökset ovat valmiit, aja viikko.'],
    ['Orders only get done as fast as the slowest step allows.','Tap the stations to find the slowest step. Move work hours, spend development hours and decide on investments.','Read your inbox. Some messages are real and needed, some are not.','When your decisions are ready, run the week.']).map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="tip"><b>${$t('Tavoite','Goal')}</b>${$t(`Kassa pysyy plussalla joka viikon lopussa ja vähintään ${pc(P.goalOnTime*100)} Laakeritalon tilauksista lähtee ajallaan.`,`Cash stays positive at the end of every week and at least ${pc(P.goalOnTime*100)} of Laakeritalo’s orders ship on time.`)}</div>
  ${R.note('w5')}
  <div class="row"><button class="btn" id="go">${$t('Aloita viikko 1','Start week 1')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="toHub">${$t('Päävalikkoon','Main menu')}</button></div>`);
  $('#rl').onclick=()=>R.rules('w5',intro);$('#toHub').onclick=R.toHub;
  $('#go').onclick=()=>{R.hidePanel();newGame()};
}
function newGame(){
  const w=W5();w.prev=w.cur&&w.cur.length?w.cur:(w.prev||null);w.cur=[];
  const start=Math.round(P.start*DIFF[SAVE.diff].cash);
  G={g:M.fresh(start),ui:{seen:HARJ()?{T:1,S:1,K:1,A:1}:{},inbox:{},kaappi:false},hours:{...P.hours},order:[...M.ORDER0]};
  api.clearLog();weekStart();
}
function resume(){G=JSON.parse(JSON.stringify(W5().snap));api.clearLog();weekStart(true)}
function snapshot(){const w=W5();w.snap={g:G.g,ui:G.ui,hours:G.hours,order:G.order};w.round=G.g.w;R.persist()}
function newDec(){G.dec={...G.hours,dev:[],money:[],order:[...G.order],inbox:{}};G.ui.inbox={};G.ui.arrived=[];G.ui.elapsed=0;G.clock={left:PLAN[SAVE.diff]};G.paused=false;G.toastQ=[];closeToast()}
let tick=null,toastT=null;
function startClock(){stopClock();G.paused=false;tick=setInterval(onTick,250);onTick(true)}
function stopClock(){if(tick){clearInterval(tick);tick=null}}
function onTick(first){
  if(!G||!api.el.classList.contains('on'))return stopClock();
  if(!first&&!G.paused){G.clock.left=Math.max(0,G.clock.left-.25);G.ui.elapsed+=.25}
  const l=Math.ceil(G.clock.left);api.set('time',l+' s');
  const tb=api.el.querySelector('[data-k="time"]');if(tb)tb.style.color=l<=10?'var(--terra)':'';
  if(!first&&!G.paused&&l<=5&&l!==G.lastBeep&&G.clock.left>0){G.lastBeep=l;SFX.warn()}
  arrivals();
  const rb=$('#run');if(rb&&!rb.disabled&&!free())rb.textContent=$t(`Aja viikko · ${l} s`,`Run the week · ${l} s`);
  if(G.clock.left<=0&&!G.paused)timeUp();
}
function timeUp(){
  stopClock();R.hidePanel();closeToast();const d=G.dec;
  while(free()>=2){if(d.A<P.hours.A)d.A+=2;else d.T+=2}
  G.hours={T:d.T,K:d.K,A:d.A};
  api.log('warn',$t('Aika loppui. Viikko ajetaan nykyisillä päätöksillä.','Time is up. The week runs with your current decisions.'));render();runWeek(true);
}
function arrivals(){
  const list=M.INBOX.filter(m=>m.w===G.g.w);let ch=false;
  list.forEach((m,i)=>{if(G.ui.elapsed>=ARR[i]&&!G.ui.arrived.includes(m.id)){G.ui.arrived.push(m.id);G.toastQ.push(m.id);ch=true}});
  if(ch){SFX.coin();if(!$('#ov').classList.contains('on'))render();else{const b=api.el.querySelector('#inbox .badge');updBadge()}showToast()}
}
function updBadge(){const ib=api.el.querySelector('#inbox h4');if(ib){const n=unread();ib.innerHTML=`${$t('Saapuneet','Inbox')}${n?`<span class="badge">${n}</span>`:''}`}}
function showToast(){
  if(api.el.querySelector('.toast5')||!G.toastQ.length)return;
  const id=G.toastQ.shift();if(G.ui.inbox[id])return showToast();
  const t=msg(id),el=document.createElement('div');el.className='toast5';el.setAttribute('role','alert');
  el.innerHTML=`<div class="fr"><b>${t.from}</b> &lt;${t.addr}&gt;</div><h4>${t.subj}</h4><p>${t.body}</p>${t.hint?`<p class="small">${t.hint}</p>`:''}<div class="tb"><button class="btn" data-a="act">${t.act}</button><button class="btn ghost" data-a="report">${$t('Ilmoita','Report')}</button><button class="btn ghost" data-a="later">${$t('Myöhemmin','Later')}</button></div><i class="bar" style="animation-duration:${TOAST}s"></i>`;
  api.el.appendChild(el);
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a!=='later')handle(id,a);closeToast();showToast()});
  toastT=setTimeout(()=>{closeToast();showToast()},TOAST*1000);
}
function closeToast(){clearTimeout(toastT);const e=api&&api.el.querySelector('.toast5');if(e)e.remove()}
function handle(id,a){
  G.ui.inbox[id]=a;G.dec.inbox[id]=a;const m=M.INBOX.find(x=>x.id===id);R.track('w5_inbox',{id,a,legit:m.legit});
  if(m.legit&&a==='act'){if(id==='huolto'){G.g.known=true;api.log('info',$t('Huoltokatko merkitty kalenteriin: viikko 3.','Maintenance break in the calendar: week 3.'))}
    if(id==='tilaus')api.log('ok',$t('Laakeritalon tilaus vahvistettu.','Laakeritalo order confirmed.'));
    if(id==='palautus')api.log('info',$t('Toimittaja suosittelee palautustestiä ennen päivitystä.','The vendor recommends a restore test before the update.'))}
  else if(!m.legit&&a==='report'){SFX.buy();api.log('ok',$t('Huijausviesti ilmoitettu. IT esti lähettäjän.','Scam reported. IT blocked the sender.'))}
  else if(m.legit&&a==='report')api.log('info',$t('IT tarkisti viestin. Se oli aito.','IT checked the message. It was genuine.'));
  if(!$('#ov').classList.contains('on'))render();else updBadge();
}

function weekStart(resumed){
  newDec();const g=G.g,w=g.w;
  api.round(`${$t('Viikko','Week')} ${w+1}/4 · ${WEEKS[w].name}`);
  if(g.stuck)api.log('warn',$t('Automaattitarkistus jumissa: toimittaja odottaa yrityksen päätöstä.','Automatic checking is stuck: the vendor is waiting for a decision.'));
  if(w===1&&g.foot.includes('malware'))api.log('info',$t('Työnjohtajan kone: uusi kirjautuminen klo 03.40.','Supervisor’s PC: new sign-in at 03:40.'));
  render();
  const intros=[
    $t(['Teräsmylly ja vakioasiakkaat tilaavat 120 laakeripesää viikossa. Kaikki eivät ehdi lähteä.','Napauta asemia: IT360-kartoitus näyttää, mihin työaika kuluu ja missä työ pysähtyy.','Avaa sopimuskaappi. Mitä nykyinen lisenssi jo sisältää?','Viestejä tulee suunnittelun aikana. Kun aika loppuu, viikko ajetaan nykyisillä päätöksillä.'],
      ['Teräsmylly and the regular customers order 120 bearing housings a week. Not all of them make it out.','Tap the stations: the IT360 assessment shows where work time goes and where work stops.','Open the contract cabinet. What does your current licence already include?','Messages arrive while you plan. When time runs out, the week runs with your current decisions.']),
    $t(['Laakeritalo aloittaa: 40 tilausta lisää viikossa. Myöhästynyt viikkotoimitus maksaa 1 200 € sakkoa.','Koneiden lisenssi riittää 150 tilaukseen viikossa. Lisäkapasiteetin voi ostaa heti tai kilpailuttaa.','Toimitusjärjestys ratkaisee, kenen tilaukset jäävät jonoon.','Viestejä tulee kolme. Lue tarkkaan.'],
      ['Laakeritalo starts: 40 more orders a week. A late weekly delivery costs €1,200.','The machine licence covers 150 orders a week. Extra capacity can be bought now or put out to tender.','The delivery order decides whose orders wait in the queue.','Three messages are on their way. Read carefully.']),
    null,
    $t(['Viimeinen viikko. Hoida uudet ja jonoon jääneet tilaukset.','Pullonkaula on voinut siirtyä. Tarkista asemat uudelleen.'],
      ['Final week. Deliver new orders and the queue.','The bottleneck may have moved. Check the stations again.'])
  ];
  const head=`<div class="kick">${$t('Viikko','Week')} ${w+1}/4 · ${WEEKS[w].svc}</div><h2>${WEEKS[w].name}</h2>`;
  const back=()=>{R.hidePanel();snapshot();startClock()};
  if(w===2)return hairioPanel(head,back);
  R.showPanel(`${head}<ul>${intros[w].map(x=>`<li>${x}</li>`).join('')}</ul>${g.stuck?`<div class="tip"><b>${$t('Käyttöönotto jumissa','Rollout stuck')}</b>${$t('Automaattitarkistusta ei saatu käyttöön, koska kukaan ei vastannut siitä. Ilman toimenpiteitä se toimii vasta ensi viikolla. Interim CIO on tarjolla kehityksessä.','Automatic checking did not go live because nobody owned it. Without action it starts next week. Interim CIO is available under Development.')}</div>`:''}
    <p class="small">${$t(`Suunnitteluaikaa ${PLAN[SAVE.diff]} s. Jäljelle jäänyt aika tuo lisäpisteitä.`,`${PLAN[SAVE.diff]} s to plan. Time left over earns bonus points.`)}</p>${w===0?'':R.note('w5')}<div class="row"><button class="btn" id="go">${$t('Aloita viikko','Start the week')}</button></div>`);
  $('#go').onclick=back;
}
function hairioPanel(head,back){
  const g=G.g,f=M.footholds(g,{}),lvl=Math.min(2,f),h=P.hairio[lvl],mult=Math.min(1,h[0]+(g.vara?h[1]:0)+(g.bak?h[2]:0));
  const L=[];
  L.push($t('Toiminnanohjausjärjestelmän päivitys epäonnistui. Järjestelmä palautetaan varmuuskopiosta. Koneet saavat työohjeensa järjestelmästä, joten ne hidastuvat.','The ERP update failed. The system is being restored from backup. The machines get their work instructions from the system, so they slow down.'));
  const cl=g.clicked;
  if(cl.includes('uutinen'))L.push($t('Työnjohtajan koneella on haittaohjelma. Se tuli viikolla 1 avatusta uutislinkistä ja odotti hiljaa 12 päivää.','The supervisor’s PC has malware. It came from the news link opened in week 1 and waited quietly for 12 days.'));
  if(cl.includes('salasana'))L.push(g.mfa?$t('Hyökkääjä yritti kirjautua viikolla 2 kalastelluilla tunnuksilla. Monivaiheinen tunnistautuminen esti sen.','An attacker tried to sign in with the credentials phished in week 2. Multi-factor authentication stopped it.'):$t('Hyökkääjä kirjautui viikolla 2 kalastelluilla tunnuksilla.','An attacker signed in with the credentials phished in week 2.'));
  if(lvl===2)L.push($t('Kiristyshaittaohjelma salasi toiminnanohjausjärjestelmän.','Ransomware encrypted the ERP system.'));
  if(!cl.includes('uutinen')&&!cl.includes('salasana'))L.push($t('Hyökkääjillä ei ollut jalansijaa yrityksessä.','Attackers had no foothold in the company.'));
  const rows=[[$t(['Epäonnistunut päivitys','Päivitys ja haittaohjelma','Kiristyshaittaohjelma'][lvl],['Failed update','Update and malware','Ransomware'][lvl]),pc(h[0]*100)]];
  rows.push([$t('Harjoiteltu varamenettely','Practised fallback'),g.vara?'+'+pc(h[1]*100):$t('ei','no')]);
  rows.push([$t('Testattu varmuuskopio','Tested backup'),g.bak?'+'+pc(h[2]*100):$t('ei','no')]);
  R.showPanel(`${head}<div class="alert">${L.join(' ')}</div>
   <table class="tbl">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}<tr><td><b>${$t('Koneiden teho tällä viikolla','Machine capacity this week')}</b></td><td><b>${pc(mult*100)}</b></td></tr></table>
   <p>${$t('Kenen tilaukset hoidetaan ensin? Myöhästyminen maksaa Teräsmyllylle 500 € ja Laakeritalolle 1 200 €. Vakioasiakkailla ei ole sakkoa.','Whose orders go first? Being late costs €500 for Teräsmylly and €1,200 for Laakeritalo. Regular customers have no penalty.')}</p>
   ${R.note('w5')}<div class="row"><button class="btn" id="go">${$t('Aloita viikko','Start the week')}</button></div>`);
  api.log('warn',lvl?$t('Häiriö: järjestelmä ei vastaa. Tulostin toimii yhä.','Incident: the system is not responding. The printer still works.'):$t('Huoltokatko alkoi.','Maintenance break started.'));
  $('#go').onclick=back;
}
// ---------- näkymä ----------
function render(){
  const g=G.g,d=G.dec,w=g.w,f=M.forecast(g,d),seen=G.ui.seen,all=seen.T&&seen.S&&seen.K;
  const dem=M.demand(g),jq=M.ORDER0.reduce((a,k)=>a+g.jono[k],0);
  const uuWait=w===1&&!(G.ui.inbox.tilaus==='act');
  const cap=(k,v)=>seen[k]?num(v):'?';
  const prev=W5().prev&&W5().prev[w]!=null?`<span class="ghost">${$t('Edellinen kierros','Last run')}: ${num(W5().prev[w])}</span>`:'';
  const slow=all&&f.queue>0?f.slow:null;
  const demTot=M.ORDER0.reduce((a,k)=>a+dem[k]+g.jono[k],0)||1;
  const barW=v=>v==null?0:Math.max(3,Math.min(100,Math.round(v/demTot*100)));
  const nd=(k,title,capTxt,sub,stp,bv)=>`<div role="button" tabindex="0" class="nd${slow===k?' slow':''}${k!=='D'&&k!=='R'&&!seen[k]?' unk':''}${k==='R'?' truck':''}" data-st="${k}">${slow===k?`<span class="tag">${$t('Hitain vaihe','Slowest step')}</span>`:''}<h4>${title}</h4><span class="cap">${capTxt}</span><span class="sub">${sub}</span>${stp||''}<span class="bar" aria-hidden="true"><i style="width:${barW(bv)}%"></i></span></div>`;
  // läpimeno: montako tilausta pääsee seuraavalle asemalle
  const pT=Math.min(demTot,f.T),pS=Math.min(pT,f.S),pK=Math.min(pS,f.K);
  const lk=(v,known,cut)=>`<div class="lk${cut?' cut':''}" aria-hidden="true"><span>${known?num(v):'?'} ${$t('tilausta','orders')}</span></div>`;
  const fr=free(),stp=(k)=>`<span class="stp" data-h="${k}"><button data-d="-2" aria-label="−2 h" ${d[k]-2<P.minH?'disabled':''}>−</button><b>${d[k]} h</b><button data-d="2" aria-label="+2 h" ${fr<2||(k==='A'&&d.A>=P.hours.A)?'disabled':''}>+</button></span>`;
  const autoOn=g.autoOn<=w||(d.money.includes('interim')&&g.stuck);
  const tSub=seen.T?`${d.T} h · ${f.minT} min/${$t('tilaus','order')}${d.dev.includes('auto')?` · ${$t('perehdytys','training')} −${P.perehdytys} h`:''}`+(autoOn?` · ${$t('automaatti','automatic')}`:''):$t('Napauta: kartoita','Tap to assess');
  const sSub=seen.S?(w===2&&f.mult<1?$t(`Häiriö: ${pc(f.mult*100)} tehosta (${num(f.S0)} → ${num(f.S)})`,`Incident: ${pc(f.mult*100)} capacity (${num(f.S0)} → ${num(f.S)})`):f.S0>P.S?$t(`Lisäkapasiteetti: ${num(f.S0)} tilausta/vk`,`Extra capacity: ${num(f.S0)} orders/wk`):$t(`Lisenssi: ${P.S} tilausta/vk`,`Licence: ${P.S} orders/wk`)):$t('Napauta: kartoita','Tap to assess');
  const kSub=seen.K?`${d.K} h · ${P.minK} min/${$t('tilaus','order')}`:$t('Napauta: kartoita','Tap to assess');
  const ordTot=dem.av+dem.va+dem.uu;
  const html=`<div class="wrap">
  <div class="wk"><h3>${$t('Viikko','Week')} ${w+1} · ${WEEKS[w].name}</h3><span class="svc">Roivo: ${WEEKS[w].svc}</span></div>
  ${g.known&&w<2?`<div class="alert">${$t('Huoltokatko viikolla 3: järjestelmä poissa kaksi päivää.','Maintenance break in week 3: system down for two days.')}${g.vara?' '+$t('Varamenettely harjoiteltu.','Fallback practised.'):''}</div>`:''}
  ${fr?`<div class="alert">${$t(`Vapaita työtunteja ${fr} h. Lisää ne jollekin asemalle painikkeella +.`,`${fr} h of free work hours. Add them to a station with +.`)}</div>`:''}
  <div class="chain">
   ${nd('D',$t('Tilaukset','Orders'),num(ordTot+jq),`${$t('Uudet','New')} ${ordTot}${jq?` + ${$t('jono','queue')} ${jq}`:''}${uuWait&&dem.uu?` · ${$t('Laakeritalo odottaa vahvistusta','Laakeritalo awaits confirmation')}`:''}`,'',demTot)}
   ${lk(demTot,true,false)}
   ${nd('T',ST.T,cap('T',f.T),tSub,seen.T?stp('T'):'',seen.T?f.T:null)}
   ${lk(pT,seen.T,seen.T&&pT<demTot)}
   ${nd('S',ST.S,cap('S',f.S),sSub,'',seen.S?f.S:null)}
   ${lk(pS,seen.T&&seen.S,seen.T&&seen.S&&pS<pT)}
   ${nd('K',ST.K,cap('K',f.K),kSub,seen.K?stp('K'):'',seen.K?f.K:null)}
   ${lk(pK,all,all&&pK<pS)}
   ${nd('R',$t('Rekka','Truck'),all?num(f.deliver):'?',all?(f.queue?`${num(f.queue)} ${$t('jää jonoon','left in queue')}`:$t('Kaikki lähtevät','Everything ships'))+' '+prev:$t('Kartoita asemat, niin näet ennusteen.','Assess the stations to see the forecast.'),'',all?f.deliver:null)}
  </div>
  <div class="side">
   <div class="sd"><h4>${$t('Asiakaspalvelu','Customer service')}</h4><span class="m">${d.A<P.hours.A?$t(`${(P.hours.A-d.A)*P.msgPerH} viestiä jää odottamaan`,`${(P.hours.A-d.A)*P.msgPerH} messages left waiting`):$t('Viestit hoituvat','Messages handled')}${g.pino?` · ${$t('pino','backlog')} ${g.pino}`:''}</span>${stp('A')}</div>
   <button class="sd" id="kaappi"><h4>${$t('Sopimuskaappi','Contract cabinet')}${G.ui.kaappi||g.kaappi?'':`<span class="badge">?</span>`}</h4><span class="m">${$t('Lisenssit, toimittajat, asiakassopimukset','Licences, vendors, customer contracts')}</span></button>
   <button class="sd" id="inbox"><h4>${$t('Saapuneet','Inbox')}${unread()?`<span class="badge">${unread()}</span>`:''}</h4><span class="m">${G.ui.arrived.length} / ${M.INBOX.filter(m=>m.w===w).length} ${$t('viestiä saapunut','messages arrived')}</span></button>
   <button class="sd" id="devb"><h4>${$t('Kehitys','Development')}<span>${M.devLeft(d)} h</span></h4><span class="m">${[...d.dev.map(k=>DEV.find(x=>x.k===k).name),...d.money.map(k=>MON.find(x=>x.k===k).name)].join(', ')||$t('Ei valintoja','Nothing chosen')}</span></button>
   ${w>=1?`<div class="sd full"><h4>${$t('Toimitusjärjestys','Delivery order')}</h4><span class="m">${$t('Jono hoidetaan ensin. Jos kapasiteetti ei riitä, viimeisen asiakkaan tilaukset jäävät jonoon.','The queue goes first. If capacity runs short, the last customer’s orders wait.')}</span><div class="ordr">${d.order.map((k,i)=>`<div><i>${i+1}</i><span><b>${CU[k].name}</b> · ${CU[k].role} · ${dem[k]} ${$t('kpl','pcs')}${P.cust[k].sakko?` · ${$t('sakko','penalty')} ${eur(P.cust[k].sakko)}`:''}</span><button data-up="${i}" ${i?'':'disabled'} aria-label="${$t('Ylös','Up')}">▲</button><button data-dn="${i}" ${i<2?'':'disabled'} aria-label="${$t('Alas','Down')}">▼</button></div>`).join('')}</div></div>`:''}
  </div></div>`;
  const box=api.el.querySelector('.d5');const st=box.scrollTop;box.innerHTML=html;box.scrollTop=st;
  hud(f,all);
  api.ctrl(`<button class="btn" id="run" ${fr?'disabled':''}>${fr?$t(`Sijoita ${fr} h ensin`,`Place ${fr} h first`):$t('Aja viikko','Run the week')}</button><button class="btn ghost" id="rl5">${$t('Säännöt','Rules')}</button>`);
  $('#run').onclick=()=>runWeek();$('#rl5').onclick=()=>{G.paused=true;R.rules('w5',()=>{G.paused=false})};
  box.querySelectorAll('[data-st]').forEach(b=>{b.onclick=e=>{if(e.target.closest('.stp'))return;inspect(b.dataset.st)};b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===b){e.preventDefault();inspect(b.dataset.st)}}});
  box.querySelectorAll('.stp').forEach(s=>s.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();moveH(s.dataset.h,+b.dataset.d)}));
  box.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const i=+b.dataset.up,o=d.order;[o[i-1],o[i]]=[o[i],o[i-1]];G.order=[...o];render()});
  box.querySelectorAll('[data-dn]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dn,o=d.order;[o[i+1],o[i]]=[o[i],o[i+1]];G.order=[...o];render()});
  $('#kaappi').onclick=cabinet;$('#inbox').onclick=inbox;$('#devb').onclick=devPanel;
  guide(box,all);
}
function guide(box,all){
  if(W5().tut||G.g.w>0)return;const seen=G.ui.seen;let sel,txt;
  const nx=['T','S','K'].find(k=>!seen[k]);
  if(nx){sel=`.nd[data-st="${nx}"]`;txt=$t(`Napauta asemaa ${ST[nx]}: IT360-kartoitus näyttää sen kapasiteetin.`,`Tap the ${ST[nx]} station: the IT360 assessment shows its capacity.`)}
  else if(!G.g.kaappi){sel='#kaappi';txt=$t('Avaa sopimuskaappi. Mitä lisenssi jo sisältää?','Open the contract cabinet. What does the licence already include?')}
  else if(unread()){sel='#inbox';txt=$t('Uusi viesti. Lue se ja päätä, onko se aito.','A new message. Read it and decide whether it is genuine.')}
  else if(!G.dec.dev.length){sel='#devb';txt=$t('Käytä kehitystunnit. Ne vaikuttavat usein vasta ensi viikolla.','Spend your development hours. They often pay off next week.')}
  else if(free()===0&&M.forecast(G.g,G.dec).queue>0){sel='.nd.slow';txt=$t('Hitain vaihe on merkitty. Mistä löytyy vapaita tunteja?','The slowest step is marked. Where can you find spare hours?')}
  else{sel='#run';txt=$t('Valmista. Aja viikko ennen kuin aika loppuu.','Ready. Run the week before time runs out.')}
  const el=sel==='#run'?$('#run'):box.querySelector(sel);if(el)el.classList.add('pulse');
  const g=document.createElement('div');g.className='guide';g.textContent=txt;const w=box.querySelector('.wrap');w.insertBefore(g,w.children[1]);
}
function hud(f,all){const g=G.g;
  const spend=G.dec.money.reduce((a,k)=>a+P.money[k],0);
  api.set('cash',eur(g.kassa-spend));api.set('fc',all?`${num(f.deliver)}/${num(f.demand)}`:'?');api.set('q',num(M.ORDER0.reduce((a,k)=>a+g.jono[k],0)));api.set('dev',`${M.devLeft(G.dec)} h`)}
const unread=()=>M.INBOX.filter(m=>m.w===G.g.w&&G.ui.arrived.includes(m.id)&&!G.ui.inbox[m.id]).length;
function inspect(k){
  const seen=G.ui.seen;if(!['T','S','K'].includes(k)||seen[k])return;
  seen[k]=1;R.track('w5_inspect',{st:k});
  const f=M.forecast(G.g,G.dec);
  const txt={T:$t(`IT360: tarkistukseen kuluu ${f.minT} min tilausta kohden. ${G.dec.T} h riittää ${f.T} tilaukseen.`,`IT360: checking takes ${f.minT} min per order. ${G.dec.T} h covers ${f.T} orders.`),
    S:$t(`IT360: koneiden lisenssi riittää ${P.S} tilaukseen viikossa.`,`IT360: the machine licence covers ${P.S} orders a week.`),
    K:$t(`IT360: lavauksessa ${G.dec.K} h ja ${P.minK} min tilausta kohden. Työntekijä odottaa töitä.`,`IT360: packing has ${G.dec.K} h at ${P.minK} min per order. A worker is waiting for work.`)}[k];
  api.log('ok',txt);SFX.coin();render()}
const free=()=>P.total-G.dec.T-G.dec.K-G.dec.A;
function moveH(k,dl){const d=G.dec,nv=d[k]+dl;
  if(nv<P.minH||(k==='A'&&nv>P.hours.A)||(dl>0&&free()<dl))return;
  d[k]=nv;G.hours={T:d.T,K:d.K,A:d.A};render()}
// ---------- paneelit ----------
function cabinet(){
  G.ui.kaappi=true;if(!G.g.kaappi){G.g.kaappi=true;R.track('w5_cabinet');api.log('ok',$t('Sopimuskaappi: lisenssi sisältää automaattitarkistuksen, joka ei ole käytössä.','Contract cabinet: the licence includes automatic checking that is not in use.'))}
  const w=G.g.w;
  R.showPanel(`<div class="kick">${$t('SOPIMUSKAAPPI','CONTRACT CABINET')}</div><h2>${$t('Sopimukset ja vastuut','Contracts and ownership')}</h2>
  <div class="real">
   <div><b>Rautalanka Oy · ${$t('toiminnanohjaus','ERP')}.</b> ${$t('Lisenssi 150 tilausta viikossa. Sisältää automaattitarkistuksen, jota ei ole otettu käyttöön. Lisälisenssi 1 200 €, voimaan heti. Yhteystiedot tuki@rautalanka.fi ja laskutus@rautalanka.fi. Tili FI21 1234 5600 0007 85.','Licence for 150 orders a week. Includes automatic checking, not yet in use. Extra licence €1,200, effective immediately. Contacts tuki@rautalanka.fi and laskutus@rautalanka.fi. Account FI21 1234 5600 0007 85.')}</div>
   <div><b>${$t('Käyttöönoton vastuut','Rollout ownership')}.</b> ${$t('Sopimuksen mukaan asiakas nimeää vastuuhenkilön. Toimittaja ei aloita ilman sitä.','Under the contract the customer names an owner. The vendor does not start without one.')}</div>
   <div><b>Teräsmylly Oy.</b> ${$t('70 tilausta viikossa. Myöhästynyt viikkotoimitus 500 €.','70 orders a week. Late weekly delivery €500.')}</div>
   <div><b>${$t('Vakioasiakkaat','Regular customers')}.</b> ${$t('50 tilausta viikossa. Ei sopimussakkoa.','50 orders a week. No contract penalty.')}</div>
   <div><b>Laakeritalo Oy.</b> ${$t('Aloittaa viikolla 2, 40 tilausta viikossa. Myöhästynyt viikkotoimitus 1 200 €. Yhteyshenkilö Hanna Virtanen, hanna.virtanen@laakeritalo.fi.','Starts in week 2, 40 orders a week. Late weekly delivery €1,200. Contact Hanna Virtanen, hanna.virtanen@laakeritalo.fi.')}</div>
   ${w>=1?`<div><b>${$t('Kilpailutus','Tender')}.</b> ${$t('Kahdelta muulta toimittajalta saatiin tarjous samasta lisäkapasiteetista: 600 €, toimitus kahdessa viikossa.','Two other vendors offered the same extra capacity: €600, delivered in two weeks.')}</div>`:''}
  </div>${R.svcLine('w5','kaappi')}
  <div class="row"><button class="btn" id="ok">${$t('Sulje','Close')}</button></div>`,true);
  $('#ok').onclick=()=>{R.hidePanel();render()};
}
function inbox(){
  const w=G.g.w;
  const draw=()=>{const list=M.INBOX.filter(m=>m.w===w&&G.ui.arrived.includes(m.id));
    R.showPanel(`<div class="kick">${$t('SAAPUNEET','INBOX')} · ${$t('viikko','week')} ${w+1}</div><h2>${$t('Saapuneet','Inbox')}</h2>
    <p class="small">${$t('Toimi viestin mukaan tai ilmoita se epäilyttäväksi. Päätöstä ei voi perua. Aika kulkee.','Act on a message or report it as suspicious. You cannot undo a decision. The clock is running.')}</p>
    ${list.length?'':`<p>${$t('Ei viestejä vielä.','No messages yet.')}</p>`}
    ${list.map(m=>{const t=msg(m.id),a=G.ui.inbox[m.id];
      return `<div class="mail"><div class="fr"><b>${t.from}</b> &lt;${t.addr}&gt;</div><h4>${t.subj}</h4><p>${t.body}</p>${t.hint&&!a?`<p class="small">${t.hint}</p>`:''}
      ${a==='act'?`<div class="st${m.legit?'':' bad'}">${t.done}</div>`:a==='report'?`<div class="st">${m.legit?$t('Ilmoitit viestin. IT tarkisti sen: viesti oli aito.','You reported it. IT checked it: the message was genuine.'):$t('Ilmoitettu. IT esti lähettäjän.','Reported. IT blocked the sender.')}</div>`
      :`<div class="row"><button class="btn" data-a="act" data-m="${m.id}">${t.act}</button><button class="btn ghost" data-a="report" data-m="${m.id}">${$t('Ilmoita epäilyttäväksi','Report as suspicious')}</button></div>`}</div>`}).join('')}
    <div class="row"><button class="btn ghost" id="ok">${$t('Sulje','Close')}</button></div>`,true);
    $('#panel').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{handle(b.dataset.m,b.dataset.a);draw()});
    $('#ok').onclick=()=>{R.hidePanel();render()};
  };G.inboxDraw=draw;draw();
}
function devPanel(){
  const g=G.g,w=g.w,d=G.dec;
  const avail=k=>{
    if(k==='auto')return g.autoW<0&&w<=2?(g.kaappi?'':$t('Avaa ensin sopimuskaappi.','Open the contract cabinet first.')):(g.autoW>=0?$t('Otettu käyttöön.','Already rolled out.'):$t('Liian myöhään tässä kuussa.','Too late this month.'));
    if(k==='vastuu')return g.autoW>=0?$t('Käyttöönotto on jo aloitettu.','The rollout has already started.'):(d.dev.includes('auto')?'':$t('Valitaan automaattitarkistuksen kanssa.','Chosen together with automatic checking.'));
    if(['vara','mfa','bak'].includes(k))return g[k]?$t('Tehty.','Done.'):(w>=2?$t('Liian myöhään: häiriö on jo käynnissä.','Too late: the incident is already on.'):'');
    if(k==='lisa')return g.lisa?$t('Käytössä.','In use.'):(w<1?$t('Tarjolla viikosta 2.','Available from week 2.'):'');
    if(k==='kilp')return g.kilpOn<90?$t('Tilattu.','Ordered.'):(w<1?$t('Tarjolla viikosta 2.','Available from week 2.'):w+2>3?$t('Ei ehdi tämän kuun aikana.','Would not arrive this month.'):'');
    if(k==='interim')return g.stuck?'':$t('Tarvitaan, jos käyttöönotto jumittuu.','Needed if the rollout gets stuck.');
    return ''};
  const draw=()=>{
    const left=M.devLeft(d);
    const item=(o,money)=>{const on=(money?d.money:d.dev).includes(o.k),why=avail(o.k),cost=money?P.money[o.k]:P.devCost[o.k];
      const dis=!!why||(!on&&!money&&cost>left);
      return `<label class="opt${dis&&!on?' off':''}"><input type="checkbox" data-k="${o.k}" data-m="${money?1:0}" ${on?'checked':''} ${dis&&!on?'disabled':''}><span><b>${o.name}</b><p>${o.desc}</p>${why?`<p class="small">${why}</p>`:''}<span class="svc">Roivo: ${o.svc}</span></span><span class="c">${money?eur(cost):cost+' h'}</span></label>`};
    const vis=(o,m)=>{const on=(m?d.money:d.dev).includes(o.k);return on||!avail(o.k)||(o.k==='auto'&&!g.kaappi&&w<=2)};
    const hid=[...DEV.filter(o=>!vis(o,false)),...MON.filter(o=>!vis(o,true))];
    R.showPanel(`<div class="kick">${$t('KEHITYS','DEVELOPMENT')} · ${$t('viikko','week')} ${w+1}</div><h2>${$t('Kehitystunnit ja investoinnit','Development hours and investments')}</h2>
    <div class="cashline">${$t('Kehitystunteja jäljellä','Development hours left')} <b>${left} h / ${P.dev} h</b> · ${$t('Kassa','Cash')} <b>${eur(g.kassa-d.money.reduce((a,k)=>a+P.money[k],0))}</b></div>
    <h3 style="font-size:18px;color:var(--peach);margin-top:14px">${$t('Kehitystunnit','Development hours')}</h3>${DEV.filter(o=>vis(o,false)).map(o=>item(o,false)).join('')}
    <h3 style="font-size:18px;color:var(--peach);margin-top:14px">${$t('Investoinnit','Investments')}</h3>${MON.filter(o=>vis(o,true)).map(o=>item(o,true)).join('')||`<p class="small">${$t('Ei investointeja tarjolla tällä viikolla.','No investments available this week.')}</p>`}
    ${hid.length?`<details class="more"><summary>${$t('Ei käytettävissä nyt','Not available now')} (${hid.length})</summary><div class="small">${hid.map(o=>`<div>${o.name}: ${avail(o.k)}</div>`).join('')}</div></details>`:''}
    <div class="row"><button class="btn" id="ok">${$t('Valmis','Done')}</button></div>`,true);
    $('#panel').querySelectorAll('input[data-k]').forEach(i=>i.onchange=()=>{const k=i.dataset.k,arr=i.dataset.m==='1'?d.money:d.dev;
      if(i.checked){arr.push(k)}else{arr.splice(arr.indexOf(k),1);if(k==='auto'&&d.dev.includes('vastuu'))d.dev.splice(d.dev.indexOf('vastuu'),1)}
      if(k==='lisa'&&i.checked&&d.money.includes('kilp'))d.money.splice(d.money.indexOf('kilp'),1);
      if(k==='kilp'&&i.checked&&d.money.includes('lisa'))d.money.splice(d.money.indexOf('lisa'),1);
      if(M.devLeft(d)<0){arr.splice(arr.indexOf(k),1)}draw()});
    $('#ok').onclick=()=>{R.hidePanel();render()};
  };draw();
}
function pause(){
  G.paused=true;closeToast();
  R.showPanel(`<div class="kick">${$t('Tauko','Paused')}</div><h2>${$t('Peli pysäytetty','Game paused')}</h2><p>${$t('Viikko','Week')} ${G.g.w+1}/4 · ${$t('Kassa','Cash')} ${eur(G.g.kassa)}</p>${R.note('w5')}
  <div class="row"><button class="btn" id="res">${$t('Jatka','Resume')}</button><button class="btn ghost" id="rl">${$t('Säännöt','Rules')}</button><button class="btn ghost" id="rst">${$t('Aloita kuukausi alusta','Restart the month')}</button><button class="btn ghost" id="hb">${$t('Tallenna ja poistu','Save and exit')}</button></div>`);
  $('#res').onclick=()=>{R.hidePanel();G.paused=false;showToast()};$('#rl').onclick=()=>R.rules('w5',pause);$('#rst').onclick=()=>{R.hidePanel();stopClock();W5().round=0;W5().snap=null;newGame()};$('#hb').onclick=()=>{stopClock();snapshot();R.toHub()};
}
// ---------- viikon ajo ----------
function runWeek(auto){
  const d=G.dec,g=G.g;if(free())return;
  stopClock();closeToast();if(g.w===0){W5().tut=1;R.persist()}
  const tb=auto?0:Math.floor(G.clock.left);G.ui.tb=(G.ui.tb||0)+tb*5;
  const f=M.forecast(g,d),spend=d.money.reduce((a,k)=>a+P.money[k],0);
  const rb=$('#run');if(rb)rb.disabled=true;
  R.track('w5_lock',{week:g.w+1,dev:d.dev.join('+'),money:d.money.join('+'),T:d.T,K:d.K,A:d.A,auto:auto?1:0});
  const before=g;const {g:n,r}=M.run(g,d);
  if(tb)api.log('ok',$t(`Aikabonus +${tb*5} pistettä.`,`Time bonus +${tb*5} points.`));
  animateRun(r,()=>{G.g=n;W5().cur=W5().cur||[];W5().cur[r.w]=r.delivered;R.track('round_complete',{world:5,round:r.w+1});weekReport(before,r,spend)});
}
function animateRun(r,done){
  const box=api.el.querySelector('.d5'),wrap=box.querySelector('.wrap');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!wrap||!wrap.animate)return setTimeout(done,150);
  box.scrollTop=0;
  const ks=['D','T','S','K','R'],nodes=ks.map(k=>wrap.querySelector(`.nd[data-st="${k}"]`));
  const wr=wrap.getBoundingClientRect(),rs=nodes.map(nd=>nd.getBoundingClientRect());
  const vert=Math.abs(rs[0].left-rs[1].left)<5; // puhelimessa ketju on pystyssä
  const pts=rs.map(q=>vert?[q.left-wr.left+14,q.top-wr.top+q.height/2]:[q.left-wr.left+q.width/2,q.bottom-wr.top-16]);
  const layer=document.createElement('div');layer.className='flow5';wrap.appendChild(layer);
  const total=r.delivered+r.queue,n=Math.max(8,Math.min(26,Math.round(total/7))),ok=Math.round(n*r.delivered/Math.max(1,total));
  const si={T:1,S:2,K:3}[r.caps.slow]||1,step=520,gap=85;
  const truck=nodes[4].querySelector('.cap');let shown=0,arrivedN=0;
  for(let i=0;i<n;i++){
    const el=document.createElement('i');el.className='bx'+(i>=ok?' stuck':'');layer.appendChild(el);
    const stuck=i>=ok,path=stuck?pts.slice(0,si+1):pts,j=i-ok;
    const kf=path.map((p,k)=>{let [x,y]=p;if(stuck&&k===path.length-1){if(vert){x+=16+(j%6)*14;y-=Math.floor(j/6)*12}else{x+=((j%5)-2)*15;y-=26+Math.floor(j/5)*12}}return{transform:`translate(${x-7}px,${y-7}px)`,offset:k/(path.length-1)}});
    kf.unshift({transform:kf[0].transform,opacity:0,offset:0});kf[1].offset=.02;kf[1].opacity=1;
    const an=el.animate(kf,{duration:step*(path.length-1),delay:i*gap,fill:'both',easing:'linear'});
    if(!stuck)an.onfinish=()=>{arrivedN++;el.remove();shown=Math.round(r.delivered*arrivedN/ok);if(truck)truck.textContent=num(shown);if(arrivedN%3===1)SFX.coin()};
  }
  const tEnd=(n-1)*gap+step*4;
  setTimeout(()=>{
    const fl=(p,t,c)=>{const e=document.createElement('b');e.className='fl5';e.style.left=(vert?p[0]+110:p[0])+'px';e.style.top=(p[1]-30)+'px';e.style.color=c;e.textContent=t;layer.appendChild(e)};
    fl(pts[4],'+'+eur(r.rev),'var(--gold)');if(r.queue)fl(pts[si],$t('jono','queue')+' '+num(r.queue),'var(--terra)');
    if(r.queue)SFX.warn();else SFX.win();
  },Math.min(tEnd,ok?(ok-1)*gap+step*4:step*si));
  setTimeout(()=>{layer.remove();done()},tEnd+900);
}
function weekReport(before,r,spend){
  const g=G.g,w=r.w,c=r.caps;
  const scam=r.loss.scam||0,sak=r.sakko,pino=r.loss.pino||0;
  const rows=[[$t('Toimitettu','Delivered'),`${num(r.delivered)} ${$t('kpl','pcs')}`],[$t('Kate','Margin'),eur(r.rev)],[$t('Kiinteät kulut','Fixed costs'),eur(-P.fixed)]];
  if(spend)rows.push([$t('Investoinnit','Investments'),eur(-spend)]);
  if(sak)rows.push([$t('Sopimussakot','Contract penalties'),eur(-sak)]);
  if(pino)rows.push([$t(`Hyvitykset ${r.pinoN} vastaamattomasta viestistä`,`Refunds for ${r.pinoN} unanswered messages`),eur(-pino)]);
  if(scam)rows.push([$t('Maksu huijarille','Payment to a scammer'),eur(-scam)]);
  const late=M.ORDER0.filter(k=>r.late[k]>0).map(k=>`${CU[k].name} ${r.late[k]}`).join(', ');
  const slowTxt={T:ST.T,S:ST.S,K:ST.K}[c.slow];
  const lines=[];
  lines.push(r.queue?$t(`Hitain vaihe oli ${slowTxt.toLowerCase()} (${num(c.cap)} tilausta). Jonoon jäi ${num(r.queue)}: ${late||$t('aiempia tilauksia','earlier orders')}.`,`The slowest step was ${slowTxt.toLowerCase()} (${num(c.cap)} orders). ${num(r.queue)} left in the queue: ${late||'earlier orders'}.`)
    :$t('Kaikki tilaukset lähtivät. Kapasiteettia jäi käyttämättä.','All orders shipped. Some capacity went unused.'));
  if(r.uuBlocked)lines.push($t('Laakeritalon tilausta ei vahvistettu, joten sen tilaukset jäivät odottamaan.','Laakeritalo’s order was never confirmed, so its orders waited.'));
  if(sak)lines.push($t('Sakko lankesi, koska sopimusasiakkaan viikkotoimitus myöhästyi.','A penalty applied because a contract customer’s weekly delivery was late.'));
  if(g.stuck)lines.push($t('Automaattitarkistus ei käynnistynyt: kukaan ei vastannut käyttöönotosta.','Automatic checking did not start: nobody owned the rollout.'));
  if(r.msgs)lines.push($t(`Asiakaspalvelusta siirretyt tunnit jättivät ${r.msgs} viestiä odottamaan.`,`Hours taken from customer service left ${r.msgs} messages waiting.`));
  if(g.kassa<0)lines.push($t('Kassa on miinuksella. Tavoite ei täyty.','Cash is negative. The goal is missed.'));
  api.log(r.queue?'warn':'ok',$t(`Viikko ${w+1}: ${r.delivered} toimitettu, jono ${r.queue}.`,`Week ${w+1}: ${r.delivered} delivered, queue ${r.queue}.`));
  if(w===0)api.log('info',$t('Rekka lähti. Kuljettaja kysyi, miksi paperit kulkevat käsin.','The truck left. The driver asked why the paperwork travels by hand.'));
  const last=w===3;
  R.showPanel(`<div class="kick">${$t('Viikko','Week')} ${w+1}/4 · ${$t('tulos','result')}</div><h2>${num(r.delivered)} ${$t('toimitusta','deliveries')}</h2>
   <p style="font-size:18px">${lines[0]}</p>${lines.slice(1,3).map(l=>`<p class="small">${l}</p>`).join('')}
   <div class="cashline">${$t('Kassa','Cash')} <b>${eur(g.kassa)}</b></div>
   <details class="more"><summary>${$t('Viikon rahat','The week’s money')}</summary><table class="tbl">${rows.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table>${lines.slice(3).map(l=>`<p class="small">${l}</p>`).join('')}</details>
   ${last?pulse():''}
   <div class="row"><button class="btn" id="nx">${last?$t('Kuukauden tulos','Month result'):$t(`Viikko ${w+2}`,`Week ${w+2}`)}</button>${last?'':`<button class="btn ghost" id="hb">${$t('Tallenna ja poistu','Save and exit')}</button>`}</div>`,true);
  if(!last){snapshot();$('#hb').onclick=R.toHub;$('#nx').onclick=()=>{R.hidePanel();weekStart()}}
  else{W5().snap=null;W5().round=0;R.persist();$('#nx').onclick=finish}
}
function pulse(){const g=G.g,h=g.hist,dem=[120,160,160,160],mx=Math.max(...h.map(x=>x.delivered),160);
  const minT=g.autoOn<=3?P.minTauto:P.minT;
  return `<h3 style="font-size:18px;color:var(--peach);margin-top:14px">IT-pulssi</h3>
  <div class="bars">${h.map((x,i)=>`<div><b style="color:var(--ink)">${x.delivered}</b><i class="${x.delivered<dem[i]?'lo':''}" style="height:${Math.round(x.delivered/mx*80)}%"></i>${$t('vk','wk')} ${i+1}</div>`).join('')}</div>
  <table class="tbl"><tr><td>${$t('Tarkistus tilausta kohden','Checking per order')}</td><td>${P.minT} min → ${minT} min</td></tr><tr><td>${$t('Jono kuun lopussa','Queue at month end')}</td><td>${num(M.ORDER0.reduce((a,k)=>a+g.jono[k],0))} ${$t('kpl','pcs')}</td></tr><tr><td>${$t('Ilmoitetut huijausviestit','Scams reported')}</td><td>${g.reported}/4</td></tr></table>${R.svcLine('w5','pulssi')}`}
// ---------- kuun tulos ----------
function finish(){
  const g=G.g,res=M.result(g),w=W5();
  const stars=res.goal?(res.score>=STAR3?3:res.score>=STAR2?2:1):0;
  w.done=w.done||res.goal;w.score=res.score;w.best=Math.max(w.best||0,res.score);w.stars=Math.max(w.stars||0,stars);
  const tbon=G.ui.tb||0,total=res.score+tbon;w.best=Math.max(w.best||0,total);w.score=total;
  const gain=Math.max(0,g.kassa-g.start);SAVE.cash+=gain;
  R.track('world_complete',{world:5,score:res.score,goal:res.goal?1:0});R.track('w5_stars',{stars});
  const all=['w1','w2','w3','w4','w5'].every(k=>SAVE[k]&&SAVE[k].done);if(all&&res.goal)R.track('game_complete');R.persist();
  // suurin yksittäinen menetys
  const losses=[[g.sakot,$t('Sopimussakot','Contract penalties')],[g.scamLoss,$t('Maksut huijareille','Payments to scammers')],[g.pinoCost,$t('Hyvitykset vastaamattomista viesteistä','Refunds for unanswered messages')],[g.moneySpent,$t('Investoinnit','Investments')]];
  const lost3=Math.max(0,(g.hist[2]?160+g.hist[1].queue-g.hist[2].delivered:0));
  losses.push([lost3*25,$t('Häiriöviikolla toimittamatta jääneet tilaukset','Orders not delivered in the incident week')]);
  losses.sort((a,b)=>b[0]-a[0]);const big=losses[0];
  const clickLines=[];
  if(g.clicked.includes('uutinen'))clickLines.push($t('Klikkasit uutislinkkiä viikolla 1. Hyökkääjä oli järjestelmässä 12 päivää ennen kuin huomasit sen.','You clicked the news link in week 1. The attacker was in the system for 12 days before you noticed.'));
  if(g.clicked.includes('salasana'))clickLines.push(g.mfa?$t('Annoit tunnukset viikolla 2. Monivaiheinen tunnistautuminen esti niiden käytön.','You gave away your credentials in week 2. Multi-factor authentication stopped them being used.'):$t('Annoit tunnukset viikolla 2. Hyökkääjä kirjautui niillä viikolla 3.','You gave away your credentials in week 2. The attacker used them in week 3.'));
  if(g.clicked.includes('lasku'))clickLines.push($t('Maksoit laskun väärälle tilille. Sopimuskaapissa oli oikea tilinumero.','You paid the invoice to the wrong account. The right account number was in the contract cabinet.'));
  if(g.clicked.includes('ceo'))clickLines.push($t('Maksoit toimitusjohtajan nimissä tulleen laskun. Oikea toimitusjohtaja ei ollut lähettänyt sitä.','You paid an invoice sent in the managing director’s name. The real managing director never sent it.'));
  const kMove=g.hist[0]&&g.hist[0].dec.K<P.hours.K;
  R.showPanel(`<div class="kick">DELIVER · ${$t('kuukauden tulos','month result')}</div><h2>${res.goal?$t('Tavoite saavutettu','Goal reached'):$t('Tavoite jäi saavuttamatta','Goal missed')}</h2>
   <div class="stars" aria-label="${stars}/3">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <table class="tbl"><tr><td>${$t('Toimitettu','Delivered')}</td><td>${num(res.delivered)} / 600</td></tr><tr><td>${$t('Laakeritalon tilauksista ajallaan','Laakeritalo orders on time')}</td><td>${pc(res.onTime*100)}</td></tr><tr><td>${$t('Kassa kuun lopussa','Cash at month end')}</td><td>${eur(g.kassa)}</td></tr><tr><td>${$t('Pisteet','Points')}</td><td>${num(res.score)}</td></tr><tr><td>${$t('Aikabonus','Time bonus')}</td><td>${num(tbon)}</td></tr><tr><td><b>${$t('Yhteensä','Total')}</b></td><td><b>${num(total)}</b>${w.prevScore?` (${$t('edellinen','previous')} ${num(w.prevScore)})`:''}</td></tr></table>
   ${big[0]>0?`<div class="tip"><b>${$t('Suurin menetys','Biggest loss')}</b>${big[1]}: ${eur(big[0])}</div>`:''}
   ${clickLines.length?`<div class="alert">${clickLines.join(' ')}</div>`:''}
   <details class="more"><summary>${$t('Roivon reitti','Roivo’s route')}</summary><p class="small">${ROUTE}</p><p class="small">${$t(`Reitti tuottaa ${num(9208)} pistettä ilman aikabonusta. Tähdet lasketaan ilman aikabonusta: kaksi tähteä ${num(STAR2)}, kolme ${num(STAR3)} pistettä.`,`The route scores ${num(9208)} points before the time bonus. Stars ignore the time bonus: two stars from ${num(STAR2)}, three from ${num(STAR3)} points.`)}</p></details>
   ${gain?`<p class="small">${$t(`Kuun tulos ${eur(gain)} siirtyy yhteiseen kassaan.`,`The month’s profit of ${eur(gain)} goes to your shared cash.`)}</p>`:''}
   <div class="row">${res.goal?`<button class="btn" id="card">${$t('Tuloskortti ja havainnot','Result card and insights')}</button><button class="btn ghost" id="again">${$t('Pelaa uudelleen','Play again')}</button>`:`<button class="btn" id="again">${$t('Pelaa uudelleen','Play again')}</button><button class="btn ghost" id="hb">${$t('Päävalikkoon','Main menu')}</button>`}</div>`,true);
  w.prevScore=total;R.persist();
  $('#again').onclick=()=>{R.hidePanel();R.track('replay',{world:5});W5().round=0;newGame()};
  if(!res.goal){$('#hb').onclick=R.toHub;return}
  $('#card').onclick=()=>{
    const sec=Math.max(10,100-g.clicked.length*25+(g.reported*5)+(g.vara?10:0)-30);
    const idx=!res.goal?(res.score>6000?1:0):stars+1;
    const prof=kMove?$t(['Pullonkaulan metsästäjä','Löysit ylikapasiteetin sieltä, missä työntekijä odotti töitä.'],['Bottleneck Hunter','You found spare capacity where a worker was waiting for work.'])
      :(g.vara&&!g.clicked.length)?$t(['Varautuja','Valmistauduit häiriöön ennen kuin se tuli, etkä avannut ovea hyökkääjälle.'],['Prepared Leader','You prepared for the incident before it came and kept the door shut to attackers.'])
      :$t(['Kasvun rakentaja','Pidit uuden asiakkaan toimitukset liikkeessä.'],['Growth Builder','You kept the new customer’s deliveries moving.']);
    R.worldEnd({key:'w5',num:'05',world:'Deliver',title:stars===3?'Flow Master':'Delivery Lead',img:'deliver',score:total,idx:Math.min(4,idx),pName:prof[0],pText:prof[1],next:null,
      dims:{cost:Math.max(10,g.kassa/3208*100),sec,prod:res.delivered/600*100},
      line:$t('Johdin konepajaa neljä viikkoa ja etsin pullonkaulan.','I ran a machine shop for four weeks and hunted down the bottleneck.'),
      extra:$t(`${stars}/3 tähteä. Pystytkö parempaan?`,`${stars}/3 stars. Can you beat it?`),
      levelNote:$t('Taso lasketaan tavoitteesta ja pisteistä.','The level is based on the goal and your points.'),
      real:$t([`<b>Pullonkaula.</b> Toimitukset määräytyvät hitaimman vaiheen mukaan. Lisäkapasiteetti muualle ei auta. Roivon IT360-kartoitus näyttää, mihin työaika kuluu ja missä tieto pysähtyy.`,
        `<b>Lisenssit.</b> Automaattitarkistus oli jo maksettu. Monessa yrityksessä lisensseissä on ominaisuuksia, joita kukaan ei käytä. Roivo tekee sopimukset, vastuut ja sisällöt näkyviksi.`,
        `<b>Varautuminen.</b> Huoltokatkosta tiedettiin etukäteen, ja huijaukset olivat tunnistettavissa. Varautuminen ja henkilöstön tietoturvaosaaminen ratkaisevat, paljonko häiriö maksaa.`],
       [`<b>Bottleneck.</b> Deliveries follow the slowest step. Extra capacity elsewhere does not help. Roivo’s IT360 assessment shows where work time goes and where information stops.`,
        `<b>Licences.</b> Automatic checking was already paid for. Many companies pay for licence features nobody uses. Roivo makes contracts, ownership and contents visible.`,
        `<b>Preparedness.</b> The maintenance break was announced in advance and the scams were recognisable. Preparation and staff security skills decide what an incident costs.`])});
  };
}
R.worlds.w5={start,stop,_g:()=>G}; // _g: testauskäyttöön
}
