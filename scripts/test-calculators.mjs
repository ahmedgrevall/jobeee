import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createRequire} from "node:module";
import ts from "typescript";
const dir=mkdtempSync(join(tmpdir(),"myjobspoint-tests-"));
try{
 for(const name of ["rates","pay","shift-pay"]){
  const source=readFileSync(new URL(`../lib/${name}.ts`,import.meta.url),"utf8");
  writeFileSync(join(dir,`${name}.js`),ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText);
 }
 const require=createRequire(import.meta.url);
 const {calcTakeHome}=require(join(dir,"pay.js"));
 const {calcShiftPay}=require(join(dir,"shift-pay.js"));
 const close=(a,b)=>assert.ok(Math.abs(a-b)<0.00001,`${a} != ${b}`);
 const noPension=calcTakeHome(30000,0);close(noPension.tax,3486);close(noPension.ni,1394.4);
 close(calcTakeHome(30000,5).net/12,1993.3);
 close(calcTakeHome(30000,5,"qualifying").pension,1188);
 close(calcTakeHome(30000,5,"full","salary-sacrifice").ni,1274.4);
 close(calcTakeHome(10000,0).net,10000);
 close(calcTakeHome(130000,0).tax,44703);
 close(calcTakeHome(-100,5).gross,0);
 const shifts={scheduledHours:8,unpaidBreakMinutes:30,shifts:5,hourlyRate:13,overtimeHours:4,overtimeMultiplier:1.5,actualGross:565.5};
 const regular=calcShiftPay(shifts);close(regular.ordinaryHours,37.5);close(regular.expectedGross,565.5);close(regular.difference,0);
 close(calcShiftPay({...shifts,actualGross:500}).difference,65.5);
 close(calcShiftPay({...shifts,unpaidBreakMinutes:0}).expectedGross,598);
 close(calcShiftPay({...shifts,scheduledHours:2,unpaidBreakMinutes:180,overtimeHours:0}).expectedGross,0);
 console.log("All calculator regression assertions passed.");
}finally{rmSync(dir,{recursive:true,force:true});}
