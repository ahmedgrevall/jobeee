// Homepage content. Questions link to real guides; any guide that is not live yet is hidden automatically.
export type Question={q:string;slug:string};
export type QuestionGroup={title:string;blurb:string;href:string;questions:Question[]};

export const questionGroups:QuestionGroup[]=[
  {title:"Getting the job",blurb:"CVs, cover letters and interviews that work in the UK.",href:"/category/career-advice",questions:[
    {q:"What should a UK CV look like?",slug:"write-a-uk-cv"},
    {q:"How do I explain a gap in my CV?",slug:"explain-a-cv-gap-uk"},
    {q:"What goes on a CV when I have no experience?",slug:"cv-with-no-experience-uk"},
    {q:"What will they ask me at interview?",slug:"uk-job-interview-questions"},
    {q:"How do I answer “tell me about a time when…”?",slug:"star-interview-method"},
    {q:"What should I ask at the end of an interview?",slug:"questions-to-ask-at-end-of-interview"},
    {q:"Is a cover letter still worth writing?",slug:"cover-letter-that-adds-value"},
  ]},
  {title:"Pay and money",blurb:"Payslips, tax codes, the minimum wage and offers.",href:"/category/salary-offers",questions:[
    {q:"Am I being paid at least the minimum wage?",slug:"minimum-wage-2026-2027-uk"},
    {q:"What does my tax code mean?",slug:"understanding-uk-tax-codes"},
    {q:"How do I check my payslip is right?",slug:"how-to-read-a-uk-payslip"},
    {q:"How much of my overtime do I actually keep?",slug:"payslip-worked-examples-2026-27"},
    {q:"Can I negotiate a job offer without losing it?",slug:"negotiate-a-job-offer-uk"},
  ]},
  {title:"Your rights at work",blurb:"What the law says, and what to do when it goes wrong.",href:"/category/workplace-rights",questions:[
    {q:"Can I be let go during probation?",slug:"probation-periods-uk"},
    {q:"Do I get sick pay from the first day?",slug:"statutory-sick-pay-2026-uk"},
    {q:"How much paid holiday am I entitled to?",slug:"holiday-entitlement-uk"},
    {q:"What am I owed if I’m made redundant?",slug:"redundancy-rights-uk"},
    {q:"Am I an employee, a worker or self-employed?",slug:"employee-worker-self-employed-uk"},
    {q:"Can I ask to work different hours or from home?",slug:"flexible-working-requests-uk"},
    {q:"What rights do I have on a zero-hours contract?",slug:"zero-hours-contracts-uk"},
  ]},
  {title:"Searching safely",blurb:"Agencies, checks and how to avoid fake jobs.",href:"/category/jobseeker-safety",questions:[
    {q:"Is this job advert a scam?",slug:"spot-a-fake-job-advert"},
    {q:"Someone offered me a job on WhatsApp. Is it real?",slug:"recruitment-scams-whatsapp-task-scams"},
    {q:"What will an employer check before I start?",slug:"references-and-background-checks-uk"},
    {q:"Can a recruitment agency charge me a fee?",slug:"recruitment-agencies-uk-rights"},
    {q:"Do I have to tell an employer I’m disabled?",slug:"disability-and-job-hunting-uk"},
  ]},
  {title:"Starting out or starting over",blurb:"Graduates, apprenticeships and career changes.",href:"/category/career-change",questions:[
    {q:"Can I start an apprenticeship as an adult?",slug:"adult-apprenticeships-uk"},
    {q:"How do I get an SIA licence and a security job?",slug:"sia-licence-first-security-job-uk"},
    {q:"How do I change career in my 40s?",slug:"career-change-at-40-uk"},
    {q:"What actually matters for a first graduate job?",slug:"first-job-after-university-uk"},
    {q:"How do I prove skills from a different industry?",slug:"transferable-skills-career-change"},
  ]},
];

