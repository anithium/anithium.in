import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/reveal";

export default function ContactSection() {
  return (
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
  );
}
