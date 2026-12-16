"use client";
import{useEffect}from"react";

const client=process.env.NEXT_PUBLIC_ADSENSE_CLIENT||"ca-pub-5401421359276496";
const slot=process.env.NEXT_PUBLIC_ADSENSE_SLOT;

// Renders nothing until AdSense is configured, so no empty placeholder boxes are shown to visitors or crawlers.
export function AdSlot(){
  useEffect(()=>{try{((window as unknown as{adsbygoogle?:unknown[]}).adsbygoogle=(window as unknown as{adsbygoogle?:unknown[]}).adsbygoogle||[]).push({})}catch{}},[]);
  if(!client||!slot)return null;
  return <aside className="ad-slot" aria-label="Advertisement"><ins className="adsbygoogle" style={{display:"block"}} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true"/></aside>;
}
