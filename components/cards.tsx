import Link from"next/link";
import type{Job,Post}from"@/lib/types";
import{formatDate,readMinutes}from"@/lib/utils";

const palette=["#2b3fd6","#ff6b4a","#0e9f8e","#8a4fff","#e5a50a"];
const tone=(c:string)=>palette[[...c].reduce((a,ch)=>a+ch.charCodeAt(0),0)%palette.length];

export function PostCard({post}:{post:Post;index?:number}){
  return <article className="post-card" style={{"--c":tone(post.category)} as React.CSSProperties}>
    <span className="tag">{post.category}</span>
    <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
    <p>{post.excerpt}</p>
    <div className="meta"><time dateTime={post.published_at}>{formatDate(post.published_at)} · {readMinutes(post.content)} min read</time><Link className="arrow-link" href={`/blog/${post.slug}`}>Read →</Link></div>
  </article>;
}

export function JobCard({job}:{job:Job}){
  return <article className="job-card">
    <div className="job-top">
      <div className="avatar" aria-hidden="true">{job.company.split(/\s+/).map(x=>x[0]).slice(0,2).join("")}</div>
      <div><span className="job-category">{job.category}</span><h3><Link href={`/jobs/${job.slug}`}>{job.title}</Link></h3><p>{job.company} · {job.location}</p></div>
      <Link href={`/jobs/${job.slug}`} className="circle-link" aria-label={`View ${job.title}`}>→</Link>
    </div>
    <p className="job-summary">{job.summary}</p>
    <div className="job-tags"><span>{job.workplace_type}</span><span>{job.employment_type}</span></div>
    <div className="job-bottom"><strong>{job.salary}</strong>{job.demo&&<b>Preview</b>}</div>
  </article>;
}
