"use client";
import {useState} from "react";
import {calcShiftPay,type ShiftInputs} from "@/lib/shift-pay";
import {gbp} from "@/lib/rates";

const fields:{key:keyof ShiftInputs;label:string;hint?:string}[]=[
 {key:"scheduledHours",label:"Hours per regular shift",hint:"Include any unpaid break."},
 {key:"unpaidBreakMinutes",label:"Unpaid break per shift (minutes)",hint:"Only subtract breaks that are genuinely unpaid."},
 {key:"shifts",label:"Number of regular shifts in pay period"},
 {key:"hourlyRate",label:"Agreed basic hourly rate (£)"},
 {key:"overtimeHours",label:"Extra overtime hours in pay period",hint:"Do not include hours already counted in regular shifts."},
 {key:"overtimeMultiplier",label:"Agreed overtime multiplier",hint:"1 = normal rate; 1.5 = time and a half."},
 {key:"actualGross",label:"Gross wages on payslip (£)",hint:"Before tax, NI or pension. Enter the comparable basic and overtime earnings only."}
];
const initial:Record<keyof ShiftInputs,string>={scheduledHours:"8",unpaidBreakMinutes:"30",shifts:"5",hourlyRate:"13",overtimeHours:"4",overtimeMultiplier:"1.5",actualGross:"565.50"};
export function ShiftPayCalculator(){
 const [values,setValues]=useState(initial);
 const parsed=Object.fromEntries(fields.map(({key})=>[key,Number(values[key])])) as ShiftInputs;
 const error=fields.some(({key})=>values[key].trim()===""||!Number.isFinite(parsed[key])||parsed[key]<0)||parsed.scheduledHours>24||parsed.unpaidBreakMinutes>parsed.scheduledHours*60||parsed.shifts>366||!Number.isInteger(parsed.shifts)||parsed.hourlyRate>10000||parsed.overtimeHours>8760||parsed.overtimeMultiplier>10||parsed.actualGross>10000000;
 const r=calcShiftPay(parsed);
 return <div className="calc"><div className="calc-inputs">{fields.map(f=><label className="calc-field" key={f.key}><span>{f.label}</span><div><input inputMode="decimal" type="number" min="0" step="any" value={values[f.key]} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/></div>{f.hint&&<small>{f.hint}</small>}</label>)}</div>
 {error?<p role="alert">Enter valid non-negative numbers, with a whole number of shifts and breaks no longer than the shift.</p>:<div aria-live="polite"><table className="calc-table"><tbody><tr><th scope="row">Regular paid hours</th><td>{r.ordinaryHours.toFixed(2)}</td></tr><tr><th scope="row">Overtime hours</th><td>{r.overtime.toFixed(2)}</td></tr><tr><th scope="row">Expected gross wages</th><td>{gbp(r.expectedGross)}</td></tr><tr><th scope="row">Gross wages entered</th><td>{gbp(r.actualGross)}</td></tr><tr className="total"><th scope="row">{r.difference>0.005?"Potential shortfall":r.difference<-.005?"Payslip above estimate":"Difference"}</th><td>{gbp(Math.abs(r.difference))}</td></tr></tbody></table><p className="calc-note">{Math.abs(r.difference)<0.005?"The figures match for these inputs.":r.difference>0?"Check the hours, overtime agreement, pay-period dates and any separate allowances with payroll.":"Check whether the payslip includes allowances or other earnings not entered here."} This is a gross-pay comparison, not a legal finding of underpayment.</p></div>}
 </div>;
}
