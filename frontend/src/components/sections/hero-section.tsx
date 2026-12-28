import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/reveal";
import ParticleText from "@/components/motion/particle-text";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <ParticleText />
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
  );
}
