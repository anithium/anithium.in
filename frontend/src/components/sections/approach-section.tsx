import Reveal from "@/components/motion/reveal";
import { approach } from "@/data/site-content";

export default function ApproachSection() {
  return (
    <section id="approach" className="approach-section">
      <div className="container approach-layout">
        <Reveal className="approach-heading">
          <h2>Reliable systems are <em>engineered.</em></h2>
          <p>We understand the real-world problem first, then make the architectural and security decisions that shape a practical solution. We build, verify and improve with reliability in mind.</p>
        </Reveal>
        <div className="approach-list">
          {approach.map((item) => (
            <Reveal key={item.title} className="approach-item"><h3>{item.title}</h3><p>{item.text}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
