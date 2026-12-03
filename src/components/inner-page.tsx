import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { whatsappUrl } from "@/lib/contact";

export function SiteNav() {
  return <header className="site-header"><div className="nav-meta shell"><span>Independent digital systems studio</span><span className="nav-meta-status"><i /> Available for select partnerships <b>Coimbatore / IST</b></span></div><nav className="nav shell"><Link aria-label="Home" className="brand" href="/"><Image alt="FERRAX" className="brand-logo" height={50} src="/logo.png" width={170} /></Link><div className="nav-links"><Link href="/ai-data-services">AI Data</Link><Link href="/services">Services</Link><Link href="/technology">Technology</Link><Link href="/digital-growth">Digital Growth</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><Link className="button button-small nav-cta" href="/ai-data-services#pilot-form"><span>Request a Paid Pilot</span><i aria-hidden="true">-&gt;</i></Link><MobileMenu /></nav><div className="nav-rule" /></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-cta shell"><div><p className="eyebrow"><span className="pulse" /> The next move</p><h2>Start with a <em>paid pilot.</em></h2></div><Link className="footer-arrow" href="/ai-data-services#pilot-form" aria-label="Request a paid pilot"><span>Request a Paid Pilot</span><b>-&gt;</b></Link></div><div className="footer shell"><div className="footer-main"><Link aria-label="Home" className="brand" href="/"><span className="brand-mark"><Image alt="" height={120} src="/logo.png" width={120} /></span></Link><p>Digital Growth x Technology x Automation</p></div><div className="footer-bottom"><div className="footer-links"><Link href="/services">Services</Link><Link href="/industries">Industries</Link><Link href="/work">Work</Link><Link href="/process">Process</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Resources</Link><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookie-policy">Cookies</Link><Link href="/intellectual-property">IP</Link><a href={whatsappUrl} rel="noopener noreferrer" target="_blank">WhatsApp FERRAX (+91 73585 60943)</a></div><small>Coimbatore / Tamil Nadu / India</small><small>Copyright 2026. All rights reserved.</small></div></div></footer>;
}

export function InnerPage({ eyebrow, title, intro, introClassName = "", children }: { eyebrow: string; title: ReactNode; intro: string; introClassName?: string; children: ReactNode }) {
  return <main className="inner-page"><header className={`inner-hero shell ${introClassName ? `inner-hero-${introClassName}` : ""}`}><div className="inner-hero-glow" /><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className={`lede ${introClassName}`.trim()}>{intro}</p></header>{children}<section className="cta shell"><div><p className="eyebrow">Start with a defined scope</p><h2>Evaluate the work with a <em>paid pilot.</em></h2><p>Share your requirements and agree on a practical project scope, pricing and timeline.</p></div><Link className="button" href="/ai-data-services#pilot-form">Request a Paid Pilot <i>-&gt;</i></Link></section><SiteFooter /></main>;
}

export const serviceGroups = {
  Growth: ["Digital Marketing", "SEO", "Local SEO", "Social Media", "Content Marketing", "Performance Marketing", "Lead Generation"],
  Technology: ["Website Development", "E-commerce", "Landing Pages", "Business Software", "API Integrations"],
  Automation: ["CRM", "WhatsApp Automation", "Email Automation", "Workflow Automation", "AI Agents", "Lead Qualification"],
  Creative: ["Branding", "Graphic Design", "Video", "Reels", "Ad Creatives", "Copywriting"],
};
