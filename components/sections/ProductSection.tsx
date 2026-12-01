import { PhoneMockup } from "@/components/PhoneMockup";
import { Reveal } from "@/components/Reveal";
import { productContent } from "@/lib/content";

export function ProductSection() {
  const { featured, heading, upcoming } = productContent;

  return (
    <section className="sec" id="produk">
      <Reveal as="h2">{heading}</Reveal>
      <div className="prod">
        <Reveal as="div" className="big" delay="0.1s">
          <div className="big-head">
            <div className="big-info">
              <svg
                width="56"
                height="56"
                viewBox="0 0 512 512"
                aria-hidden="true"
              >
                <rect width="512" height="512" rx="120" fill="#0A7F63" />
                <path
                  d="M136 361L176 271M236 301L276 211M336 241L376 151"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="40"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <h3>{featured.title}</h3>
                <p>{featured.description}</p>
              </div>
            </div>
            <span className="chip">{featured.statusChip}</span>
          </div>
          <PhoneMockup />
        </Reveal>
        <Reveal className="next" delay="0.2s">
          {upcoming}
        </Reveal>
      </div>
    </section>
  );
}
