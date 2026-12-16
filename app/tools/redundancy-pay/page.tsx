import type{Metadata}from"next";import Link from"next/link";import{InfoPage}from"@/components/info-page";import{RedundancyCalculator}from"@/components/calculators";import{redundancy,gbp,ratesReviewed}from"@/lib/rates";import{formatDate}from"@/lib/utils";
export const metadata:Metadata={title:"Statutory redundancy pay calculator (UK)",description:"Calculate your minimum statutory redundancy pay from your age, years of service and weekly pay, using the April 2026 limits.",alternates:{canonical:"/tools/redundancy-pay"}};
export default function Page(){return <InfoPage label="Free tool" title="Redundancy pay calculator." intro={`Work out the minimum redundancy pay the law says you are owed. Uses the limits in force since 6 April 2026. Last checked ${formatDate(ratesReviewed)}.`}>
<RedundancyCalculator/>
<h2>Who gets statutory redundancy pay</h2>
<p>You are normally entitled to statutory redundancy pay if you are an <strong>employee</strong> and have worked for your employer continuously for at least <strong>{redundancy.minYears} years</strong>. Workers, agency workers and the self-employed do not usually qualify. You can lose the right if you unreasonably turn down suitable alternative work your employer offers.</p>
<h2>How it is worked out</h2>
<p>The law counts back from the date your employment ends, one full year at a time, up to a maximum of {redundancy.maxYears} years. For each year you get:</p>
<ul><li>half a week’s pay for each full year you were under 22</li><li>one week’s pay for each full year you were 22 or older, but under 41</li><li>one and a half weeks’ pay for each full year you were 41 or older</li></ul>
<p>A week’s pay is your normal gross weekly pay, capped at <strong>{gbp(redundancy.weeklyCap,0)}</strong> for redundancies on or after 6 April 2026. That makes the maximum statutory payment <strong>{gbp(redundancy.maxPayment,0)}</strong>.</p>
<h2>Worked example</h2>
<p>Sam is 45, has worked for the same employer for 10 full years and earns £800 a week. Sam’s weekly pay is capped at {gbp(redundancy.weeklyCap,0)}. Of the last 10 years, Sam was 41 or older for about 4, which gives 6 weeks, and 22 to 40 for 6, which gives 6 weeks. That is 12 weeks × {gbp(redundancy.weeklyCap,0)} = {gbp(12*redundancy.weeklyCap,0)}.</p>
<h2>Things the calculator does not cover</h2>
<ul><li><strong>Enhanced or contractual redundancy pay.</strong> Many employers pay more than the minimum, so check your contract and staff handbook.</li><li><strong>Notice pay and holiday pay.</strong> These are owed separately on top of redundancy pay.</li><li><strong>Tax.</strong> Redundancy pay, statutory and contractual together, is usually tax-free up to £30,000. Notice pay and holiday pay are taxed as normal.</li><li><strong>Northern Ireland,</strong> which has a different weekly cap.</li></ul>
<p>For the full process, including consultation and selection, read our guide to <Link className="text-link" href="/blog/redundancy-rights-uk">redundancy rights in the UK</Link>.</p>
<h2>Sources</h2><ul><li><a className="text-link" href={redundancy.source} target="_blank" rel="noopener noreferrer">GOV.UK: Redundancy pay</a></li><li><a className="text-link" href="https://www.legislation.gov.uk/uksi/2026/310/made" target="_blank" rel="noopener noreferrer">The Employment Rights (Increase of Limits) Order 2026</a></li></ul>
<p className="sources-note">General information, not legal advice. If you think your redundancy is unfair, contact Acas promptly, because tribunal time limits are short.</p>
</InfoPage>}
