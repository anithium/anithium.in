import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Braces, ShieldCheck, BrainCircuit, Database } from "lucide-react";
import MobileNav from "@/components/layout/mobile-nav";
import Reveal from "@/components/motion/reveal";

const capabilities = [
  { icon: Braces, title: "Software Engineering", text: "We design and build digital products, web platforms and the systems behind them. From the first product decision to the details that make software reliable, the work stays grounded in how people actually use it.", tags: "Product development · Web applications · Systems integration" },
  { icon: ShieldCheck, title: "Cybersecurity", text: "Security belongs in the architecture, not at the end of a release. We consider application security, APIs, access and data protection throughout the way a product is designed and built.", tags: "Application security · Secure APIs · Data protection" },
  { icon: BrainCircuit, title: "AI & Intelligent Systems", text: "We build practical AI features and connected workflows that help people do useful work. The focus is on relevant context, controlled actions and results that can be checked.", tags: "AI-enabled products · Agents · Workflow automation" },
  { icon: Database, title: "Data & Infrastructure", text: "Good products need dependable foundations. We work on backend systems, data architecture and infrastructure that are easier to operate, understand and improve over time.", tags: "Backend systems · Data platforms · Cloud infrastructure" },
];

const approach = [
  { title: "Understand", text: "We start by listening. What are you trying to solve, who is it for, and what is already in place?" },
  { title: "Architect", text: "We work through the important decisions early, balancing the product experience with security, reliability and room to grow." },
  { title: "Build", text: "We turn the plan into working software, sharing progress and making trade-offs clear as the work takes shape." },
  { title: "Evolve", text: "A launch is a beginning. We learn from real use, address what matters and keep improving the system." },
];

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <main id="main-content" className="site-shell">
        <header className="site-header">
          <div className="container header-inner">
            <a href="#" className="brand-lockup" aria-label="ANITHIUM home">
              <Image src="/images/anithium-symbol-white.svg" alt="" width={34} height={34} priority />
              <span>ANITHIUM</span>
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
              <a href="#capabilities">Capabilities</a>
              <a href="#approach">Approach</a>
              <a href="#about">About</a>
            </nav>
            <a href="#contact" className="header-cta">Let's talk <ArrowUpRight size={15} /></a>
            <MobileNav />
          </div>
        </header>

        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <Reveal><h1>Technology should <em>move with intent.</em></h1></Reveal>
              <Reveal delay={0.08}><p className="hero-lede">We build thoughtful digital products, secure software and intelligent systems for people working on meaningful problems.</p></Reveal>
              <Reveal delay={0.15} className="hero-actions">
                <a className="button-primary" href="#capabilities">What we do <ArrowDownRight size={17} /></a>
                <a className="button-text" href="#about">Get to know us <ArrowUpRight size={16} /></a>
              </Reveal>
            </div>
            <Reveal className="hero-art" delay={0.12}>
              <div className="orbit-art" role="img" aria-label="Animated three-dimensional orbital illustration representing connected technology systems">
                <div className="orbit-logo-shadow" aria-hidden="true" />
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit orbit-three" />
                <div className="orbit-core"><span /></div>
                <i className="orbit-point point-one" />
                <i className="orbit-point point-two" />
                <i className="orbit-point point-three" />
                <i className="orbit-point point-four" />
                <i className="orbit-point point-five" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="point-section">
          <div className="container point-layout">
            <Reveal className="point-heading">
              <h2>Build with clarity.<br /><em>Operate with confidence.</em></h2>
            </Reveal>
            <Reveal className="point-copy">
              <p>ANITHIUM is an independent technology practice focused on the craft behind dependable digital products—from the first architectural decision to the systems that keep everything running.</p>
              <p>We believe good engineering is thoughtful, security is part of the foundation, and technology should make difficult things easier to do.</p>
            </Reveal>
          </div>
        </section>

        <section id="capabilities" className="capabilities-section">
          <div className="container">
            <Reveal className="section-intro">
              <h2>What we <em>work on.</em></h2>
              <p>We bring product thinking and engineering together across the parts of technology that matter to your business.</p>
            </Reveal>
            <div className="capability-list">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} className="capability-row">
                    <div className="capability-title"><Icon size={23} strokeWidth={1.45} /><h3>{item.title}</h3></div>
                    <div className="capability-detail"><p>{item.text}</p><span>{item.tags}</span></div>
                    <a href="#contact" aria-label={`Discuss ${item.title}`}><ArrowUpRight size={19} /></a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="approach" className="approach-section">
          <div className="container approach-layout">
            <Reveal className="approach-heading">
              <h2>Good technology is <em>intentional.</em></h2>
              <p>We take the time to understand the problem before deciding what to build. The process stays open, practical and collaborative.</p>
            </Reveal>
            <div className="approach-list">
              {approach.map((item) => (
                <Reveal key={item.title} className="approach-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="container about-layout">
            <Reveal className="about-heading">
              <h2>A small, focused technology company.</h2>
            </Reveal>
            <Reveal className="about-copy">
              <p>ANITHIUM brings engineering discipline and a security-first mindset to digital work. We value clear thinking, careful execution and systems that earn trust over time.</p>
              <p>We work across software, security, AI and infrastructure—bringing the right pieces together instead of reaching for complexity for its own sake.</p>
              <div className="principles">
                <span>Clarity over noise</span>
                <span>Security by design</span>
                <span>Craft over shortcuts</span>
                <span>Progress with purpose</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-layout">
            <Reveal className="contact-copy">
              <h2>Have a problem<br />worth <em>solving?</em></h2>
              <p>Tell us what you're building, what needs to work better, or where things are getting complicated. We'd be glad to hear about it.</p>
              <a className="contact-link" href="mailto:anithium.in@gmail.com">anithium.in@gmail.com <ArrowUpRight size={18} /></a>
            </Reveal>
            <Reveal className="contact-note">
              <p>Whether you have a clear brief or just an early idea, the conversation can start there.</p>
              <a href="mailto:anithium.in@gmail.com?subject=Let's%20talk%20-%20ANITHIUM">Start a conversation <ArrowUpRight size={17} /></a>
            </Reveal>
          </div>
        </section>

        <footer className="site-footer">
          <div className="container footer-inner">
            <a href="#" className="brand-lockup footer-brand">
              <Image src="/images/anithium-symbol-white.svg" alt="" width={26} height={26} />
              <span>ANITHIUM</span>
            </a>
            <p>Independent technology. Built with care.</p>
            <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            <span>© {new Date().getFullYear()} ANITHIUM</span>
          </div>
        </footer>
      </main>
    </>
  );
}
