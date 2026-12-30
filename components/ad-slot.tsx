"use client";
import {useEffect,useRef} from "react";
import Script from "next/script";

const client=process.env.NEXT_PUBLIC_ADSENSE_CLIENT||"ca-pub-5401421359276496";
const slot=process.env.NEXT_PUBLIC_ADSENSE_SLOT;
const enabled=process.env.NEXT_PUBLIC_ADSENSE_ENABLED==="true" && process.env.NEXT_PUBLIC_ADSENSE_CMP_READY==="true";
type AdsWindow=Window & {adsbygoogle?:unknown[]};

export function AdSlot(){
  const el=useRef<HTMLModElement|null>(null);
  const pushed=useRef(false);
  useEffect(()=>{
    if(!enabled||!slot||!el.current||pushed.current||el.current.hasAttribute("data-adsbygoogle-status"))return;
    pushed.current=true;
    const w=window as AdsWindow;
    try{(w.adsbygoogle=w.adsbygoogle||[]).push({});}catch{/* blocked ads must not break content */}
  },[]);
  if(!enabled||!slot||!/^ca-pub-\d+$/.test(client)||!/^\d+$/.test(slot))return null;
  return <aside className="ad-slot" aria-label="Advertisement">
    <Script id="myjobspoint-adsense" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`} crossOrigin="anonymous" strategy="afterInteractive"/>
    <ins ref={el} className="adsbygoogle" style={{display:"block"}} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true"/>
  </aside>;
}
