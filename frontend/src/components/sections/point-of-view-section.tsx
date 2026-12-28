import Reveal from "@/components/motion/reveal";

export default function PointOfViewSection() {
  return (
    <section className="point-section">
      <div className="container point-layout">
        <Reveal className="point-heading"><h2>Build smarter.<br /><em>Secure better.</em></h2></Reveal>
        <Reveal className="point-copy">
          <p>ANITHIUM is an independent technology practice focused on engineering secure, intelligent and reliable software systems for real-world problems. We bring architecture, application security and practical AI together throughout the engineering lifecycle.</p>
          <p>Security is not an afterthought. It shapes how we design applications, protect data, connect systems and bring AI into real products.</p>
        </Reveal>
      </div>
    </section>
  );
}
