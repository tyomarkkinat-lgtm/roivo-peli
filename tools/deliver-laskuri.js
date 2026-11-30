// Deliver-maailman laskuri. Ajaa valintayhdistelmät läpi ja kertoo, toimivatko luvut.
// Käyttö: node tools/deliver-laskuri.js
// Viestit oletetaan hoidetuiksi oikein (aidot hoidetaan, huijaukset ilmoitetaan).
// Erikseen lasketaan, mitä huijauksen klikkaaminen maksaa.
const M=require('../deliver-model.js');const {P,ORDER0}=M;
const PERMS=[['av','va','uu'],['av','uu','va'],['uu','av','va'],['uu','va','av'],['va','av','uu'],['va','uu','av']];
const goodInbox=w=>Object.fromEntries(M.INBOX.filter(m=>m.w===w).map(m=>[m.id,m.legit?'act':'report']));
function hourOpts(){const o=[];for(let A=P.minH;A<=20;A+=2)for(let T=P.minH;T<=P.total-A-P.minH;T+=2)o.push({T,K:P.total-A-T,A});return o}
const HO=hourOpts();
function devOpts(g){
  const all=['auto','vastuu','vara','mfa','bak'].filter(k=>k==='auto'?g.autoW<0:k==='vastuu'?g.autoW<0:!g[k]),res=[];
  const n=all.length;for(let m=0;m<1<<n;m++){const s=all.filter((_,i)=>m>>i&1);
    if(s.includes('vastuu')&&!s.includes('auto'))continue;
    if(s.reduce((a,k)=>a+P.devCost[k],0)>P.dev)continue;res.push(s)}
  return res;
}
function moneyOpts(g){const o=[[]];
  if(g.w>=1&&!g.lisa)o.push(['lisa']);
  if(g.w>=1&&g.kilpOn>90)o.push(['kilp']);
  if(g.w>=1&&!g.lisa&&g.kilpOn>90)o.push(['lisa','kilp']);
  if(g.stuck){o.slice().forEach(x=>o.push([...x,'interim']))}
  return o}
// viikon sisäinen paras tunti- ja järjestysvalinta (ei vaikuta tuleviin viikkoihin muuten kuin jonon ja pinon kautta)
function bestInner(g,dev,money,inbox){
  let best=null;
  for(const h of HO)for(const order of PERMS){
    const dec={...h,dev,money,order,inbox};const {g:n,r}=M.run(g,dec);
    const v=n.kassa-ORDER0.reduce((a,k)=>a+n.jono[k],0)*0-n.pino*P.msgCost+(n.uuOn-g.uuOn)*40+ (r.delivered)*1;
    if(!best||v>best.v)best={v,dec,n,r}}
  return best}
const results=[];
function dfs(g,path){
  if(g.w===4){const res=M.result(g);results.push({res,path});return}
  const inbox=goodInbox(g.w);
  for(const dev of devOpts(g))for(const money of moneyOpts(g)){
    const b=bestInner(g,dev,money,inbox);dfs(b.n,[...path,b.dec])}
}
console.time('laskuri');dfs(M.fresh(),[]);console.timeEnd('laskuri');
const ok=results.filter(r=>r.res.goal);
console.log('Reittejä',results.length,'· tavoite täyttyy',ok.length,`(${Math.round(ok.length/results.length*100)} %)`);
ok.sort((a,b)=>b.res.score-a.res.score);
const fmt=p=>p.map((d,i)=>`V${i+1}: T${d.T} K${d.K} A${d.A} [${d.dev.join('+')||'-'}] {${d.money.join('+')||'-'}} ${d.order.join('>')}`).join('\n   ');
const top=ok.slice(0,5);top.forEach((r,i)=>console.log(`#${i+1} pisteet ${r.res.score} kassa ${r.res.kassa} toimitettu ${r.res.delivered} uusi ajallaan ${Math.round(r.res.onTime*100)} %\n   ${fmt(r.path)}`));
const scores=ok.map(r=>r.res.score);const q=p=>scores[Math.floor(p*(scores.length-1))];
console.log('Pisteiden jakauma (tavoite täyttyy): paras',q(0),'· 10 %',q(.1),'· mediaani',q(.5),'· huonoin',q(1));
const fail=results.filter(r=>!r.res.goal);const why={kassa:0,uusi:0};fail.forEach(r=>{if(!r.res.cashOk)why.kassa++;if(r.res.onTime<P.goalOnTime)why.uusi++});
console.log('Epäonnistumisen syyt:',why);
// huijausten hinta: samat investoinnit kuin parhaalla reitillä, tunnit ja järjestys valitaan uudelleen
if(top[0]){const base=top[0].path;
  const replay=ids=>{let g=M.fresh();for(const d of base){const ib=goodInbox(g.w);for(const id of ids)if(ib[id])ib[id]='act';g=bestInner(g,d.dev,d.money,ib).n}return M.result(g)};
  for(const ids of [['uutinen'],['salasana'],['lasku'],['ceo'],['uutinen','salasana'],['uutinen','salasana','lasku','ceo']]){const res=replay(ids);
    console.log(`Klikkaus ${ids.join('+')}: pisteet ${res.score} (−${top[0].res.score-res.score}), tavoite ${res.goal?'täyttyy':'ei täyty'}`)}
}
// lähtötilanne ilman muutoksia
{let g=M.fresh();for(let w=0;w<4;w++){g=M.run(g,{...P.hours,dev:[],money:[],order:ORDER0,inbox:goodInbox(w)}).g}
 const res=M.result(g);console.log('Ei muutoksia:',res,g.hist.map(h=>h.delivered))}
