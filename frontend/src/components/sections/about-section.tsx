import Reveal from "@/components/motion/reveal";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container about-layout">
        <Reveal className="about-heading"><h2>An independent technology practice, built around engineering.</h2></Reveal>
        <Reveal className="about-copy">
          <p>ANITHIUM works across custom software development, web applications, applied AI, secure engineering and cloud systems. Our focus is on solutions that go beyond prototypes—systems designed with security, scalability, reliability and maintainability in mind.</p>
          <p>Our approach combines thoughtful architecture, responsible AI adoption, practical problem-solving and security-conscious engineering. From data protection and access control to reliable integrations, we consider the whole system—not just the feature being built.</p>
          <div className="principles">
            <span>Clarity over noise</span><span>Security by design</span><span>Craft over shortcuts</span><span>Progress with purpose</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