// Dated changes to UK employment rules. Each date is verified against GOV.UK or the legislation.
export const changes:{date:string;label:string;detail:string;href:string}[]=[
  {date:"2026-04-01",label:"National Living Wage rises to £12.71",detail:"For workers aged 21 and over. The apprentice rate rises to £8.00.",href:"/blog/minimum-wage-2026-2027-uk"},
  {date:"2026-04-06",label:"Sick pay from day one",detail:"Statutory Sick Pay is paid from the first day off, with no minimum earnings.",href:"/blog/statutory-sick-pay-2026-uk"},
  {date:"2026-04-06",label:"Redundancy pay cap rises to £751 a week",detail:"Maximum statutory redundancy pay is now £22,530.",href:"/blog/redundancy-rights-uk"},
  {date:"2027-01-01",label:"Unfair dismissal after six months",detail:"The government says the qualifying period falls from two years to six months.",href:"/blog/probation-periods-uk"},
  {date:"2027-04-01",label:"National Living Wage rises to £13.21",detail:"Confirmed rates for April 2027 rise by 3.9% across all age bands.",href:"/blog/minimum-wage-2026-2027-uk"},
];

// Situation routes: genuine step-by-step sequences. Steps to guides that are not live yet are hidden.
export type Step={label:string;href:string};
export const routes:{title:string;intro:string;steps:Step[]}[]=[
  {title:"I’ve been told I’m at risk of redundancy",intro:"Check the process is fair and that you get everything you’re owed.",steps:[
    {label:"Learn how consultation and selection should work",href:"/blog/redundancy-rights-uk"},
    {label:"Work out your statutory redundancy pay",href:"/tools/redundancy-pay"},
    {label:"Check the notice you’re entitled to",href:"/blog/notice-periods-explained-uk"},
    {label:"Get paid for holiday you haven’t taken",href:"/blog/holiday-entitlement-uk"},
    {label:"Update your CV and explain the gap",href:"/blog/explain-a-cv-gap-uk"},
  ]},
  {title:"I’m starting a new job",intro:"What happens before day one, and what to check in your first month.",steps:[
    {label:"Prepare for right to work checks",href:"/blog/right-to-work-checks-uk"},
    {label:"Understand references and background checks",href:"/blog/references-and-background-checks-uk"},
    {label:"Know your rights during probation",href:"/blog/probation-periods-uk"},
    {label:"Check your first payslip and tax code",href:"/blog/how-to-read-a-uk-payslip"},
  ]},
  {title:"I think I’m being underpaid",intro:"Work out what you should be getting, then what to do about it.",steps:[
    {label:"Check your hourly rate against the minimum wage",href:"/blog/minimum-wage-2026-2027-uk"},
    {label:"Make sure your tax code is right",href:"/blog/understanding-uk-tax-codes"},
    {label:"Compare your payslip with our calculator",href:"/tools/take-home-pay"},
    {label:"Check whether you’re an employee or a worker",href:"/blog/employee-worker-self-employed-uk"},
  ]},
  {title:"I’m looking for my first job",intro:"From a blank page to your first interview.",steps:[
    {label:"Write a CV with little or no experience",href:"/blog/cv-with-no-experience-uk"},
    {label:"Learn what a UK CV should look like",href:"/blog/write-a-uk-cv"},
    {label:"Spot fake adverts before you apply",href:"/blog/spot-a-fake-job-advert"},
    {label:"Prepare for common interview questions",href:"/blog/uk-job-interview-questions"},
  ]},
];

