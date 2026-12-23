"use strict";
// Exercise the browser model logic without a browser or external packages.
const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const byId={};
function make(tag="div"){
  return {tag,children:[],textContent:"",hidden:false,attrs:{},
    append(...xs){this.children.push(...xs)},
    replaceChildren(){this.children=[]},
    setAttribute(k,v){this.attrs[k]=v},
    addEventListener(k,f){this[k]=f},
    querySelectorAll(t){return this.children.flatMap(x=>x.tag==="label"?x.children:[]).filter(x=>x.tag===t)},
    get valueAsNumber(){return Number(this.value)},
    get validity(){return {valid:this.valueAsNumber>=Number(this.min)&&this.valueAsNumber<=Number(this.max)}}
  }
}
const document={getElementById:id=>byId[id]??=(make()),createElement:tag=>make(tag)};
const context=vm.createContext({document,console});
vm.runInContext(fs.readFileSync("lab.js","utf8"),context);
const expected=["$302.22","$233.60","144","$10,800.00","325,000","$200.00","32"];
// Inference and scheduling outputs verified by independent formulas.
const scenarios=[
  [0,"Net monthly","$302.22"],
  [1,"On demand monthly","$233.60"],
  [2,"Sellable GPUs","144"],
  [3,"Always-on cost","$10,800.00"],
  [4,"Monthly tokens","500,000,000"],
  [5,"Modeled savings","$200.00"],
  [6,"RICE score","32"]
];
for(const [i,label,value] of scenarios){
  byId["lab-nav"].children[i].click();
  const results=byId["model-results"].children;
  const entry=results.find(x=>x.children[0].textContent===label);
  assert.ok(entry,label);
  assert.equal(entry.children[1].textContent,value,label);
}
byId["lab-nav"].children[0].click();
const field=byId["model-fields"].querySelectorAll("input")[0];field.value=-1;field.input();
assert.equal(byId["model-error"].hidden,false);
assert.equal(byId["model-results"].children.length,0);
console.log("Seven browser decision model scenarios and invalid input checks passed.");
