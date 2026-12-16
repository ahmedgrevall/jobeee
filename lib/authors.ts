// Named authors. Every guide credits a named editor so readers (and reviewers) can see who is accountable for it.
export type Author={slug:string;name:string;role:string;bio:string[];sameAs:string[]};

export const authors:Author[]=[
  {
    slug:"ma-grewall",
    name:"M.A Grewall",
    role:"Founder and editor",
    bio:[
      "M.A Grewall founded My Jobs Point and writes and edits its guides. Based in Greater Manchester, with a postgraduate degree in Artificial Intelligence.",
      "Their working life has covered software engineering, IT and digital operations management, and frontline security work, so they have sat on both sides of the hiring table: writing job adverts, shortlisting CVs and interviewing, as well as applying, onboarding and passing probation themselves.",
      "Every rule in a guide is checked against primary sources such as GOV.UK, Acas, HMRC and legislation.gov.uk, and articles are updated when rates or laws change."
    ],
    sameAs:[]
  }
];

export const defaultAuthor=authors[0];
// Older guides were credited to a previous byline; map them to the current editor.
const formerNames=["My Jobs Point Editorial","Ahmed Fayyaz"];
export const getAuthor=(nameOrSlug:string)=>authors.find(a=>a.name===nameOrSlug||a.slug===nameOrSlug)||(formerNames.includes(nameOrSlug)?defaultAuthor:null);
export const isFormerName=(name:string)=>formerNames.includes(name);
