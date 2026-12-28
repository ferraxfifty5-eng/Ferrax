"use client";

import Link from "next/link";
import { useState } from "react";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return <div className="mobile-menu"><button aria-expanded={open} aria-controls="mobile-links" aria-label={open ? "Close navigation" : "Open navigation"} className={`menu-button${open ? " is-open" : ""}`} type="button" onClick={() => setOpen(!open)}><span className="menu-label">{open ? "Close" : "Menu"}</span><span className="menu-icon" aria-hidden="true"><i /><i /></span></button>{open && <div className="mobile-links" id="mobile-links"><span className="mobile-links-label">Navigate</span><Link onClick={() => setOpen(false)} href="/services/ai-data-services">AI Data Services <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/medical-transcription">Medical Transcription <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/us-property-title-search">US Property Title Search <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/services/event-promotion-distribution">Event Promotion &amp; Distribution <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/digital-growth">Digital Growth <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/technology">Technology &amp; Automation <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/services">Services <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/about">About <i>-&gt;</i></Link><Link onClick={() => setOpen(false)} href="/contact">Contact <i>-&gt;</i></Link><Link className="mobile-audit" onClick={() => setOpen(false)} href="/services/ai-data-services#pilot-form">Discuss an AI Data Project <i>-&gt;</i></Link></div>}</div>;
}
