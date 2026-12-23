"use strict";
const $=id=>document.getElementById(id),usd=x=>x.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}),pct=x=>(x*100).toFixed(1)+"%";
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function update(){
 try{
 const r=simulate(ASSETS,Number($("capital").value),$("universe").value,Number($("cap").value),Number($("cash").value));$("error").hidden=true;
 $("cash-result").textContent=usd(r.cash);$("replay-result").textContent=pct(r.returns);$("stress-result").textContent=pct(r.stressRate);$("drawdown-result").textContent=pct(r.drawdown);$("ending-result").textContent=usd(r.curve.at(-1));$("position-result").textContent=r.positions.filter(p=>p.amount>0).length;
 $("allocation").replaceChildren();$("positions").replaceChildren();
 for(const p of [...r.positions,{name:"Cash",market:"Reserve",amount:r.cash,weight:r.cash/r.curve[0],shock:0}]){
 const row=el("div",undefined,"alloc-row"),track=el("div",undefined,"track"),bar=el("i");bar.style.setProperty("--w",Math.max(0,p.weight*100)+"%");track.append(bar);row.append(el("span",p.name),track,el("strong",pct(p.weight)));$("allocation").append(row);
 const tr=el("tr");for(const v of [p.name,p.market,usd(p.amount),pct(p.weight),pct(p.shock)])tr.append(el("td",v));$("positions").append(tr);
 }
 $("replay").replaceChildren();const max=Math.max(...r.curve)*1.03;
 r.curve.forEach((v,i)=>{const col=el("div"),bar=el("i");bar.style.setProperty("--h",(v/max*100)+"%");col.title=(i===0?"Start":"Month "+i)+": "+usd(v);bar.setAttribute("aria-label",col.title);col.append(bar);$("replay").append(col)});
 $("narrative").textContent="This deterministic run holds "+r.positions.filter(p=>p.amount>0).length+" fictional baskets with "+usd(r.cash)+" in cash. The selected stress shocks change the starting value by "+usd(r.stress)+". This is an illustrative scenario, not a forecast. No live orders or AI API calls occurred.";
 }catch(e){$("error").hidden=false;$("error").textContent=e.message}
}
$("sim-form").addEventListener("submit",e=>{e.preventDefault();update()});update();
