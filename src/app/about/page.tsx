import Link from "next/link";
import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = {
	title: "Company, Team and Delivery Approach",
	description: "Learn about FERRAX, its AI Data Services, dedicated annotation and QC teams, event operations team and related business capabilities.",
	alternates: { canonical: "/about" },
	openGraph: {
		title: "About FERRAX",
		description: "Our delivery approach, team capabilities and quality process.",
		url: "/about",
		type: "website",
	},
	twitter: { card: "summary", title: "About FERRAX", description: "Our delivery approach, team capabilities and quality process." },
};

const capabilities = [
	{ number: "01", title: "AI Data Services", items: "Image annotation / Video annotation / Bounding-box labelling / Annotation quality control" },
	{ number: "02", title: "Event operations", items: "Event research / Listing preparation / Directory submissions / Verification / Calendar management" },
	{ number: "03", title: "Digital growth, technology & automation", items: "Digital marketing / Technology partnerships / Software / CRM / Workflow automation" },
];

const reasons = [
	["01", "AI Data Services come first.", "Image annotation, video annotation, bounding-box labelling and QC are supported by clearly identified delivery teams."],
	["02", "Separate event operations.", "Event promotion and distribution operations remain distinct from AI annotation delivery and its three-person-plus-QC structure."],
	["03", "Scope before delivery.", "Project requirements, guidelines, quality expectations, pricing and timeline are discussed before work begins."],
	["04", "Secondary capabilities stay connected.", "Digital growth, technology and automation remain available without changing the primary AI Data Services identity."],
];

export default function AboutPage() {
	return (
		<InnerPage
			eyebrow="About FERRAX / AI Data Services + event operations"
			title={<>Reliable operations for <em>AI and events.</em></>}
			intro="FERRAX is an AI Data Services provider specialising in image and video annotation operations. It also operates a separate event promotion and distribution team alongside digital growth, technology and automation capabilities."
		>
			<section className="section about-section ai-about-team">
				<div className="shell ai-team-grid">
					<div>
						<p className="eyebrow">AI data delivery</p>
						<h2>Pilot-first work with <em>clear quality review.</em></h2>
						<p>For annotation projects, the current delivery structure is three annotation workers and one quality-control professional. Team capacity is confirmed against project scope before work begins.</p>
					</div>
					<div className="ai-team-details">
						<div><strong>3</strong><span>Annotation workers</span></div>
						<div><strong>1</strong><span>Quality-control professional</span></div>
						<p>Project work starts by aligning the scope, guidelines, review process, pricing and timeline before a paid pilot.</p>
					</div>
				</div>
			</section>
			<section className="section about-section ai-about-team">
				<div className="shell ai-team-grid">
					<div>
						<p className="eyebrow">Event operations</p>
						<h2>Separate delivery for <em>event distribution.</em></h2>
						<p>FERRAX also supports event research, listing submissions, verification, quality control and calendar management through a dedicated event operations team.</p>
					</div>
					<div className="ai-team-details">
						<div><strong>5</strong><span>Event operations team members</span></div>
						<div><strong>Separate</strong><span>From the AI annotation team</span></div>
						<p>Engagement scope, listing volume, platform requirements and commercial terms are agreed before work starts.</p>
					</div>
				</div>
			</section>
			<section className="about-intro shell">
				<div className="about-intro-copy">
					<p className="eyebrow"><span className="pulse" /> A connected point of view</p>
					<h2>Businesses do not need more disconnected digital activity.</h2>
					<p>They need a clear system: one that attracts the right audience, turns attention into opportunity, and keeps improving after launch.</p>
				</div>
				<div className="about-intro-mark" aria-label="Strategy, technology, automation, growth">
					<span>01 / Strategy</span><span>02 / Technology</span><span>03 / Automation</span><strong>04 / Growth</strong>
				</div>
			</section>

			<section className="section about-section about-who">
				<div className="shell about-who-grid">
					<div className="section-heading"><p className="eyebrow">Who we are</p><h2>Specialised teams with <em>clear responsibilities.</em></h2></div>
					<div className="about-body-copy"><p>FERRAX specialises in AI data operations for image and video annotation projects. Delivery is supported by a dedicated team of three annotation workers and one QC professional.</p><p>A separate five-member event operations team supports event research, listing distribution, verification and ongoing calendar management. Digital growth, technology and automation remain secondary capabilities.</p></div>
				</div>
			</section>

			<section className="section about-section about-capabilities">
				<div className="shell"><div className="section-heading"><p className="eyebrow">What we do</p><h2>Primary data services with <em>focused secondary support.</em></h2></div><div className="about-capability-grid">{capabilities.map((capability) => <article className="about-capability" key={capability.number}><span>{capability.number}</span><h3>{capability.title}</h3><p>{capability.items}</p><i aria-hidden="true">-&gt;</i></article>)}</div></div>
			</section>

			<section className="section about-philosophy"><div className="shell about-philosophy-grid"><div><p className="eyebrow">Our philosophy</p><h2>Ideas.<br /><em>Strategy.</em><br />Impact.</h2></div><div className="about-flow"><p>Reliable delivery starts with a clear requirement and a practical plan. An idea alone is not enough.</p><div className="about-flow-list"><span><b>01</b> Scope gives the work direction.</span><span><b>02</b> Structured workflow gives it consistency.</span><span><b>03</b> Quality review gives it control.</span><span><b>04</b> Clear communication turns it into progress.</span></div></div></div></section>

			<section className="section about-section about-reasons"><div className="shell"><div className="section-heading"><p className="eyebrow">Why FERRAX</p><h2>Built to turn complexity into <em>forward motion.</em></h2></div><div className="about-reasons-grid">{reasons.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

			<section className="section about-section about-purpose"><div className="shell about-purpose-grid"><article><p className="eyebrow">Our vision</p><h2>Make reliable operations a practical <em>business advantage.</em></h2><p>We envision a future in which AI data operations and event distribution are supported by clear guidelines, accountable teams and well-defined quality standards.</p></article><article><p className="eyebrow">Our mission</p><h2>Provide focused delivery with <em>clear scope and communication.</em></h2><p>We help organisations work with dedicated data annotation and event operations teams, supported by digital growth, technology and automation when those capabilities are relevant.</p></article></div></section>

			<section className="section shell about-founder"><div className="about-founder-kicker"><span>FERRAX / PEOPLE</span><span>01 — 01</span></div><div className="about-founder-grid"><div className="about-founder-profile"><p className="eyebrow"><span className="pulse" /> Meet the founder</p><h2 className="about-founder-name">Parthi <em>Krishna.</em></h2><p className="about-founder-role">Founder & Operations Strategist</p></div><div><p>Parthi Krishna founded FERRAX with a focus on building clear, dependable delivery operations across AI data services, event distribution and selected business capabilities.</p><p>Through a strategy-led approach, FERRAX helps teams define the work clearly, establish practical workflows and agree on the right scope before delivery begins.</p><blockquote>“Ideas without execution remain ideas. Strategy turns them into impact.”</blockquote></div></div></section>

			<section className="about-end-band"><div className="shell"><p className="eyebrow">FERRAX / AI data and operations</p><h2>Start with a clear requirement.<br /><em>Build a focused delivery plan.</em></h2><Link className="button" href="/contact">Start a conversation <i>-&gt;</i></Link></div></section>
		</InnerPage>
	);
}
