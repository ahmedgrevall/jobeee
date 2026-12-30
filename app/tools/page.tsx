import type{Metadata}from"next";import Link from"next/link";import{InfoPage}from"@/components/info-page";
export const metadata:Metadata={title:"Free UK pay and employment calculators",description:"Free calculators for UK take-home pay, statutory redundancy pay and holiday entitlement, kept up to date with each April's rates.",alternates:{canonical:"/tools"}};
const tools=[
  {href:"/tools/take-home-pay",title:"Take-home pay calculator",text:"Salary after income tax, National Insurance and pension for 2026/27."},
  {href:"/tools/redundancy-pay",title:"Redundancy pay calculator",text:"Your statutory minimum, using the April 2026 weekly cap."},
  {href:"/tools/holiday-entitlement",title:"Holiday entitlement calculator",text:"Paid leave for full-time, part-time and part-year work."},
  {href:"/tools/shift-pay",title:"Shift pay checker",text:"Compare rota hours, breaks and overtime with your gross payslip."},
  {href:"/uk-employment-rates",title:"UK employment rates 2026/27",text:"Minimum wage, sick pay, redundancy limits and tax thresholds on one page."}
];
export default function Page(){return <InfoPage label="Free tools" title="Calculators for working life." intro="Quick, free tools for the numbers that matter at work. No sign-up and no data stored: everything is calculated in your browser.">
<div className="tool-grid">{tools.map(t=><Link key={t.href} href={t.href}><strong>{t.title} →</strong><span>{t.text}</span></Link>)}</div>
<h2>How we keep them accurate</h2><p>All of our calculators read from a single table of official rates, which we review every April when pay rates and employment limits change, and whenever new legislation comes into force. Each tool shows the date its rates were last checked and links to the GOV.UK source.</p>
<h2>Suggest a tool</h2><p>Is there a calculation you keep doing by hand? <Link className="text-link" href="/contact">Tell us</Link> and we may build it.</p>
</InfoPage>}
