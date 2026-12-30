"use client";
import Link from"next/link";
import{useEffect,useRef,useState}from"react";
import{calcTakeHome}from"@/lib/pay";
import{taxYear}from"@/lib/rates";

const money=(n:number)=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`;

// Animates a number towards its target when the visitor changes an input. Skipped for reduced motion.
function useTween(target:number,ms=420){
  const[v,setV]=useState(target);const from=useRef(target);const raf=useRef(0);
  useEffect(()=>{
    const dur=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:ms;
    const start=performance.now(),a=from.current;
    const step=(t:number)=>{const k=dur?Math.min(1,(t-start)/dur):1,e=1-Math.pow(1-k,3),x=a+(target-a)*e;setV(x);from.current=x;if(k<1)raf.current=requestAnimationFrame(step)};
    cancelAnimationFrame(raf.current);raf.current=requestAnimationFrame(step);return()=>cancelAnimationFrame(raf.current);
  },[target,ms]);
  return v;
}

const Line=({label,value,minus}:{label:string;value:number;minus?:boolean})=>{const v=useTween(value);return <div className="ps-line"><span>{label}</span><span>{minus&&value>0?"−":""}{money(v)}</span></div>};

export function HeroPayslip({period}:{period:string}){
  const[salary,setSalary]=useState("30000");const[pension,setPension]=useState(5);
  const gross=Math.min(1_000_000,Math.max(0,parseFloat(salary.replace(/[£,\s]/g,""))||0));
  const r=calcTakeHome(gross,pension);const m=(x:number)=>x/12;
  const net=useTween(m(r.net));
  return <div className="ps-stage">
    <div className="ps-slot" aria-hidden="true"/>
    <figure className="ps" aria-label="Interactive payslip estimate">
      <div className="ps-head"><b>PAYSLIP</b><span>{period}</span></div>
      <div className="ps-meta"><span>Tax code<b>1257L</b></span><span>NI category<b>A</b></span><span>Tax year<b>{taxYear}</b></span></div>
      <div className="ps-inputs">
        <label><span>Your salary</span><span className="ps-field">£<input inputMode="numeric" value={salary} onChange={e=>setSalary(e.target.value)} aria-label="Annual salary in pounds"/><em>a year</em></span></label>
        <label><span>Pension <b>{pension}%</b></span><input type="range" min={0} max={10} step={1} value={pension} onChange={e=>setPension(Number(e.target.value))} aria-label="Pension contribution percentage"/></label>
      </div>
      <div className="ps-lines">
        <Line label="Basic pay" value={m(r.gross)}/>
        <Line label="Pension" value={m(r.pension)} minus/>
        <Line label="Income tax" value={m(r.tax)} minus/>
        <Line label="National Insurance" value={m(r.ni)} minus/>
      </div>
      <div className="ps-net"><span>Net pay this month</span><strong>{money(net)}</strong></div>
      <figcaption>Estimate for England, Wales and Northern Ireland. Annual-average estimate; pension on full salary before income tax, not NI. <Link href="/tools/take-home-pay">Open the full calculator</Link></figcaption>
    </figure>
  </div>;
}
