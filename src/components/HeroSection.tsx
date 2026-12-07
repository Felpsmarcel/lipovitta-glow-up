import { ArrowRight } from "lucide-react";
import claraOriginal from "@/assets/v5/hero.webp";
import { trackCtaClick } from "@/lib/tracking";

export default function HeroSection() {
  return (
    <section aria-labelledby="lv-hero-title" className="lv-founder-hero lv-v5-hero">
      <div className="lv-founder-photo">
        <img src={claraOriginal} alt="Clara Caldas apresenta LipoVitta Cápsulas" width={563} height={1000} fetchPriority="high" loading="eager" />
        <span className="lv-v5-photo-signature">Por Clara Caldas</span>
      </div>
      <div className="lv-founder-copy">
        <p className="lv-home-kicker">LipoVitta · Autocuidado</p>
        <h1 id="lv-hero-title">O cuidado<br />começa em <em>você.</em></h1>
        <p>Conheça LipoVitta Cápsulas, um suplemento alimentar para fazer parte da sua rotina de autocuidado.</p>
        <a href="#precos" onClick={() => trackCtaClick({ location: "hero", label: "Conhecer LipoVitta Cápsulas" })}>Conhecer LipoVitta Cápsulas <ArrowRight size={20} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
