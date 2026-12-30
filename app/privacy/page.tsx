import type{Metadata}from"next";import Link from"next/link";import{InfoPage}from"@/components/info-page";import{showJobs}from"@/lib/utils";import{defaultAuthor}from"@/lib/authors";
export const metadata:Metadata={title:"Privacy policy",description:"How My Jobs Point handles personal information, cookies, analytics and advertising, and your rights under UK GDPR.",alternates:{canonical:"/privacy"}};
const A=({href,children}:{href:string;children:React.ReactNode})=><a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
export default function Page(){return <InfoPage label="Legal" title="Privacy policy." intro="How My Jobs Point handles information about visitors and people who contact us.">
<p><strong>Last updated: 30 December 2026.</strong></p>

<h2>Who we are</h2>
<p>My Jobs Point (myjobspoint.com) is a UK careers information website run by <Link className="text-link" href={`/author/${defaultAuthor.slug}`}>{defaultAuthor.name}</Link>, based in Greater Manchester, United Kingdom. They are the data controller for personal information collected through this website. Contact: <a className="text-link" href="mailto:privacy@myjobspoint.com">privacy@myjobspoint.com</a>.</p>

<h2>What information we collect</h2>
<ul>
<li><strong>If you email us:</strong> your name, email address and anything you include in your message.</li>
<li><strong>When you visit the site:</strong> our hosting provider automatically processes technical information such as your IP address, browser type and the pages requested. This is needed to deliver the website and protect it from abuse.</li>
<li><strong>Analytics:</strong> anonymous, aggregated statistics about page views (see below).</li>
<li><strong>Calculators:</strong> figures you enter into our calculators are processed only in your browser. They are not sent to us or stored.</li>
</ul>
<p>We do not ask you to create an account, and we do not knowingly collect special category data. Please do not send us sensitive personal information, identity documents or CVs.</p>

<h2>How we use it and our lawful basis</h2>
<ul>
<li><strong>Answering your enquiry or correction request:</strong> legitimate interests in responding to people who contact us.</li>
<li><strong>Running, securing and improving the website:</strong> legitimate interests in operating a reliable, secure site.</li>
<li><strong>Personalised advertising cookies:</strong> your consent, where advertising is shown (see below).</li>
</ul>
<p>We do not sell personal information.</p>

<h2>Analytics</h2>
<p>We use Vercel Web Analytics to count visits and page views. It does not use cookies, does not track you across other websites and does not build profiles of individual visitors. We only see aggregated figures.</p>

<h2>Advertising</h2>
<p>We have applied to show advertising through Google AdSense to fund the site. When ads are shown, Google and its partners, as third-party vendors, use cookies and similar technologies to serve ads based on your visits to this and other websites, to measure ad performance and to prevent fraud.</p>
<p>Advertising is disabled during review. Before enabling it for UK, EEA and Swiss visitors, we will configure a Google-certified consent system for non-essential advertising cookies. You can accept, reject or change your choice at any time using the privacy settings link shown by that message. You can also manage personalised advertising at <A href="https://adssettings.google.com">Google Ads Settings</A>, and read how Google uses data at <A href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</A>. See our <Link className="text-link" href="/cookies">cookie policy</Link>.</p>

{showJobs&&<><h2>Job listings and applications</h2><p>Some vacancies are supplied by third parties such as Adzuna and Jobicy. Clicking Apply takes you to the employer or job board, whose own privacy policy applies. If you apply through an internal form on this site, your contact details and CV are sent to us by email to pass on or handle your application. These are deleted within 90 days of the vacancy closing, or sooner on request.</p></>}

<h2>Who we share information with</h2>
<p>We use trusted service providers to run the website, who process data on our behalf:</p>
<ul>
<li><strong>Vercel Inc.:</strong> website hosting, delivery and analytics.</li>
<li><strong>Google:</strong> email (if you contact us) and, when enabled, advertising through AdSense.</li>
</ul>
<p>We may also disclose information if the law requires it.</p>

<h2>International transfers</h2>
<p>Some of these providers are based in, or process data in, the United States and other countries outside the UK. Where personal data is transferred outside the UK, it is protected by appropriate safeguards, such as the UK Extension to the EU–US Data Privacy Framework or standard contractual clauses approved for UK transfers.</p>

<h2>How long we keep information</h2>
<ul>
<li><strong>Emails and enquiries:</strong> up to 12 months after our last contact with you, unless we need them longer to deal with a correction or complaint.</li>
<li><strong>Hosting and security logs:</strong> kept by our hosting provider for a short period in line with its own retention policy.</li>
<li><strong>Analytics:</strong> aggregated statistics only, with no individual visitor profiles.</li>
</ul>

<h2>Your rights under UK GDPR</h2>
<p>Under the UK General Data Protection Regulation and the Data Protection Act 2018, you have the right to:</p>
<ul>
<li>access the personal information we hold about you</li>
<li>ask us to correct inaccurate information</li>
<li>ask us to delete your information</li>
<li>ask us to restrict how we use it</li>
<li>object to processing based on legitimate interests</li>
<li>data portability, where it applies</li>
<li>withdraw consent at any time, where we rely on consent</li>
</ul>
<p>To make a request, email <a className="text-link" href="mailto:privacy@myjobspoint.com">privacy@myjobspoint.com</a>. We will respond within one month. If you are unhappy with how we handle your information, you can complain to the <A href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office (ICO)</A>.</p>

<h2>Children</h2>
<p>This website is intended for people looking for work or already in work. It is not directed at children under 13.</p>

<h2>External links</h2>
<p>Our guides link to other websites, such as GOV.UK and Acas. Their own privacy policies apply when you visit them.</p>

<h2>Changes to this policy</h2>
<p>We will update this page if the way we handle information changes, and show the date of the latest update at the top.</p>
</InfoPage>}
