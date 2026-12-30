import type{Metadata}from"next";import Link from"next/link";import{notFound}from"next/navigation";import{AdSlot}from"@/components/ad-slot";import{ArticleContent}from"@/components/article-content";import{PostCard}from"@/components/cards";import{getPost,getPosts}from"@/lib/data";import{formatDate,siteUrl,headingId,headings,readMinutes,showJobs,categorySlug,categories}from"@/lib/utils";import{ReadingProgress}from"@/components/reading-progress";import{getAuthor}from"@/lib/authors";

export const revalidate=3600;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const p=await getPost(slug);return p?{title:p.title,description:p.excerpt,authors:[{name:p.author}],alternates:{canonical:`/blog/${slug}`},openGraph:{type:"article",title:p.title,description:p.excerpt,url:`/blog/${slug}`,publishedTime:p.published_at,modifiedTime:p.updated_at||p.published_at,authors:[p.author]}}:{title:"Article not found"}}

export default async function Article({params}:{params:Promise<{slug:string}>}){
  const{slug}=await params;const[p,all]=await Promise.all([getPost(slug),getPosts()]);if(!p)notFound();
  const author=getAuthor(p.author);
  const catSlug=categorySlug(p.category);const catLabel=categories.find(c=>c.slug===catSlug)?.label||p.category;
  const related=[...all.filter(x=>x.id!==p.id&&x.category===p.category),...all.filter(x=>x.id!==p.id&&x.category!==p.category)].slice(0,3);
  const updated=p.updated_at&&p.updated_at>p.published_at?p.updated_at:null;
  const schema={"@context":"https://schema.org","@type":"Article",headline:p.title,description:p.excerpt,datePublished:p.published_at,dateModified:updated||p.published_at,inLanguage:"en-GB",articleSection:p.category,wordCount:p.content.split(/\s+/).length,author:author?{"@type":"Person",name:author.name,url:siteUrl(`/author/${author.slug}`),sameAs:author.sameAs}:{"@type":"Organization",name:p.author},publisher:{"@type":"Organization",name:"My Jobs Point",url:siteUrl()},mainEntityOfPage:siteUrl(`/blog/${p.slug}`)};
  return <><ReadingProgress/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <article><header className="article-head"><div className="wrap article-head-grid"><div>
    <Link href="/blog" className="back">← All guides</Link><span className="eyebrow">{p.category}</span><h1>{p.title}</h1><p>{p.excerpt}</p>
    <div className="byline"><span>By {author?<Link href={`/author/${author.slug}`}>{author.name}</Link>:p.author}</span><time dateTime={p.published_at}>Published {formatDate(p.published_at)}</time>{updated&&<time dateTime={updated}>Updated {formatDate(updated)}</time>}<span>{readMinutes(p.content)} min read</span></div>
  </div><div className="article-mark" aria-hidden="true">{p.category.split(" ")[0]}</div></div></header>
  <div className="wrap article-layout"><div className="article-body"><ArticleContent content={p.content}/>
    <div className="share"><strong>Share this guide:</strong><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(siteUrl(`/blog/${p.slug}`))}`} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${siteUrl(`/blog/${p.slug}`)}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl(`/blog/${p.slug}`))}`} target="_blank" rel="noopener noreferrer">Facebook</a><a href={`mailto:?subject=${encodeURIComponent(p.title)}&body=${encodeURIComponent(siteUrl(`/blog/${p.slug}`))}`}>Email</a></div>
    {author&&<div className="author-box"><div className="avatar-lg" aria-hidden="true">{author.name.split(" ").map(x=>x[0]).join("")}</div><div><strong><Link href={`/author/${author.slug}`}>{author.name}</Link></strong><span>{author.role}, My Jobs Point</span><p>{author.bio[0]}</p></div></div>}
    <div className="editor-note"><strong>How this guide was checked</strong><p>Rules, rates and deadlines in this guide were checked against the official sources listed above. Employment law and pay rates change, usually in April, so always confirm the current position on GOV.UK or with Acas before acting. Spotted something out of date? <Link className="text-link" href="/contact">Tell us</Link> and we will correct it. Read our <Link className="text-link" href="/editorial-policy">editorial policy</Link>.</p></div>
  </div>
  <aside className="article-side">{p.content.trim().split(/\s+/).length>=500&&<AdSlot key={p.slug}/>}{headings(p.content).length>2&&<nav className="toc" aria-label="In this article"><strong>In this article</strong><ul>{headings(p.content).map(h=><li key={h}><a href={`#${headingId(h)}`}>{h}</a></li>)}</ul></nav>}
    {showJobs?<><h3>Find work</h3><p>Put the advice into action with current opportunities.</p><Link className="pill dark" href="/jobs">Browse jobs ↗</Link></>:<><h3>More on {catLabel}</h3><p>Read our other guides on this topic.</p><Link className="pill dark" href={`/category/${catSlug}`}>{catLabel} guides →</Link></>}
  </aside></div></article>
  <section className="section related"><div className="wrap"><div className="section-title"><h2>Keep reading.</h2></div><div className="post-grid">{related.map((x,i)=><PostCard key={x.id} post={x} index={i+1}/>)}</div></div></section></>}
