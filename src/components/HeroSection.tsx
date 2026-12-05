import { ArrowRight } from "lucide-react";
import claraOriginal from "@/assets/clara-foto.jpg";
import { trackCtaClick } from "@/lib/tracking";

// Original photo provided for this redesign, hosted in the review media library.
// Replace with a first-party optimized asset before production approval.
const reviewPhoto = "https://d2ol7oe51mr4n9.cloudfront.net/user_3JTR2ZpokyZ61Q9iCifNBhoy1rE/4be2cf8b-2234-4457-b54a-85cfd2494959.jpg";

export default function HeroSection() {
  return (
    <section aria-labelledby="lv-hero-title" className="lv-founder-hero">
      <div className="lv-founder-photo">
        <img src={reviewPhoto} alt="Clara Caldas apresenta LipoVitta Cápsulas" width={720} height={1280} fetchPriority="high" loading="eager"
          onError={(event) => { if (!event.currentTarget.dataset.fallback) { event.currentTarget.dataset.fallback = "true"; event.currentTarget.src = claraOriginal; } }} />
      </div>
      <div className="lv-founder-copy">
        <p className="lv-home-kicker">LipoVitta · Por Clara Caldas</p>
        <h1 id="lv-hero-title">O cuidado<br />começa em você.</h1>
        <p>Conheça LipoVitta Cápsulas, um suplemento alimentar para fazer parte da sua rotina de autocuidado.</p>
        <a href="#card-capsulas" onClick={() => trackCtaClick({ location: "hero", label: "Conhecer LipoVitta Cápsulas" })}>Conhecer LipoVitta Cápsulas <ArrowRight size={20} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
