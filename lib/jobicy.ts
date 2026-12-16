import type{Job}from"./types";

// Jobicy free API (no key): https://jobicy.com/api/v2/remote-jobs — credit Jobicy and link to the feed URL.
type JobicyJob={id:number|string;url:string;jobTitle:string;companyName?:string;jobIndustry?:string|string[];jobType?:string|string[];jobGeo?:string;jobExcerpt?:string;jobDescription?:string;pubDate?:string;salaryMin?:string|number;salaryMax?:string|number;salaryCurrency?:string};

const strip=(s:string)=>s.replace(/&nbsp;/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60);
const first=(v?:string|string[])=>{if(!v)return"";if(Array.isArray(v))return v[0]||"";return v.replace(/[\[\]']/g,"").split(",")[0].trim()};
const money=(c:string|undefined,n:number)=>`${c==="GBP"||!c?"£":c==="EUR"?"€":c==="USD"?"$":c+" "}${Math.round(n).toLocaleString("en-GB")}`;

export function mapJobicy(j:JobicyJob):Job{
  const min=Number(j.salaryMin)||0,max=Number(j.salaryMax)||0;
  const salary=min&&max&&min!==max?`${money(j.salaryCurrency,min)}–${money(j.salaryCurrency,max)}`:min||max?money(j.salaryCurrency,min||max):"Salary not stated";
  const text=strip(j.jobDescription||j.jobExcerpt||"");const published=(j.pubDate||new Date().toISOString()).slice(0,10);
  const type=first(j.jobType);
  return{id:`jobicy-${j.id}`,slug:`${slugify(strip(j.jobTitle))}-${j.id}`,title:strip(j.jobTitle),company:j.companyName||"Employer not stated",location:j.jobGeo&&!/anywhere/i.test(j.jobGeo)?j.jobGeo:"UK-wide",salary,employment_type:/part/i.test(type)?"Part-time":/contract|freelance/i.test(type)?"Contract":"Full-time",workplace_type:"Remote",category:first(j.jobIndustry)||"General",summary:strip(j.jobExcerpt||text).slice(0,160).replace(/\s\S*$/,"")+"…",description:text.slice(0,1800),requirements:[],benefits:[],sponsorship:"Not stated",application_type:"external",apply_url:j.url,closing_date:new Date(new Date(published).getTime()+30*864e5).toISOString().slice(0,10),published_at:published,featured:false,source:"jobicy"};
}

export async function getJobicyJobs():Promise<Job[]>{
  try{
    const response=await fetch("https://jobicy.com/api/v2/remote-jobs?count=50&geo=uk",{next:{revalidate:3600}});
    if(!response.ok)return[];
    const data=await response.json() as{jobs?:JobicyJob[]};
    return(data.jobs||[]).filter(j=>j.id&&j.jobTitle&&j.url).map(mapJobicy);
  }catch{return[]}
}
