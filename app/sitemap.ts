import type {MetadataRoute} from "next";
import {getJobs,getPosts} from "@/lib/data";
import {siteUrl,showJobs,categories} from "@/lib/utils";
import {authors} from "@/lib/authors";
// Scheduled articles become available on their UK publication date, not the last build date.
export const dynamic="force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const posts=await getPosts();
  const jobs=showJobs?await getJobs():[];
  const fixed=["","/blog",...(showJobs?["/jobs"]:[]),"/about","/contact","/privacy","/cookies","/terms","/editorial-policy","/tools","/tools/take-home-pay","/tools/redundancy-pay","/tools/holiday-entitlement","/tools/shift-pay","/uk-employment-rates","/category/career-advice",...categories.filter(c=>posts.some(p=>c.match.includes(p.category))).map(c=>`/category/${c.slug}`),...authors.map(a=>`/author/${a.slug}`)].map(path=>({url:siteUrl(path),changeFrequency:"weekly" as const}));
  const entries=[...fixed,...posts.map(p=>({url:siteUrl(`/blog/${p.slug}`),lastModified:new Date(p.updated_at||p.published_at),changeFrequency:"monthly" as const})),...jobs.filter(j=>!j.demo&&!j.source).map(j=>({url:siteUrl(`/jobs/${j.slug}`),lastModified:new Date(j.published_at)}))];
  return [...new Map(entries.map(e=>[e.url,e])).values()];
}
