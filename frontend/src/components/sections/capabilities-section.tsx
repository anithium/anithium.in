import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/reveal";
import { capabilities } from "@/data/site-content";

export default function CapabilitiesSection() {
  return (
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
  );
}
