import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Braces, ShieldCheck, BrainCircuit, Database } from "lucide-react";
import MobileNav from "@/components/layout/mobile-nav";
import Reveal from "@/components/motion/reveal";

const capabilities = [
  { icon: Braces, title: "Custom Software & Web Applications", text: "We engineer software around the way your business actually works. From application architecture to production-ready web platforms, we focus on maintainable code, dependable performance and room to grow.", tags: "Custom software · Web applications · Software architecture · Quality assurance" },
  { icon: ShieldCheck, title: "Security-First Engineering", text: "Security is an engineering foundation, not a final checklist. We build protection into applications, APIs and system access from the start, with attention to privacy, identity and the risks introduced by connected services and AI.", tags: "Application security · Secure API development · Data privacy · Identity & access management · AI security" },
  { icon: BrainCircuit, title: "Applied AI & Automation", text: "We turn useful AI capabilities into practical product features and workflows. From generative AI and retrieval-augmented generation to AI agents, the emphasis stays on relevant context, controlled actions and measurable outcomes.", tags: "Generative AI · AI agents · RAG · Intelligent workflow automation" },
  { icon: Database, title: "Backend, Data & Cloud Systems", text: "We engineer the foundations that keep digital products connected and dependable: backend services, databases, integrations and cloud infrastructure designed for reliability, maintainability and secure operation.", tags: "Backend engineering · Database design · API & systems integration · Cloud · DevOps & CI/CD" },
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
              <Reveal><h1 className="particle-title"><span className="particle-title-text">Engineering <em>what comes next.</em></span><span className="title-particle-field" aria-hidden="true" /></h1></Reveal>
              <Reveal delay={0.08}><p className="hero-lede">ANITHIUM engineers secure, intelligent and reliable software systems—from custom web applications and secure APIs to applied AI and connected workflows.</p></Reveal>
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
              <h2>Build smarter.<br /><em>Secure better.</em></h2>
            </Reveal>
            <Reveal className="point-copy">
              <p>ANITHIUM is an independent technology practice focused on engineering secure, intelligent and reliable software systems for real-world problems. We bring architecture, application security and practical AI together throughout the engineering lifecycle.</p>
              <p>Security is not an afterthought. It shapes how we design applications, protect data, connect systems and bring AI into real products.</p>
            </Reveal>
          </div>
        </section>

        <section id="capabilities" className="capabilities-section">
          <div className="container">
            <Reveal className="section-intro">
              <h2>What we <em>work on.</em></h2>
              <p>From custom software and web applications to applied AI, secure integrations and cloud infrastructure, we focus on the engineering that makes technology useful and dependable.</p>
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
              <h2>Reliable systems are <em>engineered.</em></h2>
              <p>We understand the real-world problem first, then make the architectural and security decisions that shape a practical solution. We build, verify and improve with reliability in mind.</p>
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
              <h2>An independent technology practice, built around engineering.</h2>
            </Reveal>
            <Reveal className="about-copy">
              <p>ANITHIUM works across custom software development, web applications, applied AI, secure engineering and cloud systems. Our focus is on solutions that go beyond prototypes—systems designed with security, scalability, reliability and maintainability in mind.</p>
              <p>Our approach combines thoughtful architecture, responsible AI adoption, practical problem-solving and security-conscious engineering. From data protection and access control to reliable integrations, we consider the whole system—not just the feature being built.</p>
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
            <p>Build Smarter. Secure Better. Engineer What’s Next.</p>
            <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            <span>© {new Date().getFullYear()} ANITHIUM</span>
          </div>
        </footer>
      </main>
    </>
  );
}
