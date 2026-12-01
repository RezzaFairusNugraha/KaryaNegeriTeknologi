import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/company";
import { contactContent } from "@/lib/content";

export function ContactSection() {
  return (
    <section className="sec" id="kontak">
      <Reveal className="contact">
        <h2>{contactContent.heading}</h2>
        <p>{contactContent.description}</p>
        <a className="btn" href={`mailto:${company.email}`}>
          {contactContent.ctaLabel}
        </a>
        <small>{contactContent.note}</small>
      </Reveal>
    </section>
  );
}
