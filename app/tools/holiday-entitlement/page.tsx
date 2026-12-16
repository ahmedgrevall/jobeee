import type{Metadata}from"next";import Link from"next/link";import{InfoPage}from"@/components/info-page";import{HolidayCalculator}from"@/components/calculators";import{holiday,ratesReviewed}from"@/lib/rates";import{formatDate}from"@/lib/utils";
export const metadata:Metadata={title:"Holiday entitlement calculator (UK)",description:"Work out your statutory annual leave for full-time, part-time and part-year work in the UK.",alternates:{canonical:"/tools/holiday-entitlement"}};
export default function Page(){return <InfoPage label="Free tool" title="Holiday entitlement calculator." intro={`Find your minimum paid holiday under UK law, including for part-time work or starting part-way through the year. Last checked ${formatDate(ratesReviewed)}.`}>
<HolidayCalculator/>
<h2>The basic rule</h2>
<p>Almost all workers in the UK, including part-time and agency workers, are entitled to <strong>{holiday.weeks} weeks’ paid holiday</strong> a year. For someone working five days a week, that is 28 days. The statutory entitlement is capped at {holiday.capDays} days, so someone working six days a week still gets 28. Employers can include the eight usual bank holidays in this total.</p>
<h2>Part-time work</h2>
<p>Part-time workers get the same 5.6 weeks, worked out on the days they normally work. Someone working three days a week gets 3 × 5.6 = 16.8 days. Employers can round up but not down.</p>
<h2>Starting or leaving part-way through the year</h2>
<p>If you start or leave during your holiday year, you build up a proportion of your entitlement. When you leave, you should be paid for holiday you have built up but not taken. If you have taken more than you built up, your contract may allow your employer to deduct the difference from your final pay.</p>
<h2>Irregular hours and part-year workers</h2>
<p>For holiday years starting on or after 1 April 2024, people with irregular hours or who work only part of the year build up holiday at 12.07% of the hours they work in each pay period. Our guide to <Link className="text-link" href="/blog/holiday-entitlement-uk">holiday entitlement</Link> explains how this works, including rolled-up holiday pay.</p>
<h2>Holiday pay</h2>
<p>You should be paid your normal pay while on holiday. For at least the first four weeks, regular overtime, commission and some allowances should be included in holiday pay.</p>
<h2>Sources</h2><ul><li><a className="text-link" href={holiday.source} target="_blank" rel="noopener noreferrer">GOV.UK: Holiday entitlement</a></li><li><a className="text-link" href="https://www.gov.uk/calculate-your-holiday-entitlement" target="_blank" rel="noopener noreferrer">GOV.UK: Calculate holiday entitlement</a></li><li><a className="text-link" href="https://www.acas.org.uk/" target="_blank" rel="noopener noreferrer">Acas: free employment advice</a></li></ul>
<p className="sources-note">General information. Your contract may give you more than the statutory minimum.</p>
</InfoPage>}
