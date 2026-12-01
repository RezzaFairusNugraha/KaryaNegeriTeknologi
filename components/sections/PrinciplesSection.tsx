import { Reveal } from "@/components/Reveal";
import { principlesContent } from "@/lib/content";

export function PrinciplesSection() {
  return (
    <section className="sec" id="prinsip">
      <Reveal as="h2">{principlesContent.heading}</Reveal>
      <div className="pr">
        {principlesContent.items.map((item) => (
          <Reveal key={item.title} delay={item.delay}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
