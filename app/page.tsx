import type {Metadata} from "next";
import Link from"next/link";
import{JobCard}from"@/components/cards";
import{HeroPayslip}from"@/components/hero-payslip";
import{getJobs,getPosts}from"@/lib/data";
import{newPosts}from"@/lib/posts-new";
import{showJobs,readMinutes,formatDate,isLive,today,categories}from"@/lib/utils";
import{questionGroups,changes,routes,myths,scamFlags,jargon}from"@/lib/home";
import{MythCards,ScamCheck}from"@/components/home-interactive";
import{calcTakeHome}from"@/lib/pay";
import{redundancy,gbp}from"@/lib/rates";
import{defaultAuthor}from"@/lib/authors";

export const revalidate=3600;
export const metadata:Metadata={alternates:{canonical:"/"}};

// UK tax months run from the 6th. Used for the payslip header.
function payPeriod(d=new Date()){
  const uk=new Date(d.toLocaleString("en-US",{timeZone:"Europe/London"}));
  const y=uk.getMonth()<3||(uk.getMonth()===3&&uk.getDate()<6)?uk.getFullYear()-1:uk.getFullYear();
  const start=new Date(y,3,6);let month=(uk.getFullYear()-start.getFullYear())*12+uk.getMonth()-3+(uk.getDate()>=6?1:0);if(month<1)month=12;
  return`Month ${Math.min(12,month)}, ${uk.toLocaleString("en-GB",{month:"long",year:"numeric"})}`;
}
function redundancyExample(age:number,years:number,weekly:number){let w=0;for(let i=0;i<Math.min(years,redundancy.maxYears);i++){const a=age-1-i;w+=a>=41?1.5:a>=22?1:0.5}return w*Math.min(weekly,redundancy.weeklyCap)}

