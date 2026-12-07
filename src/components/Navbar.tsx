import { usePreBlackCampaign } from "@/context/PreBlackCampaignContext";
import { useState, useEffect } from "react";
import logoLocal from "@/assets/logo-lipovitta.png";
import { trackCtaClick } from "@/lib/tracking";

const Navbar = ({ editorial = false }: { editorial?: boolean }) => {
  const { phase } = usePreBlackCampaign();
  const label = phase === "live" ? "APROVEITAR 30% OFF" : "COMPRAR AGORA";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 backdrop-blur-sm border-b transition-colors duration-300 ${
        scrolled ? "border-transparent" : "border-border"
      }`}
      style={{ backgroundColor: editorial ? "rgba(255,255,255,0.98)" : scrolled ? "#4667B4" : "rgba(255,255,255,0.95)" }}
    >
      <div className="container mx-auto flex items-center justify-between py-3 px-4 gap-3">
        <img
          src={logoLocal}
          alt="LipoVitta por Clara Caldas"
          width={160}
          height={40}
          className="h-10 w-auto max-w-[150px] sm:max-w-none object-contain rounded"
          loading="eager"
          decoding="async"
        />

        {editorial && <div className="lv-v5-nav-links"><a href="#precos">Produtos</a><a href="#historias">Histórias</a><a href="#por-tras-da-capsula">Ingredientes</a><a href="#a-marca">A marca</a></div>}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#precos"
            onClick={(e) => {
              e.preventDefault();
              trackCtaClick({ location: "navbar", label });
              document.getElementById("precos")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            }}
            className="inline-flex whitespace-nowrap font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full transition-colors text-white"
            style={{ backgroundColor: editorial ? "#4667B4" : "#9BAE52" }}
          >
            {label}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
