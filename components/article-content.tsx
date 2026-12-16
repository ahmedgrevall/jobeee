import type{ReactNode}from"react";import{headingId}from"@/lib/utils";

// Renders "## Heading", "### Subheading", "- list" and "1. list" blocks, "> callout" blocks (which keep their
// line breaks and can mix text with "- " bullet lines), paragraphs, inline **bold** and [text](url) links.
function inline(text:string):ReactNode[]{
  const out:ReactNode[]=[];const re=/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)|\*\*([^*]+)\*\*/g;let last=0,m:RegExpExecArray|null,i=0;
  while((m=re.exec(text))){
    if(m.index>last)out.push(text.slice(last,m.index));
    if(m[3])out.push(<strong key={i++}>{m[3]}</strong>);
    else{const external=m[2].startsWith("http");out.push(<a key={i++} className="text-link" href={m[2]} {...(external?{target:"_blank",rel:"noopener noreferrer"}:{})}>{m[1]}</a>)}
    last=m.index+m[0].length;
  }
  if(last<text.length)out.push(text.slice(last));return out;
}

// Inside a callout: consecutive "- " lines become a list, other lines become a paragraph with line breaks.
function calloutPart(part:string,key:number):ReactNode[]{
  const groups:{list:boolean;lines:string[]}[]=[];
  for(const line of part.split("\n")){const list=line.startsWith("- ");const g=groups[groups.length-1];if(g&&g.list===list)g.lines.push(line);else groups.push({list,lines:[line]})}
  return groups.map((g,j)=>g.list
    ?<ul key={`${key}-${j}`}>{g.lines.map((l,k)=><li key={k}>{inline(l.slice(2))}</li>)}</ul>
    :<p key={`${key}-${j}`}>{g.lines.flatMap((l,k)=>k?[<br key={`br${k}`}/>,...inline(l)]:inline(l))}</p>);
}

export function ArticleContent({content}:{content:string}){
  return <>{content.split("\n\n").map((block,i)=>{
    if(block.startsWith("## "))return <h2 key={i} id={headingId(block.slice(3))}>{block.slice(3)}</h2>;
    if(block.startsWith("### "))return <h3 key={i}>{block.slice(4)}</h3>;
    if(block.startsWith("- "))return <ul key={i}>{block.split("\n").map((li,j)=><li key={j}>{inline(li.replace(/^- /,""))}</li>)}</ul>;
    if(/^\d+\. /.test(block))return <ol key={i}>{block.split("\n").map((li,j)=><li key={j}>{inline(li.replace(/^\d+\. /,""))}</li>)}</ol>;
    if(block.startsWith(">"))return <aside key={i} className="callout">{block.split("\n").map(l=>l.replace(/^>\s?/,"")).join("\n").split(/\n\s*\n/).flatMap((part,j)=>calloutPart(part,j))}</aside>;
    return <p key={i}>{inline(block)}</p>;
  })}</>;
}
