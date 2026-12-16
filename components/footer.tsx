import Link from"next/link";import{showJobs}from"@/lib/utils";import{LogoMark,LogoText}from"@/components/logo";
export function Footer(){
  return <footer className="footer">
    <div className="wrap footer-lead"><h2>Plain-English guidance for every stage of work.</h2><Link href={showJobs?"/jobs":"/blog"}>{showJobs?"Browse current jobs →":"Read the latest guides →"}</Link></div>
    <div className="wrap footer-grid">
      <div><div className="logo logo-light"><LogoMark/><LogoText/></div><p>Practical UK career guidance in plain English: CVs, interviews, pay and your rights at work.</p></div>
      <div><strong>Explore</strong><Link href="/blog">Articles</Link>{showJobs&&<Link href="/jobs">Jobs</Link>}<Link href="/category/cv-applications">CV guidance</Link><Link href="/category/interviews">Interviews</Link><Link href="/tools">Free calculators</Link><Link href="/uk-employment-rates">UK rates 2026/27</Link><Link href="/feed.xml">RSS feed</Link></div>
      <div><strong>Trust</strong><Link href="/about">About</Link><Link href="/author/ma-grewall">Our editor</Link><Link href="/editorial-policy">Editorial policy</Link><Link href="/contact">Contact</Link></div>
      <div><strong>Legal</strong><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link><Link href="/terms">Terms</Link></div>
    </div>
    <div className="wrap copyright"><span>© {new Date().getFullYear()} My Jobs Point</span><span>Information, not recruitment or immigration advice.</span></div>
  </footer>;
}
