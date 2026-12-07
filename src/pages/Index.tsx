import claraPreBlack from "@/assets/clara-foto.jpg";
import claraVideo from "@/assets/clara-hero.mp4.asset.json";
import { assetUrl } from "@/lib/assetUrl";
import { SEOHead } from "@/components/SEOHead";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RoutineSection from "@/components/RoutineSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FormulaStory from "@/components/home/FormulaStory";
import UniverseSection from "@/components/home/UniverseSection";
import PrivateMediaReview from "@/components/home/PrivateMediaReview";
import BenefitsSection from "@/components/BenefitsSection";
import CTABanner from "@/components/CTABanner";
import ForWhoSection from "@/components/ForWhoSection";
import HowToUseSection from "@/components/HowToUseSection";
import IngredientsSection from "@/components/IngredientsSection";
import OfferSection from "@/components/OfferSection";
import FAQSection from "@/components/FAQSection";
import SectionSwoosh from "@/components/SectionSwoosh";
import TrustBar from "@/components/TrustBar";
import { GiftFlowProvider } from "@/context/GiftFlowContext";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AffiliateFloatingButton from "@/components/AffiliateFloatingButton";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import PreBlackLiveHero from "@/components/pre-black/PreBlackLiveHero";
import { usePreBlackCampaign, PreBlackDemoNotice } from "@/context/PreBlackCampaignContext";


const Index = () => {
  const { phase } = usePreBlackCampaign();
  const live = phase === "live";

  return (
  <GiftFlowProvider>
    <div className={`min-h-screen bg-background${live ? " lipovitta-campaign" : " lv-v4-home"}`}>
      <PreBlackDemoNotice />
        <SEOHead
          title={live ? "Pré Black LipoVitta — 30% OFF com o cupom BLACKLIPOVITTA" : "LipoVitta — Cápsulas e autocuidado"}
          description={live
            ? "A Pré Black LipoVitta começou: use o cupom BLACKLIPOVITTA no checkout e ganhe 30% OFF em todos os produtos."
            : "Conheça os suplementos alimentares LipoVitta e escolha os produtos para sua rotina de autocuidado."}
          keywords="comprar LipoVitta, LipoVitta preço, LipoVitta onde comprar"
          ogType="product"
          canonicalUrl="https://lipovitta.site/"
        />
      <Navbar editorial={!live} />
      <main>
        {/* Hero: versão comercial Pré-Black após a abertura; hero padrão antes */}
        {live ? (
          <div className="pre-black pre-black-live">
            <PreBlackLiveHero offersHref="#precos" trackLocation="home_live" />
          </div>
        ) : (
          <HeroSection />
        )}

        {/* Keep the original catalog, availability, pricing and checkout handlers. */}
        {live ? <OfferSection /> : <div id="comprar"><div id="produtos"><OfferSection experience /></div></div>}

        {!live && <TestimonialsSection />}
        {!live && import.meta.env.DEV && new URLSearchParams(window.location.search).get("revisao-midias") === "1" && <PrivateMediaReview />}

        {live && <section className="pb-clara" aria-labelledby="pb-clara-title"><div className="pb-clara-inner">
          <img src={claraPreBlack} alt="Clara Caldas com as Cápsulas LipoVitta" width="900" height="1600" loading="lazy" />
          <div><small>LipoVitta por Clara Caldas</small><h2 id="pb-clara-title">Seu cuidado.<br />Sua rotina. Sua LipoVitta.</h2><p>Cápsulas e Shot Matinal: escolha os produtos que combinam com a sua rotina e aproveite 30% de desconto na Pré Black.</p><a href="#precos">ESCOLHER MEUS FAVORITOS</a></div>
        </div></section>}

        {!live && (
          <section id="a-marca" aria-labelledby="lv-clara-title" className="bg-[#F7F5F1] py-12 md:py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div className="mx-auto w-full max-w-[340px] overflow-hidden bg-[#4667B4]">
                <video src={assetUrl(claraVideo.url)} poster={claraPreBlack} controls playsInline preload="none"
                  aria-label="Conheça Clara Caldas" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4667B4]">Por Clara Caldas</p>
                <h2 id="lv-clara-title" className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#4667B4] md:text-5xl">O autocuidado faz parte da nossa história.</h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#333333]">Conheça a história por trás da LipoVitta e a proposta de uma rotina de cuidado diário.</p>
                <a href="#rotina" className="mt-6 inline-flex min-h-11 items-center font-semibold text-[#4667B4] underline underline-offset-4">Conhecer a rotina</a>
              </div>
            </div>
          </section>
        )}

        {/* Routine: light grey */}
        <RoutineSection />

        {live && <TestimonialsSection />}
        {!live && <FormulaStory />}

        {/* → Benefits: AZUL */}
        <SectionSwoosh direction="white-to-blue" />
        {live && <BenefitsSection />}

        {/* → CTA: branco/soft */}
        <SectionSwoosh direction="blue-to-white" />
        <CTABanner location="banner_beneficios" eyebrow="Conheça as opções LipoVitta" label="VER A CÁPSULA LIPOVITTA" />


        {/* → ForWho: AZUL */}
        <SectionSwoosh direction="white-to-blue" />
        {live && <ForWhoSection />}

        {/* → HowToUse: branco */}
        <SectionSwoosh direction="blue-to-white" />
        <HowToUseSection />

        {/* → Ingredients: AZUL */}
        <SectionSwoosh direction="white-to-blue" />
        {live && <IngredientsSection />}

        {/* → CTA: branco/soft */}
        <SectionSwoosh direction="blue-to-white" />
        <CTABanner location="banner_ingredientes" eyebrow="Escolha seu produto ou kit." label="ESCOLHER MEU KIT" />


        {/* → FAQ: AZUL */}
        <SectionSwoosh direction="white-to-blue" />
        <FAQSection />

        {/* → TrustBar: branco */}
        <SectionSwoosh direction="blue-to-white" />
        <TrustBar />
        {!live && <UniverseSection />}
      </main>

      {/* → Footer: AZUL */}
      <SectionSwoosh direction="white-to-blue" />

      <Footer />
      <WhatsAppButton />
      <AffiliateFloatingButton />

      {!live && <ExitIntentPopup />}
    </div>
  </GiftFlowProvider>
  );
};

export default Index;