// Common misunderstandings, each with the correct position in Great Britain and a link to the full guide.
export const myths:{myth:string;fact:string;href:string}[]=[
  {myth:"Overtime is taxed at a higher rate.",fact:"Overtime is taxed at your normal rate. It only feels higher because the extra tax and National Insurance land in one payslip.",href:"/blog/how-to-read-a-uk-payslip"},
  {myth:"You don’t get sick pay for the first three days.",fact:"Not any more. Since 6 April 2026, Statutory Sick Pay is paid from the first day off, and there is no minimum earnings level.",href:"/blog/statutory-sick-pay-2026-uk"},
  {myth:"Zero-hours workers don’t get paid holiday.",fact:"They do. Workers with irregular hours build up holiday at 12.07% of the hours they work.",href:"/blog/zero-hours-contracts-uk"},
  {myth:"Your employer has to give you bank holidays off.",fact:"There is no legal right to bank holidays off. Employers can count them as part of your 5.6 weeks’ holiday.",href:"/blog/holiday-entitlement-uk"},
  {myth:"You need six months in a job before asking for flexible working.",fact:"Employees can make a statutory flexible working request from their first day, and two requests in any 12 months.",href:"/blog/flexible-working-requests-uk"},
  {myth:"A recruitment agency can charge you to find you work.",fact:"In most cases agencies cannot charge work-seekers a fee for finding them work. Paying for a job is a common scam warning sign.",href:"/blog/recruitment-agencies-uk-rights"},
  {myth:"A UK CV should include a photo and your date of birth.",fact:"UK employers don’t expect either, and leaving them out helps you avoid bias. Name, contact details and evidence of skills matter more.",href:"/blog/write-a-uk-cv"},
  {myth:"You can be dismissed for any reason before two years.",fact:"Dismissal for reasons such as pregnancy, whistleblowing or asking for the minimum wage is unlawful from day one. The government says the two-year rule falls to six months from 1 January 2027.",href:"/blog/probation-periods-uk"},
];

// Red flags for the interactive scam check, based on Report Fraud and NCSC advice.
export const scamFlags=[
  "They contacted me first on WhatsApp, Telegram or text, and I didn’t apply",
  "The pay is very high for simple tasks, like rating products or liking videos",
  "I was offered the job without a proper interview",
  "I’ve been asked to pay for training, a DBS check, equipment or a visa",
  "They want a deposit, cryptocurrency or gift cards to “unlock” earnings",
  "They asked for my bank details or passport before any interview",
  "The recruiter uses a personal email or number, not the company’s",
  "I’m being rushed to decide or told to keep it secret",
];

// Plain-English definitions of terms jobseekers and employees meet on payslips and forms.
export const jargon:{term:string;meaning:string;href?:string}[]=[
  {term:"1257L",meaning:"The most common tax code. It gives you £12,570 of tax-free pay a year.",href:"/blog/understanding-uk-tax-codes"},
  {term:"P45",meaning:"A form from your employer when you leave, showing your pay and tax so far that tax year. Give it to your next employer."},
  {term:"P60",meaning:"Your end-of-year summary of pay and tax, from each employer you work for on 5 April. You should get it by 31 May."},
  {term:"PAYE",meaning:"Pay As You Earn: the system employers use to take income tax and National Insurance from your wages.",href:"/blog/how-to-read-a-uk-payslip"},
  {term:"National Insurance",meaning:"Contributions taken from pay above a threshold, which build your right to the State Pension and some benefits."},
  {term:"SSP",meaning:"Statutory Sick Pay: the legal minimum sick pay for employees, now paid from the first day off.",href:"/blog/statutory-sick-pay-2026-uk"},
  {term:"Share code",meaning:"A code from the Home Office that lets an employer check your right to work online.",href:"/blog/right-to-work-checks-uk"},
  {term:"Fit note",meaning:"A note from a doctor or other healthcare professional saying whether you are fit for work, needed after seven days off sick."},
  {term:"Probation",meaning:"A trial period at the start of a job, usually three or six months, set by your contract.",href:"/blog/probation-periods-uk"},
  {term:"Acas",meaning:"The free, impartial service for employment advice and settling disputes between workers and employers."},
  {term:"Qualifying earnings",meaning:"The band of pay that minimum workplace pension contributions are usually worked out on.",href:"/blog/payslip-worked-examples-2026-27"},
  {term:"Settlement agreement",meaning:"A legal agreement where you get a payment in return for giving up the right to bring certain claims. You must get independent legal advice first."},
];
