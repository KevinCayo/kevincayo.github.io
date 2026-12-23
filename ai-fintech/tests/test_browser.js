const assert=require("node:assert/strict"),fs=require("node:fs");
const {simulate}=require("../simulator.js");
const a=JSON.parse(fs.readFileSync("data/assets.json","utf8"));
for(const u of ["ai","mixed","all"]){
 const r=simulate(a,10000,u,20,10);
 assert.equal(Math.round((r.positions.reduce((s,p)=>s+p.amount,0)+r.cash)*100),1000000);
 assert.ok(r.cash>=1000);assert.ok(r.positions.every(p=>p.weight<=.2));
 assert.equal(r.curve.length,13);assert.ok(r.drawdown>=0);
}
assert.equal(simulate(a,10000,"ai",20,10).cash,4000);
assert.equal(simulate(a,10000,"all",20,100).returns,0);
assert.throws(()=>simulate(a,0,"ai",25,10));
console.log("JavaScript portfolio checks passed.");
