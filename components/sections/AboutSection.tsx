import { Reveal } from "@/components/Reveal";
import { aboutContent } from "@/lib/content";

export function AboutSection() {
  return (
    <section className="sec" id="tentang">
      <div className="about">
        <Reveal as="h2">{aboutContent.heading}</Reveal>
        <Reveal delay="0.12s">
          {aboutContent.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
