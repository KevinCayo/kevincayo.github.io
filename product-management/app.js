"use strict";
const $ = id => document.getElementById(id);
const money = (n,d=2) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
const val = id => $(id).valueAsNumber;
function economics(){
  const cost=val("cost"), physical=val("physical"), sellable=val("sellable"), util=val("util")/100, margin=val("margin")/100;
  $("util-label").textContent=Math.round(util*100)+"%"; $("margin-label").textContent=Math.round(margin*100)+"%";
  const valid=Number.isFinite(cost)&&cost>=0&&Number.isInteger(physical)&&Number.isInteger(sellable)&&sellable>0&&physical>=sellable;
  $("econ-error").hidden=valid; $("econ-results").hidden=!valid;
  if(!valid){$("econ-error").textContent="Enter a valid cost and whole-number capacities. Sellable vCPUs cannot exceed physical vCPUs."; for(const id of ["physical-cost","sellable-cost"]){$(id).textContent="—"} for(const id of ["physical-bar","sellable-bar"]){$(id).style.width="0%"} return;}
  const rate=cost/(sellable*730*util);
  $("break-even").textContent=money(rate,4); $("target").textContent=money(rate/(1-margin),4);
  $("physical-cost").textContent=money(cost/physical); $("sellable-cost").textContent=money(cost/sellable);
  $("physical-bar").style.width=(cost?100*sellable/physical:0)+"%"; $("sellable-bar").style.width=cost?"100%":"0%";
}
const catalog=[["General-4",4,16,.18],["General-8",8,32,.34],["General-16",16,64,.65],["Compute-16",16,32,.49],["Memory-8",8,64,.46],["Memory-16",16,128,.85],["General-32",32,128,1.20]];
function optimizer(){
  const cpu=val("cpu"), ram=val("ram"), hours=val("hours");
  const valid=Number.isInteger(cpu)&&cpu>0&&Number.isInteger(ram)&&ram>0&&Number.isFinite(hours)&&hours>0&&hours<=744;
  $("vm-error").hidden=valid; $("vm-table").replaceChildren(); $("vm-result").replaceChildren();
  if(!valid){$("vm-error").textContent="Enter positive whole-number CPU and memory requirements and 1–744 billable hours.";return;}
  const eligible=catalog.filter(p=>p[1]>=cpu&&p[2]>=ram).sort((a,b)=>a[3]-b[3]||a[1]-b[1]||a[2]-b[2]);
  if(!eligible.length){$("vm-result").textContent="No eligible profile in the sample catalog.";return;}
  const [name,v,m,r]=eligible[0];
  const heading=document.createElement("strong");heading.textContent=name+" · "+money(r*hours)+"/mo";
  $("vm-result").append("Lowest-cost eligible profile",document.createElement("br"),heading,document.createElement("br"),(v-cpu)+" unused vCPUs · "+(m-ram)+" GB unused memory");
  for(const p of eligible){const row=document.createElement("tr");for(const cell of [p[0],p[1],p[2],money(p[3]*hours)]){const td=document.createElement("td");td.textContent=cell;row.append(td)}$("vm-table").append(row)}
}
for(const id of ["cost","physical","sellable","util","margin"]) $(id).addEventListener("input",economics);
for(const id of ["cpu","ram","hours"]) $(id).addEventListener("input",optimizer);
economics();optimizer();
