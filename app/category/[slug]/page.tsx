import type{Metadata}from"next";import Link from"next/link";import{notFound}from"next/navigation";import{PostCard}from"@/components/cards";import{getPosts}from"@/lib/data";import{categories}from"@/lib/utils";

export const revalidate=3600;

// "career-advice" is a broader hub used in the main navigation.
const hub={slug:"career-advice",label:"Career Advice",match:["CV & Applications","Interviews","Graduate Careers","Job Search","Career Change"],intro:"Guides on CVs, interviews, job searching and changing direction, written for UK jobseekers."};
const find=(slug:string)=>slug===hub.slug?hub:categories.find(c=>c.slug===slug);

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const c=find(slug);return c?{title:`${c.label} guides`,description:c.intro,alternates:{canonical:`/category/${slug}`}}:{title:"Category not found"}}

export default async function Category({params}:{params:Promise<{slug:string}>}){
  const{slug}=await params;const c=find(slug);if(!c)notFound();
  const posts=(await getPosts()).filter(p=>c.match.includes(p.category));
  return <><section className="page-head"><div className="wrap"><span className="eyebrow">Topic</span><h1>{c.label}</h1><p>{c.intro}</p></div></section>
  <section className="section"><div className="wrap">
    <div className="result-count">{posts.length} {posts.length===1?"guide":"guides"}</div>
    {posts.length?<div className="post-grid">{posts.map((p,i)=><PostCard key={p.id} post={p} index={i}/>)}</div>:<p>New guides on this topic are on the way. In the meantime, <Link className="text-link" href="/blog">browse all guides</Link>.</p>}
  </div></section></>}
