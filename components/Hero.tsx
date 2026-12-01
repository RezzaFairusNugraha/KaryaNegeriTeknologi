import { KLogo3D } from "@/components/KLogo3D";
import { Tilt } from "@/components/Tilt";
import { heroContent } from "@/lib/content";

export function Hero() {
  return (
    <Tilt as="header" id="top" className="hero" rx={-8} ry={-22} max={12}>
      <div className="hi">
        <div>
          <h1 className="rise">{heroContent.title}</h1>
          <p className="lead rise d1">{heroContent.lead}</p>
          <div className="actions rise d2">
            <a className="btn" href={heroContent.primaryCta.href}>
              {heroContent.primaryCta.label}
            </a>
            <a className="btn ghost" href={heroContent.secondaryCta.href}>
              {heroContent.secondaryCta.label}
            </a>
          </div>
        </div>
        <KLogo3D />
      </div>
    </Tilt>
  );
}
