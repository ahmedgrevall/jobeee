import type{Job}from"./types";

// Adzuna free jobs API (https://developer.adzuna.com/). Needs a free app id + key.
const id=process.env.ADZUNA_APP_ID;const key=process.env.ADZUNA_APP_KEY;

type AdzunaJob={id:string;title:string;description:string;created:string;redirect_url:string;company?:{display_name?:string};location?:{display_name?:string};category?:{label?:string};salary_min?:number;salary_max?:number;contract_time?:string;contract_type?:string};

const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60);
const gbp=(n:number)=>`£${Math.round(n).toLocaleString("en-GB")}`;
const strip=(s:string)=>s.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();

function salary(j:AdzunaJob){const{salary_min:a,salary_max:b}=j;if(!a&&!b)return"Salary not stated";if(a&&b&&Math.round(a)!==Math.round(b))return`${gbp(a)}–${gbp(b)}`;return gbp((a||b) as number)}

function workplace(text:string){const t=text.toLowerCase();if(/\bhybrid\b/.test(t))return"Hybrid";if(/\b(remote|work from home|home[- ]based)\b/.test(t))return"Remote";return"On-site"}

export function mapAdzuna(j:AdzunaJob):Job{
  const text=strip(j.description||"");const published=(j.created||new Date().toISOString()).slice(0,10);
  const closing=new Date(new Date(published).getTime()+30*864e5).toISOString().slice(0,10);
  return{id:`adzuna-${j.id}`,slug:`${slugify(strip(j.title))}-${j.id}`,title:strip(j.title),company:j.company?.display_name||"Employer not stated",location:j.location?.display_name||"United Kingdom",salary:salary(j),employment_type:j.contract_time==="part_time"?"Part-time":j.contract_type==="contract"?"Contract":"Full-time",workplace_type:workplace(`${j.title} ${text}`),category:j.category?.label||"General",summary:text.slice(0,160).replace(/\s\S*$/,"")+"…",description:text,requirements:[],benefits:[],sponsorship:"Not stated",application_type:"external",apply_url:j.redirect_url,closing_date:closing,published_at:published,featured:false,source:"adzuna"};
}

export async function getAdzunaJobs():Promise<Job[]>{
  if(!id||!key)return[];
  try{
    const url=`https://api.adzuna.com/v1/api/jobs/gb/search/1?app_id=${id}&app_key=${key}&results_per_page=50&sort_by=date&max_days_old=30&content-type=application/json`;
    const response=await fetch(url,{next:{revalidate:3600}});
    if(!response.ok)return[];
    const data=await response.json() as{results?:AdzunaJob[]};
    return(data.results||[]).filter(j=>j.id&&j.title&&j.redirect_url).map(mapAdzuna);
  }catch{return[]}
}
