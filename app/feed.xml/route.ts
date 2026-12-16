import{getPosts}from"@/lib/data";import{siteUrl}from"@/lib/utils";
export const revalidate=3600;
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
// RSS feed so readers, newsletters and aggregators can follow new guides.
export async function GET(){
  const posts=(await getPosts()).slice(0,30);
  const items=posts.map(p=>`<item><title>${esc(p.title)}</title><link>${siteUrl(`/blog/${p.slug}`)}</link><guid isPermaLink="true">${siteUrl(`/blog/${p.slug}`)}</guid><pubDate>${new Date(p.published_at).toUTCString()}</pubDate><category>${esc(p.category)}</category><dc:creator>${esc(p.author)}</dc:creator><description>${esc(p.excerpt)}</description></item>`).join("");
  const xml=`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>My Jobs Point</title><link>${siteUrl()}</link><atom:link href="${siteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/><description>Plain-English UK career guides: CVs, interviews, pay and your rights at work.</description><language>en-GB</language>${items}</channel></rss>`;
  return new Response(xml,{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
