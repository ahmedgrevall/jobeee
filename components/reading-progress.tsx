"use client";
import{useEffect,useState}from"react";
export function ReadingProgress(){
  const[p,setP]=useState(0);
  useEffect(()=>{const f=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;setP(max>0?Math.min(100,(h.scrollTop/max)*100):0)};f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
  return <div className="progress" aria-hidden="true"><i style={{width:`${p}%`}}/></div>;
}
