export const siteUrl=(path="")=>`${(process.env.NEXT_PUBLIC_SITE_URL||(process.env.NODE_ENV==="production"?"https://www.myjobspoint.com":"http://localhost:3000")).replace(/\/$/,"")}${path.startsWith("/")?path:`/${path}`}`;
// Jobs are hidden until NEXT_PUBLIC_SHOW_JOBS="true" (keeps the site a pure guides site for AdSense review).
export const showJobs=process.env.NEXT_PUBLIC_SHOW_JOBS==="true";
export const headingId=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
export const headings=(content:string)=>content.split("\n\n").filter(b=>b.startsWith("## ")).map(b=>b.slice(3)).filter(h=>h!=="Sources");
export const formatDate=(value:string)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value));
export const wordCount=(text:string)=>text.split(/\s+/).filter(Boolean).length;
export const readMinutes=(text:string)=>Math.max(2,Math.round(wordCount(text)/220));
// A post is live once its publish date has arrived (UK date). Future-dated posts are scheduled and stay hidden.
export const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/London"}).format(new Date());
export const isLive=(publishedAt:string)=>publishedAt.slice(0,10)<=today();

// Categories in one place so the homepage, category pages and navigation never disagree.
export const categories:{slug:string;label:string;match:string[];intro:string}[]=[
  {slug:"cv-applications",label:"CV & Applications",match:["CV & Applications"],intro:"How to write a UK CV, cover letter and online profile that get you to interview."},
  {slug:"interviews",label:"Interviews",match:["Interviews"],intro:"Preparing for UK interviews, from common questions to video calls and assessment days."},
  {slug:"job-search",label:"Job Search",match:["Job Search"],intro:"Finding vacancies, working with agencies, references and the practical side of looking for work."},
  {slug:"graduate-careers",label:"Graduate Careers",match:["Graduate Careers"],intro:"Your first steps after school, college or university, including schemes, tests and part-time work."},
  {slug:"career-change",label:"Career Change",match:["Career Change"],intro:"Retraining, apprenticeships and moving into a new industry at any age."},
  {slug:"workplace-rights",label:"Workplace Rights",match:["Workplace Rights"],intro:"Your rights at work in the UK: contracts, holiday, sick pay, notice, redundancy and more."},
  {slug:"salary-offers",label:"Salary & Offers",match:["Salary & Offers"],intro:"Understanding pay, payslips, tax codes and how to negotiate an offer."},
  {slug:"jobseeker-safety",label:"Jobseeker Safety",match:["Jobseeker Safety"],intro:"How to recognise fake jobs and recruitment scams, and what to do if you are targeted."},
  {slug:"sponsorship",label:"Sponsorship",match:["Sponsorship"],intro:"General information about job adverts and visa sponsorship. Not immigration advice."}
];
export const categorySlug=(label:string)=>categories.find(c=>c.match.includes(label))?.slug||"career-advice";
