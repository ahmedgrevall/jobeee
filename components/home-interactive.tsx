"use client";
import Link from"next/link";
import{useState}from"react";

// Myth cards: tap to turn a card and see what the law actually says.
export function MythCards({myths}:{myths:{myth:string;fact:string;href:string}[]}){
  const[open,setOpen]=useState<Set<number>>(new Set());
  const toggle=(i:number)=>setOpen(s=>{const n=new Set(s);if(n.has(i))n.delete(i);else n.add(i);return n});
  return <ul className="h-myths">{myths.map((m,i)=>{const on=open.has(i);return <li key={m.myth} className={on?"is-open":""}>
    <button type="button" className="h-myth-card" aria-expanded={on} onClick={()=>toggle(i)}>
      <span className="h-myth-face h-myth-front"><span className="h-myth-tag">People think</span><span className="h-myth-text">{m.myth}</span><span className="h-myth-hint">Tap for the facts</span></span>
      <span className="h-myth-face h-myth-back" aria-hidden={!on}><span className="h-myth-tag">The facts</span><span className="h-myth-text">{m.fact}</span></span>
    </button>
    {on&&<Link className="h-myth-more" href={m.href}>Read the full guide</Link>}
  </li>})}</ul>;
}

// Scam check: count red flags and give a clear next step. Nothing is sent anywhere.
export function ScamCheck({flags}:{flags:string[]}){
  const[ticked,setTicked]=useState<boolean[]>(()=>flags.map(()=>false));
  const n=ticked.filter(Boolean).length;
  const level=n===0?"none":n<=2?"warn":"high";
  const verdict=n===0?"No red flags ticked yet. Even so, check the employer through its own website before you share documents.":n<=2?`${n} red flag${n>1?"s":""}. Be careful: contact the company through its official website and don’t pay or share ID until you’re sure.`:`${n} red flags. This looks like a scam. Stop contact, don’t pay anything, and report it to Report Fraud on 0300 123 2040.`;
  return <div className={`h-scam-form is-${level}`}>
    <fieldset><legend>Tick anything that applies to the job offer</legend>
      {flags.map((f,i)=><label key={f}><input type="checkbox" checked={ticked[i]} onChange={()=>setTicked(t=>t.map((x,j)=>j===i?!x:x))}/><span>{f}</span></label>)}
    </fieldset>
    <div className="h-scam-meter" aria-hidden="true"><span style={{width:`${Math.min(100,n/flags.length*100*1.6)}%`}}/></div>
    <p className="h-scam-verdict" aria-live="polite">{verdict}</p>
    <Link className="h-scam-more" href="/blog/spot-a-fake-job-advert">Read the warning signs in full</Link>
  </div>;
}
