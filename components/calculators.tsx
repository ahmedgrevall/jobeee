"use client";
import{useMemo,useState}from"react";
import{redundancy as R,holiday as H,gbp,taxYear}from"@/lib/rates";import{calcTakeHome}from"@/lib/pay";

const num=(v:string)=>{const n=parseFloat(v.replace(/[£,\s]/g,""));return Number.isFinite(n)&&n>=0?n:0};

function Field({label,value,onChange,suffix,hint}:{label:string;value:string;onChange:(v:string)=>void;suffix?:string;hint?:string}){
  return <label className="calc-field"><span>{label}</span><div><input inputMode="decimal" value={value} onChange={e=>onChange(e.target.value)}/>{suffix&&<em>{suffix}</em>}</div>{hint&&<small>{hint}</small>}</label>;
}
const Row=({k,v,strong}:{k:string;v:string;strong?:boolean})=><tr className={strong?"total":""}><th scope="row">{k}</th><td>{v}</td></tr>;

export function TakeHomeCalculator(){
  const[salary,setSalary]=useState("30000");const[pension,setPension]=useState("5");
  const r=useMemo(()=>calcTakeHome(num(salary),Math.min(100,num(pension))),[salary,pension]);
  return <div className="calc">
    <div className="calc-inputs"><Field label="Annual salary before tax" value={salary} onChange={setSalary} suffix="£ / year"/><Field label="Your pension contribution" value={pension} onChange={setPension} suffix="%" hint="Workplace auto-enrolment minimum is usually 5% from you, on qualifying earnings."/></div>
    <table className="calc-table"><thead><tr><th></th><th>Per year</th><th>Per month</th><th>Per week</th></tr></thead><tbody>
      {([["Gross pay",r.gross],["Income tax",-r.tax],["National Insurance",-r.ni],["Pension",-r.pension],["Take-home pay",r.net]] as [string,number][]).map(([k,v],i)=><tr key={k} className={i===4?"total":""}><th scope="row">{k}</th><td>{gbp(v)}</td><td>{gbp(v/12)}</td><td>{gbp(v/52)}</td></tr>)}
    </tbody></table>
    <p className="calc-note">Estimate for {taxYear}, tax code 1257L, England, Wales or Northern Ireland, National Insurance category A. Pension is treated as taken before tax. Student loans, Scottish tax bands, benefits in kind and other deductions are not included, so check your payslip.</p>
  </div>;
}

export function RedundancyCalculator(){
  const[age,setAge]=useState("35");const[years,setYears]=useState("6");const[weekly,setWeekly]=useState("600");
  const r=useMemo(()=>{
    const a=Math.floor(num(age)),y=Math.min(R.maxYears,Math.floor(num(years))),w=Math.min(num(weekly),R.weeklyCap);
    if(Math.floor(num(years))<R.minYears)return{eligible:false,weeks:0,pay:0,w,y};
    let weeks=0;for(let i=0;i<y;i++){const ageThatYear=a-1-i;weeks+=ageThatYear>=41?1.5:ageThatYear>=22?1:0.5}
    return{eligible:true,weeks,pay:Math.min(weeks*w,R.maxPayment),w,y};
  },[age,years,weekly]);
  return <div className="calc">
    <div className="calc-inputs"><Field label="Your age on the date you were made redundant" value={age} onChange={setAge} suffix="years"/><Field label="Full years of continuous service" value={years} onChange={setYears} suffix="years" hint={`Only the last ${R.maxYears} years count.`}/><Field label="Weekly pay before tax" value={weekly} onChange={setWeekly} suffix="£ / week" hint={`Capped at ${gbp(R.weeklyCap,0)} a week for redundancies on or after 6 April 2026.`}/></div>
    {r.eligible?<table className="calc-table"><tbody><Row k="Weekly pay used" v={gbp(r.w)}/><Row k="Years counted" v={String(r.y)}/><Row k="Weeks' pay owed" v={String(r.weeks)}/><Row k="Statutory redundancy pay" v={gbp(r.pay)} strong/></tbody></table>:<p className="calc-result">You usually need at least {R.minYears} years’ continuous service to qualify for statutory redundancy pay. Your contract may still give you something, so check it.</p>}
    <p className="calc-note">Statutory minimum in England, Scotland and Wales: half a week’s pay for each full year you were under 22, one week for each year from 22 to 40, and one and a half weeks for each year aged 41 or over. Your employer may pay more under your contract. Northern Ireland uses a different weekly cap.</p>
  </div>;
}

export function HolidayCalculator(){
  const[days,setDays]=useState("5");const[months,setMonths]=useState("12");
  const r=useMemo(()=>{const d=Math.min(7,num(days));const full=Math.min(H.capDays,d*H.weeks);const part=full*Math.min(12,num(months))/12;return{full,part}},[days,months]);
  return <div className="calc">
    <div className="calc-inputs"><Field label="Days you work each week" value={days} onChange={setDays} suffix="days"/><Field label="Months of the holiday year you will work" value={months} onChange={setMonths} suffix="of 12" hint="Use 12 for a full year, fewer if you start or leave part-way through."/></div>
    <table className="calc-table"><tbody><Row k="Full-year statutory entitlement" v={`${r.full.toFixed(1)} days`}/><Row k="Your entitlement for this period" v={`${r.part.toFixed(1)} days`} strong/></tbody></table>
    <p className="calc-note">Statutory minimum is {H.weeks} weeks a year, capped at {H.capDays} days. Bank holidays can be included in this. Irregular-hours and part-year workers may accrue holiday at 12.07% of hours worked instead, so see our holiday guide. Your contract may give you more.</p>
  </div>;
}