export default async function Home(){
  const[posts,allJobs]=await Promise.all([getPosts(),getJobs()]);const jobs=showJobs?allJobs:[];
  const bySlug=new Map(posts.map(p=>[p.slug,p]));
  const groups=questionGroups.map(g=>({...g,questions:g.questions.filter(q=>bySlug.has(q.slug)).slice(0,5)})).filter(g=>g.questions.length);
  const topicCounts=categories.map(c=>({...c,count:posts.filter(p=>c.match.includes(p.category)).length})).filter(c=>c.count>0);
  const liveHref=(h:string)=>!h.startsWith("/blog/")||bySlug.has(h.slice(6));
  const liveRoutes=routes.map(r=>({...r,steps:r.steps.filter(st=>liveHref(st.href))}));
  const liveMyths=myths.filter(m=>liveHref(m.href));
  const lastUpdated=posts.reduce((a,p)=>{const d=p.updated_at||p.published_at;return d>a?d:a},"");
  const [lead,...rest]=posts;const latest=rest.slice(0,6);
  const upcoming=newPosts.filter(p=>!isLive(p.published_at)).sort((a,b)=>a.published_at.localeCompare(b.published_at)).slice(0,4);
  const now=today();const nextIdx=changes.findIndex(c=>c.date>now);
  const takeHome=calcTakeHome(30000,5).net/12;
  return <div className="home">
    <section className="h-hero"><div className="wrap h-hero-grid">
      <div className="h-hero-copy">
        <h1>Know what you’re owed at work.</h1>
        <p className="h-lede">Plain-English guides to UK pay, employment rights, CVs and interviews, checked against GOV.UK and Acas. Start with the payslip: type in a salary and see where the money goes.</p>
        <form action="/blog" className="h-search" role="search"><input name="q" aria-label="Search guides" placeholder="Search guides, for example redundancy or tax code"/><button>Search guides</button></form>
        <p className="h-fresh">{posts.length} free guides, last updated {formatDate(lastUpdated)}. Edited by <Link href={`/author/${defaultAuthor.slug}`}>{defaultAuthor.name}</Link>.</p>
      </div>
      <HeroPayslip period={payPeriod()}/>
    </div></section>

    <section className="h-questions"><div className="wrap">
      <div className="h-head"><h2>What do you need to know?</h2><p>Real questions from UK jobseekers and employees, each answered in a full guide.</p></div>
      <div className="h-qgrid">{groups.map(g=><div key={g.title} className="h-qgroup">
        <h3><Link href={g.href}>{g.title}</Link></h3><p>{g.blurb}</p>
        <ul>{g.questions.map(q=>{const p=bySlug.get(q.slug)!;return <li key={q.slug}><Link href={`/blog/${q.slug}`}><span className="h-q">{q.q}</span><span className="h-qmeta">{readMinutes(p.content)} min read</span></Link></li>})}</ul>
      </div>)}
      <nav className="h-topics" aria-label="Browse guides by topic"><h3>Browse by topic</h3><ul>{topicCounts.map(t=><li key={t.slug}><Link href={`/category/${t.slug}`}><span>{t.label}</span><b>{t.count}</b></Link></li>)}</ul></nav>
      </div>
    </div></section>

    <section className="h-routes"><div className="wrap">
      <div className="h-head"><h2>Where are you right now?</h2><p>Pick the situation closest to yours and follow the steps in order.</p></div>
      <div className="h-route-grid">{liveRoutes.map(r=><article key={r.title} className="h-route">
        <h3>{r.title}</h3><p>{r.intro}</p>
        <ol>{r.steps.map(st=><li key={st.href}><Link href={st.href}>{st.label}</Link></li>)}</ol>
      </article>)}</div>
    </div></section>

    <section className="h-mythsec"><div className="wrap">
      <div className="h-head"><h2>Things people get wrong about work</h2><p>Common beliefs about pay and rights in Great Britain, and what the rules actually say. Tap a card to check.</p></div>
      <MythCards myths={liveMyths}/>
    </div></section>

    <section className="h-changes"><div className="wrap">
      <div className="h-head"><h2>What’s changing at work</h2><p>The rule changes that affect your pay and rights in 2026 and 2027.</p></div>
      <ol className="h-timeline">{changes.map((c,i)=><li key={c.label} className={c.date<=now?"is-past":"is-future"}>
        {i===nextIdx&&<span className="h-today">Today, {formatDate(now)}</span>}
        <time dateTime={c.date}>{formatDate(c.date)}</time>
        <Link href={c.href}><b>{c.label}</b><span>{c.detail}</span></Link>
      </li>)}</ol>
    </div></section>

    <section className="h-tools"><div className="wrap">
      <div className="h-head"><h2>Work out the numbers</h2><p>Free calculators using this year’s official rates. Nothing you type is stored.</p></div>
      <div className="h-stubs">
        <Link href="/tools/take-home-pay" className="h-stub"><span className="h-stub-name">Take-home pay</span><span className="h-stub-fig">{gbp(takeHome)}</span><span className="h-stub-eg">monthly average from £30,000, 5% net-pay pension on full salary</span><span className="h-stub-go">Try your salary</span></Link>
        <Link href="/tools/redundancy-pay" className="h-stub"><span className="h-stub-name">Redundancy pay</span><span className="h-stub-fig">{gbp(redundancyExample(45,10,600),0)}</span><span className="h-stub-eg">statutory minimum at 45, with 10 years’ service on £600 a week</span><span className="h-stub-go">Check yours</span></Link>
        <Link href="/tools/holiday-entitlement" className="h-stub"><span className="h-stub-name">Holiday entitlement</span><span className="h-stub-fig">16.8 days</span><span className="h-stub-eg">a year for someone working three days a week</span><span className="h-stub-go">Work out yours</span></Link>
      </div>
      <p className="h-tools-more">Work shifts? <Link href="/tools/shift-pay">Check your hours and gross pay</Link>. Need the figures themselves? See all <Link href="/uk-employment-rates">UK employment rates for 2026/27</Link>.</p>
    </div></section>

    <section className="h-scam"><div className="wrap h-scam-grid">
      <div className="h-scam-copy">
        <h2>Is this job real?</h2>
        <p>Fake job offers sent by WhatsApp, text and social media are one of the fastest-growing scams in the UK. Most follow the same script: easy work, high pay, then a request for money.</p>
        <p>Tick what applies to an offer you’ve received. Nothing you tick is stored or sent anywhere.</p>
        <p className="h-scam-help">If you’ve already paid, call your bank straight away or dial <b>159</b>, then report it to <b>Report Fraud</b> (formerly Action Fraud). In Scotland, call Police Scotland on <b>101</b>.</p>
      </div>
      <ScamCheck flags={scamFlags}/>
    </div></section>

    <section className="h-latest"><div className="wrap h-latest-grid">
      {lead&&<article className="h-lead"><p className="h-cat">{lead.category}</p><h2><Link href={`/blog/${lead.slug}`}>{lead.title}</Link></h2><p>{lead.excerpt}</p><p className="h-by">By {lead.author}, {formatDate(lead.published_at)}, {readMinutes(lead.content)} min read</p></article>}
      <div className="h-list"><h2 className="h-list-title">Latest guides</h2>
        <ul>{latest.map(p=><li key={p.id}><Link href={`/blog/${p.slug}`}><span>{p.title}</span><small>{p.category}, {formatDate(p.updated_at&&p.updated_at>p.published_at?p.updated_at:p.published_at)}</small></Link></li>)}</ul>
        <Link className="h-all" href="/blog">See all {posts.length} guides</Link>
        {upcoming.length>0&&<div className="h-soon"><h3>Coming next</h3><ul>{upcoming.map(p=><li key={p.slug}><time dateTime={p.published_at}>{formatDate(p.published_at)}</time><span>{p.title}</span></li>)}</ul></div>}
      </div>
    </div></section>



    {jobs.length>0&&<section className="section tint"><div className="wrap">
      <div className="section-title"><div><h2>Latest jobs</h2></div><Link href="/jobs">All jobs</Link></div>
      <div className="job-grid">{jobs.slice(0,6).map(job=><JobCard key={job.id} job={job}/>)}</div>
    </div></section>}

    <section className="h-jargon"><div className="wrap">
      <div className="h-head"><h2>Jargon buster</h2><p>The terms on payslips, contracts and forms, in plain English.</p></div>
      <dl className="h-dl">{jargon.map(j=><div key={j.term}><dt>{j.href?<Link href={j.href}>{j.term}</Link>:j.term}</dt><dd>{j.meaning}</dd></div>)}</dl>
    </div></section>

    <section className="h-editor"><div className="wrap h-editor-grid">
      <div className="h-initials" aria-hidden="true">{defaultAuthor.name.split(" ").map(x=>x[0]).join("")}</div>
      <div>
        <h2>Written and checked by a named editor</h2>
        <p>{defaultAuthor.name} writes and edits every guide. Their working life has covered software engineering, IT and digital operations management, and frontline security work, so they have written job adverts, shortlisted CVs and interviewed candidates, as well as applying for jobs and passing probation themselves.</p>
        <p>Every guide links to the official source for each rule, shows when it was last updated, and is reviewed when rates change each April. We never charge jobseekers.</p>
        <p className="h-editor-links"><Link href="/editorial-policy">How we write and check guides</Link><Link href="/about">About My Jobs Point</Link><Link href="/contact">Report a mistake</Link></p>
      </div>
    </div></section>
  </div>;
}
