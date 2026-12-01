import { productContent } from "@/lib/content";

const DEPTH_LAYERS = [-3, -6, -9, -12, -15];

export function PhoneMockup() {
  const { mockup, mockupAriaLabel } = productContent.featured;

  return (
    <div className="pscene" role="img" aria-label={mockupAriaLabel}>
      <div className="ph">
        {DEPTH_LAYERS.map((z) => (
          <div
            key={z}
            className="pl"
            style={{ transform: `translateZ(${z}px)` }}
            aria-hidden="true"
          />
        ))}
        <div className="pf" aria-hidden="true">
          <small>{mockup.label}</small>
          <b>{mockup.amount}</b>
          <div className="r">
            <i>{mockup.incomeButton}</i>
            <i>{mockup.expenseButton}</i>
          </div>
          <div className="g">
            {mockup.bars.map((height, index) => (
              <u key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
