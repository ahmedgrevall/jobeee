import type{Metadata}from"next";import{notFound}from"next/navigation";import{PostCard}from"@/components/cards";import{getPosts}from"@/lib/data";import{authors,getAuthor}from"@/lib/authors";import{siteUrl}from"@/lib/utils";

export const revalidate=3600;
export const generateStaticParams=()=>authors.map(a=>({slug:a.slug}));

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const a=getAuthor(slug);return a?{title:`${a.name}, ${a.role}`,description:a.bio[0],alternates:{canonical:`/author/${a.slug}`}}:{title:"Author not found"}}

export default async function AuthorPage({params}:{params:Promise<{slug:string}>}){
  const{slug}=await params;const a=getAuthor(slug);if(!a)notFound();
  const posts=(await getPosts()).filter(p=>p.author===a.name);
  const schema={"@context":"https://schema.org","@type":"ProfilePage",mainEntity:{"@type":"Person",name:a.name,jobTitle:a.role,worksFor:{"@type":"Organization",name:"My Jobs Point",url:siteUrl()},url:siteUrl(`/author/${a.slug}`),sameAs:a.sameAs}};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <section className="page-head"><div className="wrap"><span className="eyebrow">{a.role}</span><h1>{a.name}</h1>{a.bio.map(b=><p key={b} style={{marginBottom:12}}>{b}</p>)}{a.sameAs.map(u=><p key={u}><a className="text-link" href={u} rel="me noopener noreferrer" target="_blank">LinkedIn profile ↗</a></p>)}</div></section>
  <section className="section"><div className="wrap"><div className="result-count">{posts.length} guides by {a.name}</div><div className="post-grid">{posts.map((p,i)=><PostCard key={p.id} post={p} index={i}/>)}</div></div></section></>}
