import { ArrowDownRight, ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import capsulas from "@/assets/capsulas-lipovitta.png?w=400;800;1200&format=avif;webp;png&as=picture";
import abacaxi from "@/assets/shot-matinal-abacaxi.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import limao from "@/assets/shot-matinal-limao.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import tangerina from "@/assets/shot-matinal-tangerina.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import { trackCtaClick } from "@/lib/tracking";

const flavors = [
  { name: "Abacaxi", picture: abacaxi },
  { name: "Limão", picture: limao },
  { name: "Tangerina", picture: tangerina },
];

const HeroSection = () => (
  <section aria-labelledby="lv-hero-title" className="bg-white">
    <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col justify-center bg-[#4667B4] px-6 py-10 text-white sm:px-12 md:py-16 lg:px-16 lg:py-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em]">LipoVitta · Por Clara Caldas</p>
        <h1 id="lv-hero-title" className="text-[clamp(2.65rem,5vw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.055em]">
          Seu cuidado.<br />Seu ritual.<br />Sua LipoVitta.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
          Conheça os produtos LipoVitta e encontre a combinação que faz sentido para a sua rotina de autocuidado.
        </p>
        <div id="cta" className="mt-8">
          <a href="#precos"
            onClick={() => trackCtaClick({ location: "hero", label: "CONHECER A ROTINA LIPOVITTA" })}
            className="inline-flex min-h-[52px] w-full items-center justify-between gap-5 bg-white px-5 py-3 text-sm font-bold text-[#4667B4] transition-colors hover:bg-[#F0F2F8] sm:w-auto">
            Escolher meu LipoVitta <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="relative grid min-h-[320px] grid-cols-[1.1fr_0.9fr] items-center overflow-hidden bg-[#F3F5ED] px-4 py-8 md:min-h-[490px] md:px-8">
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-[#9BAE52]/20" aria-hidden="true"/>
        <div className="relative z-10">
          <ResponsiveImage picture={capsulas} alt="LipoVitta Cápsulas" loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 400px, 50vw" className="mx-auto max-h-[450px] w-full object-contain" />
        </div>
        <div className="relative z-10 grid gap-3">
          {flavors.map((flavor) => (
            <div key={flavor.name} className="flex min-w-0 items-center gap-2 bg-white p-2 sm:gap-4 sm:p-3">
              <ResponsiveImage picture={flavor.picture} alt={`Shot Matinal sabor ${flavor.name}`} loading="eager" sizes="(min-width: 640px) 104px, 64px" className="h-16 w-16 shrink-0 object-contain sm:h-24 sm:w-24"/>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#4667B4] sm:text-xs">Shot Matinal</p>
                <p className="break-words text-xs font-bold text-[#333333] sm:text-base">{flavor.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="border-b border-[#4667B4]/15">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5">
        <p className="text-sm font-semibold text-[#4667B4]">Cápsulas · Shot Matinal · Combinações</p>
        <a href="#precos" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#4667B4] underline-offset-4 hover:underline">Explorar produtos <ArrowDownRight size={18} aria-hidden="true"/></a>
      </div>
    </div>
  </section>
);

export default HeroSection;
