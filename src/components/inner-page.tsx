import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { whatsappUrl } from "@/lib/contact";

export function SiteNav() {
  return <header className="site-header"><div className="nav-meta shell"><span>AI Data Services / Complete Business Solutions</span><span className="nav-meta-status"><i /> Available for select partnerships <b>Coimbatore / IST</b></span></div><nav className="nav shell"><Link aria-label="Home" className="brand" href="/"><Image alt="FERRAX" className="brand-logo" height={50} src="/logo.png" width={170} /></Link><div className="nav-links"><Link href="/services/ai-data-services">AI Data</Link><Link href="/services">Services</Link><Link href="/digital-growth">Digital Growth</Link><Link href="/technology">Technology</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><Link className="button button-small nav-cta" href="/services/ai-data-services#pilot-form"><span>Discuss an AI Data Project</span><i aria-hidden="true">-&gt;</i></Link><MobileMenu /></nav><div className="nav-rule" /></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-cta shell"><div><p className="eyebrow"><span className="pulse" /> The next move</p><h2>Start with a <em>clear project scope.</em></h2></div><Link className="footer-arrow" href="/contact" aria-label="Discuss a FERRAX partnership"><span>Discuss a Partnership</span><b>-&gt;</b></Link></div><div className="footer shell"><div className="footer-main"><Link aria-label="FERRAX home" className="brand" href="/"><span className="brand-mark"><Image alt="FERRAX" height={120} src="/logo.png" width={120} /></span></Link><p>AI Data Services / Complete Business Solutions</p></div><div className="footer-bottom"><div className="footer-links"><Link href="/services">All Services</Link><Link href="/services/ai-data-services">AI Data Services</Link><Link href="/services/digital-marketing">Digital Marketing</Link><Link href="/services/lead-generation">B2B Lead Generation</Link><Link href="/services/branding">Branding &amp; Creative</Link><Link href="/services/web-development">Website Development</Link><Link href="/services/e-commerce">E-commerce</Link><Link href="/technology">Technology Solutions</Link><Link href="/services/crm-automation">Business Automation</Link><Link href="/services/event-promotion-distribution">Event Operations</Link><Link href="/medical-transcription">Medical Transcription</Link><Link href="/us-property-title-search">US Property Title Search</Link><Link href="/industries">Industries</Link><Link href="/work">Work</Link><Link href="/process">Process</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Resources</Link><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookie-policy">Cookies</Link><Link href="/intellectual-property">IP</Link><a href={whatsappUrl} rel="noopener noreferrer" target="_blank">WhatsApp FERRAX (+91 73585 60943)</a></div><small>Coimbatore / Tamil Nadu / India</small><small>Copyright 2026. All rights reserved.</small></div></div></footer>;
}

export function InnerPage({ eyebrow, title, intro, introClassName = "", children }: { eyebrow: string; title: ReactNode; intro: string; introClassName?: string; children: ReactNode }) {
  return <main className="inner-page"><header className={`inner-hero shell ${introClassName ? `inner-hero-${introClassName}` : ""}`}><div className="inner-hero-glow" /><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className={`lede ${introClassName}`.trim()}>{intro}</p></header>{children}<section className="cta shell"><div><p className="eyebrow">Start with a defined scope</p><h2>Discuss the right <em>project scope.</em></h2><p>Share your requirements and agree on a practical delivery approach, responsibilities, pricing and timeline.</p></div><Link className="button" href="/contact">Discuss a Partnership <i>-&gt;</i></Link></section><SiteFooter /></main>;
}

export const serviceGroups = {
  Growth: ["Digital Marketing", "SEO", "Local SEO", "Social Media", "Content Marketing", "Performance Marketing", "Lead Generation"],
  Technology: ["Website Development", "E-commerce", "Landing Pages", "Business Software", "API Integrations"],
  Automation: ["CRM", "WhatsApp Automation", "Email Automation", "Workflow Automation", "AI Agents", "Lead Qualification"],
  Creative: ["Branding", "Graphic Design", "Video", "Reels", "Ad Creatives", "Copywriting"],
};
