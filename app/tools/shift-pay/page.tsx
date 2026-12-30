import type {Metadata} from "next";
import Link from "next/link";
import {InfoPage} from "@/components/info-page";
import {ShiftPayCalculator} from "@/components/shift-pay-calculator";
export const metadata:Metadata={title:"UK shift pay checker: hours, breaks and overtime",description:"Compare agreed hourly wages with your gross payslip using shift hours, unpaid breaks and overtime. No sign-up or uploaded payslip.",alternates:{canonical:"/tools/shift-pay"}};
export default function Page(){return <InfoPage label="Free tool" title="Shift pay checker." intro="Calculate the gross wages you would expect from your rota, then compare the result with your payslip. Your numbers stay in your browser.">
<ShiftPayCalculator/>
<h2>Try an example</h2><p>Five eight-hour shifts with 30 minutes of unpaid break each give 37.5 paid hours. At £13 an hour, basic wages are £487.50. Four extra overtime hours at time and a half add £78, giving £565.50 gross. Enter only hours belonging to that pay period.</p>
<h2>What to check if the figures differ</h2><ol><li>Compare your time records, the pay-period dates and the contracted hourly rate.</li><li>Check which breaks were unpaid and whether you were actually free from work.</li><li>Check your contract or overtime agreement; there is no universal time-and-a-half rule.</li><li>Compare basic and overtime gross wages, excluding separately paid allowances, tax, NI and pension.</li><li>Ask payroll for a written breakdown before assuming there has been an unlawful deduction.</li></ol>
<p>For different shifts, calculate each group of identical shifts separately and add the expected gross amounts. This tool is not a minimum wage compliance test; eligible working time, pay deductions, age, apprenticeship status and pay reference periods can all matter. For deductions, use our <Link className="text-link" href="/tools/take-home-pay">take-home pay calculator</Link> and <Link className="text-link" href="/blog/how-to-read-a-uk-payslip">payslip guide</Link>.</p>
<h2>Official guidance</h2><ul><li><a href="https://www.gov.uk/overtime-your-rights" className="text-link">GOV.UK: overtime rights</a></li><li><a href="https://www.gov.uk/rest-breaks-work" className="text-link">GOV.UK: rest breaks at work</a></li><li><a href="https://www.gov.uk/payslips" className="text-link">GOV.UK: payslips</a></li><li><a href="https://www.gov.uk/national-minimum-wage-rates" className="text-link">GOV.UK: minimum wage rates</a></li></ul>
<p className="sources-note">General information, not legal or tax advice. Last checked 30 December 2026.</p>
</InfoPage>}
