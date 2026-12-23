"use strict";
function simulate(assets,capital,universe,cap,cashPct){
 if(![capital,cap,cashPct].every(Number.isFinite)||capital<1||capital>1e7||cap<1||cap>100||cashPct<0||cashPct>100||!["ai","mixed","all"].includes(universe))throw Error("Invalid simulation inputs.");
 const selected=assets.filter(a=>universe==="all"||(universe==="ai"&&a.theme==="AI")||(universe==="mixed"&&a.theme!=="Speculative"));
 const cents=Math.floor(capital*100+1e-7),per=Math.min(Math.floor(cents*(100-cashPct)/100/selected.length),Math.floor(cents*cap/100)),cash=(cents-per*selected.length)/100;
 const positions=selected.map(a=>({...a,amount:per/100,weight:per/cents}));
 let values=selected.map(()=>per/100),curve=[cents/100],peak=curve[0],drawdown=0;
 for(let m=0;m<12;m++){values=values.map((v,i)=>v*(1+selected[i].returns[m]));const nav=cash+values.reduce((s,v)=>s+v,0);curve.push(nav);peak=Math.max(peak,nav);drawdown=Math.max(drawdown,1-nav/peak)}
 const stress=selected.reduce((s,a)=>s+per/100*a.shock,0);
 return {positions,cash,curve,returns:curve[12]/curve[0]-1,drawdown,stress,stressRate:stress/curve[0]};
}
if(typeof module!=="undefined")module.exports={simulate};
