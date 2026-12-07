import "./home/home-experience.css";
import campaignCaps from "@/assets/v5/caps.webp";
import campaignLime from "@/assets/v5/lime.webp";
import campaignPine from "@/assets/v5/pine.webp";
import campaignTan from "@/assets/v5/tan.webp";

import { Button } from "@/components/ui/button";
import { isCatalogItemAvailable } from "@/config/catalogAvailability";
import CouponBadge from "@/components/pre-black/CouponBadge";
import { useEffect, useRef, useState } from "react";
import { Shield, Check, Tag, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import capsulasImg from "@/assets/capsulas-lipovitta.png?w=400;800;1200&format=avif;webp;png&as=picture";
import shotMatinalAbacaxiImg from "@/assets/shot-matinal-abacaxi.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import shotMatinalLimaoImg from "@/assets/shot-matinal-limao.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import shotMatinalTangerinaImg from "@/assets/shot-matinal-tangerina.jpg?w=200;400&format=avif;webp;jpg&as=picture";
import comboImg from "@/assets/combo-lipovitta.png.asset.json";
import kitShotRushImg from "@/assets/kit-shot-rush-capsulas.png.asset.json";
import kitCompletoImg from "@/assets/kit-completo-lipovitta.png.asset.json";
import { assetUrl } from "@/lib/assetUrl";
import { type SelectedKit } from "@/context/GiftFlowContext";
import { trackEvent } from "@/lib/metaPixel";
import { trackCtaClick } from "@/lib/tracking";
import IngredientsAccordion, { KitIngredients, NutritionAccordion } from "@/components/IngredientsAccordion";
import { PRODUCT_INGREDIENTS } from "@/data/productIngredients";
import { BASE_PRICES, getCampaignPrice, formatMoney, type CatalogId } from "@/config/campaignPricing";
import { usePreBlackCampaign } from "@/context/PreBlackCampaignContext";


const LINK_CAPSULAS = "https://seguro.lipovitta.site/b/CIG6J1D5VEGW";
// Página do catálogo onde a cliente confirma o sabor do Shot Matinal.
const LINK_PROTOCOLO = "https://lipovitta2.catalog.yampi.io/capsulas-lipovitta/p";
const LINK_SHOT = "https://seguro.lipovitta.site/b/OSFWLDJPY68W";
const LINK_KIT_RUSH = "https://seguro.lipovitta.site/b/3QUPWLJZ74U8";
const LINK_KIT_COMPLETO = "https://seguro.lipovitta.site/b/CLF9IC4LPI8K";

/** Sabores disponíveis do Shot Matinal. */
const SHOT_FLAVORS = [
  { id: "abacaxi", label: "Abacaxi", picture: shotMatinalAbacaxiImg },
  { id: "limao", label: "Limão", picture: shotMatinalLimaoImg },
  { id: "tangerina", label: "Tangerina", picture: shotMatinalTangerinaImg },
] as const;

type FlavorId = (typeof SHOT_FLAVORS)[number]["id"];

/**
 * Link de checkout por kit + sabor. Preencher com os links definitivos da Yampi.
 * Enquanto um sabor não tiver link próprio, usamos o link do kit + ?sabor=.
 */
const SHOT_FLAVOR_LINKS: Record<string, Partial<Record<FlavorId, string>>> = {
  "shot-matinal": {},
  protocolo: {},
  "kit-completo": {},
};

/** Resolve o link final do checkout considerando o sabor escolhido. */
const withFlavor = (kit: SelectedKit, flavor: FlavorId): SelectedKit => {
  const mapped = SHOT_FLAVOR_LINKS[kit.id]?.[flavor];
  let url = mapped ?? kit.checkoutUrl;
  if (!mapped) {
    try {
      const u = new URL(kit.checkoutUrl);
      u.searchParams.set("sabor", flavor);
      url = u.toString();
    } catch {
      url = kit.checkoutUrl;
    }
  }
  const label = SHOT_FLAVORS.find((f) => f.id === flavor)?.label ?? flavor;
  return { ...kit, checkoutUrl: url, flavor: label, flavorId: flavor, requiresFlavor: true };
};


const FlavorPicker = ({
  value,
  onChange,
  idPrefix,
}: {
  value: FlavorId | null;
  onChange: (f: FlavorId) => void;
  idPrefix: string;
}) => (
  <div className="mb-4">
    <p className="text-xs font-bold uppercase tracking-wide text-[#5F5F5F] mb-2">
      Escolha o sabor do Shot Matinal
    </p>
    <div className="grid grid-cols-3 gap-2">
      {SHOT_FLAVORS.map((f) => {
        const selected = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            id={`${idPrefix}-sabor-${f.id}`}
            aria-pressed={selected}
            onClick={() => onChange(f.id)}
            className={`rounded-xl p-2 flex flex-col items-center gap-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4667B4] ${
              selected
                ? "border-2 border-[#4667B4] bg-[#EEF2FA] shadow-sm"
                : "border border-[#E8ECF1] bg-white hover:border-[#9BAE52]"
            }`}
          >
            <ResponsiveImage
              picture={f.picture}
              alt={`Shot Matinal sabor ${f.label}`}
              className="h-14 w-auto object-contain"
              loading="lazy"
              sizes="80px"
            />
            <span className={`text-[11px] font-semibold ${selected ? "text-[#4667B4]" : "text-[#555]"}`}>
              {f.label}
            </span>
          </button>
        );
      })}
    </div>
    {value ? (
      <p className="text-[11px] font-semibold text-[#4667B4] mt-1.5">
        Sabor escolhido: {SHOT_FLAVORS.find((f) => f.id === value)?.label}
      </p>
    ) : (
      <p className="text-[11px] text-[#E63946] mt-1.5">Selecione um sabor para continuar.</p>
    )}
  </div>
);

const KIT_CAPSULAS: SelectedKit = { id: "capsulas", name: "LipoVitta Cápsulas", productCount: 1, checkoutUrl: LINK_CAPSULAS, value: BASE_PRICES["capsulas"], sku: "CIG6J1D5VEGW" };
const KIT_SHOT: SelectedKit = { id: "shot-matinal", name: "Shot Matinal LipoVitta", productCount: 1, checkoutUrl: LINK_SHOT, value: BASE_PRICES["shot-matinal"], sku: "PW60UM0Y2J" };
const KIT_RUSH: SelectedKit = { id: "kit-rush", name: "Kit Shot Rush + Cápsulas", productCount: 2, checkoutUrl: LINK_KIT_RUSH, value: BASE_PRICES["kit-rush"], sku: "3QUPWLJZ74U8" };
const KIT_PROTOCOLO: SelectedKit = { id: "protocolo", name: "Protocolo Completo LipoVitta", productCount: 2, checkoutUrl: LINK_PROTOCOLO, value: BASE_PRICES["protocolo"], sku: "RPQ0CD6N6Q8C" };
const KIT_COMPLETO: SelectedKit = { id: "kit-completo", name: "Kit Completo LipoVitta", productCount: 3, checkoutUrl: LINK_KIT_COMPLETO, value: BASE_PRICES["kit-completo"], sku: "CLF9IC4LPI8K" };

type PromoKit = SelectedKit & { originalValue: number; discountPct: number; hasDiscount: boolean };

const OfferSection = ({ experience = false }: { experience?: boolean }) => {
  const sectionRef = useScrollAnimation();
  // Fase compartilhada da Pré Black: na virada, o desconto passa a 30%
  // em todos os produtos mesmo com a página já aberta.
  const { phase, demo } = usePreBlackCampaign();
  const priceOf = (kit: SelectedKit): PromoKit => ({ ...kit, ...getCampaignPrice(kit.id as CatalogId, phase) });
  const promoCapsulas = priceOf(KIT_CAPSULAS);
  const promoShot = priceOf(KIT_SHOT);
  const promoRush = priceOf(KIT_RUSH);
  const promoProtocolo = priceOf(KIT_PROTOCOLO);
  const promoCompleto = priceOf(KIT_COMPLETO);

  const [flavorProtocolo, setFlavorProtocolo] = useState<FlavorId | null>(null);
  const [flavorShot, setFlavorShot] = useState<FlavorId | null>(null);


  const [selectedProduct, setSelectedProduct] = useState<"protocolo" | "capsulas" | "shot-matinal">("capsulas");
  useEffect(() => {
    if (!experience) return;
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash === "#card-capsulas") setSelectedProduct("capsulas");
      if (hash === "#card-shot") setSelectedProduct("shot-matinal");
      if (hash === "#card-protocolo") setSelectedProduct("protocolo");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [experience]);

  /** Registra o clique no CTA e segue para a etapa de brinde. */
  const chooseKit = (kit: SelectedKit, location: string, label: string, flavor?: FlavorId | null) => {
    if (!isCatalogItemAvailable(kit.id)) return;
    const finalKit = flavor ? withFlavor(kit, flavor) : kit;
    const { url } = trackCtaClick({
      checkoutUrl: finalKit.checkoutUrl,
      location,
      label,
      productName: finalKit.name,
      sku: finalKit.sku,
      value: finalKit.value,
      eventName: "InitiateCheckout",
      flavor: finalKit.flavor,
      flavorId: finalKit.flavorId,
    });
    // Brindes desativados: compra segue direto ao checkout.
    window.open(url ?? finalKit.checkoutUrl, "_blank", "noopener");
  };
  const viewFired = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || viewFired.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !viewFired.current) {
            viewFired.current = true;
            trackEvent("ViewContent", {
              content_category: "ofertas",
              content_name: "Home Ofertas",
              currency: "BRL",
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [sectionRef]);


  if (experience && phase !== "live") {
    const options = [
      { id: "capsulas" as const, anchor: "card-capsulas", label: "Cápsulas", kit: promoCapsulas, location: "card_capsulas" },
      { id: "protocolo" as const, anchor: "card-protocolo", label: "Cápsulas + Shot", kit: promoProtocolo, location: "card_protocolo" },
      { id: "shot-matinal" as const, anchor: "card-shot", label: "Shot Matinal", kit: promoShot, location: "card_shot_matinal" },
    ];
    const option = options.find((item) => item.id === selectedProduct) ?? options[0];
    const kit = option.kit;
    const needsFlavor = selectedProduct !== "capsulas";
    const flavor = selectedProduct === "protocolo" ? flavorProtocolo : flavorShot;
    const setFlavor = selectedProduct === "protocolo" ? setFlavorProtocolo : setFlavorShot;
    const shot = SHOT_FLAVORS.find((item) => item.id === flavor) ?? SHOT_FLAVORS[0];
    const available = isCatalogItemAvailable(kit.id);
    const title = selectedProduct === "protocolo" ? "Protocolo Favorito LipoVitta" : kit.name;
    const label = "CONTINUAR PARA COMPRA";
    return (
      <section ref={sectionRef} id="precos" className="lv-shop" aria-labelledby="lv-shop-title">
        <div className="lv-shop-shell">
          <header className="lv-shop-heading">
            <div><span className="lv-home-kicker">A sua escolha</span><h2 id="lv-shop-title">Monte seu ritual.</h2></div>
            <p>Escolha seu produto ou kit. Se incluir o Shot Matinal, selecione também o sabor.</p>
          </header>
          <div className="lv-shop-tabs" role="group" aria-label="Escolher produto">
            {options.map((item) => (
              <button key={item.id} id={item.anchor} type="button" aria-pressed={selectedProduct === item.id} onClick={() => setSelectedProduct(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="lv-shop-grid">
            <div className="lv-shop-gallery" data-flavor={needsFlavor ? shot.id : "capsulas"}>
              <div className="lv-shop-gallery-pics lv-v5-gallery" data-selection={selectedProduct}>
                {selectedProduct !== "shot-matinal" && <img className="lv-v5-packshot" src={campaignCaps} alt="LipoVitta Cápsulas — composição comercial" loading="lazy" decoding="async" />}
                {needsFlavor && <img key={shot.id} className="lv-v5-packshot" src={shot.id === "limao" ? campaignLime : shot.id === "tangerina" ? campaignTan : campaignPine} alt={"Shot Matinal sabor " + shot.label} loading="lazy" decoding="async" />}
              </div>
              <small>{needsFlavor && !flavor ? "Imagem ilustrativa do sabor Abacaxi. Escolha seu sabor ao lado." : title + (needsFlavor ? " · " + shot.label : "")}</small>
            </div>
            <div className="lv-shop-info">
              <span className="lv-home-kicker">{kit.productCount === 2 ? "Kit com 2 produtos" : "1 unidade"}</span>
              <h3>{title}</h3>
              <p>{selectedProduct === "protocolo" ? "Cápsulas LipoVitta e Shot Matinal em um único pedido." : selectedProduct === "capsulas" ? "Suplemento alimentar em cápsulas." : "Suplemento alimentar em pó, em três sabores."}</p>
              {needsFlavor && <FlavorPicker value={flavor} onChange={setFlavor} idPrefix={selectedProduct === "protocolo" ? "protocolo" : "shot"} />}
              <div aria-live="polite">
                {kit.hasDiscount && <p className="text-sm"><s>R$ {formatMoney(kit.originalValue)}</s> · Economia de R$ {formatMoney(kit.originalValue - kit.value)}</p>}
                <div className="lv-shop-price">R$ {formatMoney(kit.value)}</div>
                <p className="text-sm mt-1">ou 3x de R$ {formatMoney(kit.value / 3)} sem juros</p>
              </div>
              <button className="lv-shop-buy" type="button" disabled={demo || !available || (needsFlavor && !flavor)} onClick={() => chooseKit(kit, option.location, label, needsFlavor ? flavor : null)}>
                {demo ? "Compra desativada na demonstração" : !available ? "Indisponível" : needsFlavor && !flavor ? "Escolha um sabor" : "Continuar para compra"}
              </button>
              <div className="lv-mobile-buy" aria-label="Compra rápida">
                <div><span>{option.label}{needsFlavor && flavor ? " · " + shot.label : ""}</span><strong>R$ {formatMoney(kit.value)}</strong></div>
                <button type="button" disabled={demo || !available || (needsFlavor && !flavor)}
                  onClick={() => chooseKit(kit, option.location + "_mobile", label, needsFlavor ? flavor : null)}>
                  {demo ? "Modo demonstração" : !available ? "Indisponível" : needsFlavor && !flavor ? "Escolha um sabor" : "Comprar"}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">Confira o sabor, o valor final e as condições de pagamento na Yampi.</p>
              {selectedProduct === "protocolo" ? <KitIngredients productIds={["capsulas", "shot-matinal"]} /> : <>
                <IngredientsAccordion product={PRODUCT_INGREDIENTS[selectedProduct]} />
                <NutritionAccordion product={PRODUCT_INGREDIENTS[selectedProduct]} />
              </>}
            </div>
          </div>
          <p className="lv-shop-legal">Este produto não é medicamento. Não substitui uma alimentação equilibrada. Não tem finalidade de diagnosticar, tratar, curar ou prevenir doenças. Gestantes, lactantes, crianças, pessoas com doenças ou em uso de medicamentos devem consultar um profissional de saúde antes do uso.</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="precos" className="pt-24 md:pt-32 pb-16 md:pb-20" style={{ background: "#F5F7FA" }}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#4667B4] mb-3">
            {phase === "live" ? "Seus favoritos com 30% OFF no cupom BLACKLIPOVITTA" : "Comece sua rotina LipoVitta"}
          </h2>
          <p className="font-sans font-normal text-[#555] text-base sm:text-lg">
            Escolha como quer começar. Você pode adicionar complementos depois.
          </p>
          <p className="font-sans font-normal text-sm text-[#5F5F5F] mt-2">
            Frete grátis em compras a partir de R$400,00.
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#4667B4] to-[#9BAE52]" />
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 max-w-6xl mx-auto items-start mb-10">
          {/* CARD 2 — Protocolo Completo */}
          <article
            id="card-protocolo"
            className="lg:col-span-5 relative bg-white rounded-2xl border-2 border-[#9BAE52] p-6 sm:p-7 flex flex-col shadow-2xl"
          >
            <CouponBadge className="relative z-10 mb-4" />
            {/* Mancha orgânica decorativa (clipada dentro do card) */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <svg
                aria-hidden="true"
                className="hidden md:block absolute -bottom-16 -right-12 w-64 h-64"
                viewBox="0 0 400 400"
              >
                <path
                  d="M327,275 C297,343 215,377 145,355 C75,333 30,265 42,196 C54,127 117,68 190,62 C263,56 340,108 357,176 C374,244 357,207 327,275 Z"
                  fill="#8FAE82"
                  opacity="0.08"
                />
              </svg>
            </div>

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 max-w-[95%]">
              <span className="bg-[#9BAE52] text-white text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow">
                MAIS ESCOLHIDO
              </span>
              {promoProtocolo.hasDiscount ? (
                <span className="bg-[#E63946] text-white text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow">
                  {promoProtocolo.discountPct}% OFF
                </span>


              ) : null}
            </div>


            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("protocolo-sabor-abacaxi");
                el?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              aria-label="Ver opções do Protocolo Favorito LipoVitta"
              className="block w-full h-44 sm:h-52 rounded-xl bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] overflow-hidden mb-5 mt-2 transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#9BAE52]"
            >
              <img src={assetUrl(comboImg.url)} alt="Cápsulas LipoVitta com Shot Matinal" className="h-full w-full object-contain" loading="lazy" />
            </button>
            <h3 className="font-sans font-semibold text-2xl sm:text-3xl text-[#4667B4] mb-1">
              Protocolo Favorito LipoVitta
            </h3>
            <p className="font-sans font-medium text-[#4667B4] text-sm sm:text-base mb-3">
              Cápsula + Shot Matinal. O combo mais escolhido pelas nossas clientes.
            </p>
            <p className="font-sans font-normal text-[#555] text-sm sm:text-base mb-4">
              A combinação que a maioria das clientes começa: a Cápsula como base diária e o Shot Matinal para o ritual da manhã.
            </p>
            <ul className="space-y-2 mb-5">
              <li className="flex items-start gap-2 text-[#4667B4] font-semibold text-sm sm:text-base">
                <Check className="w-5 h-5 text-[#9BAE52] shrink-0 mt-0.5" />
                <span>LipoVitta Cápsulas (fórmula principal)</span>
              </li>
              <li className="flex items-start gap-2 text-[#4667B4] font-semibold text-sm sm:text-base">
                <Check className="w-5 h-5 text-[#9BAE52] shrink-0 mt-0.5" />
                <span>Shot Matinal (ritual da manhã)</span>
              </li>
              {["Cápsula + Shot juntos em um pedido", "Frete grátis a partir de R$400", "Garantia de 30 dias"].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[#333] text-sm sm:text-base">
                  <Check className="w-5 h-5 text-[#9BAE52] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <FlavorPicker value={flavorProtocolo} onChange={setFlavorProtocolo} idPrefix="protocolo" />

            <KitIngredients productIds={["capsulas", "shot-matinal"]} className="mt-4 mb-2" />

            <div className="mt-auto">
              <div className="mb-4">
                {promoProtocolo.hasDiscount && (
                  <span className="inline-flex items-center gap-1.5 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-2 shadow-sm bg-[#E63946]">
                    <Tag className="w-3.5 h-3.5" />
                    {promoProtocolo.discountPct}% OFF
                  </span>
                )}
                <div className="flex items-center gap-3 flex-wrap">
                  {promoProtocolo.hasDiscount && (
                    <span className="text-[#5F5F5F] line-through text-sm">
                      R${formatMoney(promoProtocolo.originalValue)}
                    </span>
                  )}
                  <p className="text-[#4667B4] font-extrabold text-3xl sm:text-4xl leading-none">
                    R${formatMoney(promoProtocolo.value)}
                  </p>
                  {promoProtocolo.hasDiscount && (
                    <span className="inline-flex items-center bg-[#e8f5e0] text-[#4a7c2e] text-xs font-bold px-2.5 py-1 rounded-full">
                      Economize {formatMoney(promoProtocolo.originalValue - promoProtocolo.value)}
                    </span>
                  )}
                </div>


                <p className="text-sm text-[#666] mt-1">ou 3x de R${formatMoney(promoProtocolo.value / 3)} sem juros</p>
              </div>
              <button
                type="button"
                onClick={() => chooseKit(promoProtocolo, "card_protocolo", "ESCOLHER PROTOCOLO FAVORITO", flavorProtocolo)}
                disabled={!flavorProtocolo}
                className={`block w-full text-center text-white font-bold rounded-full transition-colors text-base py-4 min-h-[52px] ${
                  flavorProtocolo ? "bg-[#9BAE52] hover:bg-[#8A9D45]" : "bg-[#B7BFC9] cursor-not-allowed"
                }`}
              >
                ESCOLHER PROTOCOLO FAVORITO
              </button>
              <p className="text-xs text-[#5F5F5F] text-center mt-3">
                A escolha de 7 em cada 10 clientes.
              </p>
              <p className="text-[11px] text-[#4667B4] text-center mt-2 font-medium">
                Cápsula + Shot Matinal. Shot Rush não incluso.
              </p>
            </div>
          </article>

          {/* CARD 1 — Cápsulas */}
          <article
            id="card-capsulas"
            className="lg:col-span-4 bg-white rounded-2xl border border-[#E8ECF1] p-7 sm:p-9 flex flex-col shadow-xl lg:-translate-y-2"
          >
            <CouponBadge className="mb-4" />
            <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-white bg-[#4667B4] px-3 py-1 rounded-full mb-4">
              Fórmula principal
            </span>
            <div className="h-56 sm:h-64 rounded-xl bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] flex items-center justify-center overflow-hidden mb-5">
              <ResponsiveImage picture={capsulasImg} alt="LipoVitta Cápsulas" className="h-full w-full object-contain" loading="lazy" sizes="(min-width: 1024px) 500px, 90vw" />
            </div>

            <h3 className="font-sans font-semibold text-2xl sm:text-3xl text-[#4667B4] mb-2">
              LipoVitta Cápsulas
            </h3>
            <p className="font-sans font-normal text-[#555] text-base mb-4">
              A fórmula principal da rotina LipoVitta. Apoia o cuidado diário com circulação, sensação de pernas pesadas e bem-estar.
            </p>
            <ul className="space-y-2 mb-5">
              {["Contém Dimpless® patenteado", "Frete grátis a partir de R$400", "Garantia de 30 dias"].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[#333] text-sm sm:text-base">
                  <Check className="w-5 h-5 text-[#9BAE52] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <IngredientsAccordion product={PRODUCT_INGREDIENTS.capsulas} className="mb-2" />
            <NutritionAccordion product={PRODUCT_INGREDIENTS.capsulas} className="mb-5" />

            <div className="mt-auto">
              <div className="mb-4">
                {promoCapsulas.hasDiscount && (
                  <span className="inline-flex items-center gap-1.5 bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-2">
                    <Sparkles className="w-3 h-3" />
                    {promoCapsulas.discountPct}% OFF
                  </span>
                )}
                <div className="flex items-center gap-3 flex-wrap">
                  {promoCapsulas.hasDiscount && (
                    <span className="text-[#5F5F5F] line-through text-base sm:text-lg">R${formatMoney(promoCapsulas.originalValue)}</span>
                  )}
                  <p className="text-[#4667B4] font-extrabold text-3xl sm:text-4xl leading-none">
                    R${formatMoney(promoCapsulas.value)}
                  </p>
                </div>
                <p className="text-sm text-[#666] mt-1">ou 3x de R${formatMoney(promoCapsulas.value / 3)} sem juros</p>
              </div>
              <button
                type="button"
                onClick={() => chooseKit(promoCapsulas, "card_capsulas", "COMEÇAR MINHA ROTINA")}
                className="block w-full text-center bg-[#9BAE52] hover:bg-[#8A9D45] text-white font-bold rounded-full transition-colors text-base sm:text-lg py-4 sm:py-5 min-h-[56px]"
              >
                COMEÇAR MINHA ROTINA
              </button>
              <p className="text-xs text-[#5F5F5F] text-center mt-3">
                Combine com o Shot Matinal no Protocolo Favorito.
              </p>
            </div>
          </article>

          {/* CARD 3 — Shot Matinal */}
          <article
            id="card-shot"
            className="lg:col-span-3 bg-white rounded-2xl border border-[#E8ECF1] p-5 sm:p-6 flex flex-col shadow-sm lg:translate-y-6"
          >
            <CouponBadge className="mb-4" />
            <span className="inline-block self-start text-xs font-medium text-[#666] border border-[#D1D5DB] px-3 py-1 rounded-full mb-4">
              Complemento matinal
            </span>
            <div className="h-32 sm:h-36 rounded-xl bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] flex items-center justify-center gap-2 px-2 overflow-hidden mb-2">
              <ResponsiveImage picture={shotMatinalAbacaxiImg} alt="Shot Matinal LipoVitta sabor Abacaxi" className="h-full w-auto object-contain" loading="lazy" sizes="120px" />
              <ResponsiveImage picture={shotMatinalLimaoImg} alt="Shot Matinal LipoVitta sabor Limão" className="h-full w-auto object-contain" loading="lazy" sizes="120px" />
              <ResponsiveImage picture={shotMatinalTangerinaImg} alt="Shot Matinal LipoVitta sabor Tangerina" className="h-full w-auto object-contain" loading="lazy" sizes="120px" />

            </div>
            <p className="text-xs text-center text-[#666] mb-4">Sabores: Abacaxi, Limão e Tangerina</p>

            <h3 className="font-sans font-semibold text-xl sm:text-2xl text-[#4667B4] mb-2">
              Shot Matinal LipoVitta
            </h3>
            <p className="font-sans font-normal text-[#555] text-sm mb-4">
              Apoia o início da manhã com cuidado para inchaço matinal, intestino e disposição. Pensado para combinar com a Cápsula LipoVitta.
            </p>
            <ul className="space-y-2 mb-5">
              {["Suporte para a manhã", "Sabor agradável", "Fácil de incluir na rotina"].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[#333] text-sm">
                  <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <FlavorPicker value={flavorShot} onChange={setFlavorShot} idPrefix="shot" />

            <IngredientsAccordion product={PRODUCT_INGREDIENTS["shot-matinal"]} className="mt-3 mb-2" />
            <NutritionAccordion product={PRODUCT_INGREDIENTS["shot-matinal"]} className="mb-2" />

            <div className="mt-auto">
              <div className="mb-4">
                {promoShot.hasDiscount && (
                  <span className="inline-flex items-center gap-1.5 bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-2">
                    <Sparkles className="w-3 h-3" />
                    {promoShot.discountPct}% OFF
                  </span>
                )}
                <div className="flex items-center gap-2 flex-wrap">
                  {promoShot.hasDiscount && (
                    <span className="text-[#5F5F5F] line-through text-sm">R${formatMoney(promoShot.originalValue)}</span>
                  )}
                  <p className="text-[#4667B4] font-bold text-2xl sm:text-3xl leading-none">
                    R${formatMoney(promoShot.value)}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#666] mt-1">ou 3x de R${formatMoney(promoShot.value / 3)} sem juros</p>
              </div>
              <button
                type="button"
                onClick={() => chooseKit(promoShot, "card_shot_matinal", "COMPRAR SHOT MATINAL", flavorShot)}
                disabled={!flavorShot}
                className={`block w-full text-center border-2 font-bold rounded-full transition-colors text-sm py-3 min-h-[48px] ${
                  flavorShot
                    ? "border-[#4667B4] text-[#4667B4] hover:bg-[#4667B4] hover:text-white"
                    : "border-[#D1D5DB] text-[#9AA3AE] cursor-not-allowed"
                }`}
              >
                COMPRAR SHOT MATINAL
              </button>
              <p className="text-xs text-[#5F5F5F] text-center mt-3">
                Escolha o Protocolo Favorito para combinar Shot Matinal e Cápsulas. Frete grátis em pedidos a partir de R$400 após descontos.
              </p>
              <a
                href="#card-protocolo"
                className="block text-center text-xs text-[#4667B4] underline underline-offset-2 hover:text-[#4667B4] mt-2"
              >
                Ver Protocolo Favorito
              </a>
            </div>
          </article>
        </div>




        {/* CARD 0 — Kit Completo LipoVitta */}
        <div className="max-w-6xl mx-auto mb-10 scroll-mt-32" id="kit-completo-anchor" hidden>
          <article
            id="card-kit-completo-top"
            className="relative bg-white rounded-2xl border border-[#E8ECF1] overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 scroll-mt-32"
          >
            <CouponBadge className="lg:col-span-12 m-3 mb-0" />
            {promoCompleto.hasDiscount && (
            <div className="lg:col-span-12 bg-gradient-to-r from-[#4667B4] to-[#9BAE52] text-white text-center py-2 text-xs sm:text-sm font-bold uppercase tracking-wide">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Kit com {promoCompleto.discountPct}% OFF
              </span>
            </div>
            )}

            <div className="lg:col-span-5 relative bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] flex items-center justify-center p-4 sm:p-6 min-h-[280px]">
              <img
                src={assetUrl(kitCompletoImg.url)}
                alt="Kit Completo LipoVitta: Cápsulas, Shot Matinal e Shot Rush"
                className="w-full h-full max-h-[420px] object-contain"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col">
              <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-white bg-[#E63946] px-3 py-1 rounded-full mb-3">
                Esgotado
              </span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#4667B4] mb-2 leading-tight">
                Kit Completo LipoVitta
              </h3>
              <p className="font-sans text-[#4667B4] font-medium text-sm sm:text-base mb-3">
                A rotina completa: Cápsula, Shot Matinal e Shot Rush em um único pedido.
              </p>
              <p className="font-sans text-[#555] text-sm sm:text-base mb-4">
                Aproveite o máximo do Sistema LipoVitta por Clara Caldas. Cápsula como base diária, Shot Matinal para o ritual da manhã e Shot Rush para disposição e performance.
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {["Zero açúcares", "Sem glúten", "Sem lactose", "3 produtos", "Rotina completa"].map((s) => (
                  <span
                    key={s}
                    className="text-[11px] sm:text-xs font-semibold text-[#4667B4] bg-[#EEF2FA] border border-[#D9E2F1] px-2.5 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-5">
                <ul className="space-y-2">
                  <li className="text-xs font-bold uppercase tracking-wide text-[#5F5F5F] mb-1">O que vem</li>
                  <li className="flex items-start gap-2 text-[#333] text-sm">
                    <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                    <span>1 LipoVitta Cápsulas (30 cápsulas)</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#333] text-sm">
                    <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                    <span>1 Shot Matinal LipoVitta</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#333] text-sm">
                    <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                    <span>1 Shot Rush sabor Frutas Vermelhas (180g)</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="text-xs font-bold uppercase tracking-wide text-[#5F5F5F] mb-1">Pensado para</li>
                  {[
                    "Rotina completa de bem-estar",
                    "Disposição durante o dia",
                    "Performance nos treinos",
                    "Todos os produtos em um pedido",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[#333] text-sm">
                      <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm font-semibold text-muted-foreground mb-4">Esgotado · contém Shot Rush, atualmente sem estoque.</p>

              <KitIngredients productIds={["capsulas", "shot-matinal", "shot-rush"]} className="mt-4" />

              <div className="mt-auto pt-4 border-t border-[#EEF2FA] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  {promoCompleto.hasDiscount && (
                    <span className="inline-flex items-center gap-1.5 bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-2">
                      <Sparkles className="w-3 h-3" />
                      {promoCompleto.discountPct}% OFF
                    </span>
                  )}
                  <div className="flex items-center gap-3 flex-wrap">
                    {promoCompleto.hasDiscount && (
                      <span className="text-[#5F5F5F] line-through text-base sm:text-lg">R${formatMoney(promoCompleto.originalValue)}</span>
                    )}
                    <p className="text-[#4667B4] font-extrabold text-3xl sm:text-4xl leading-none">
                      R${formatMoney(promoCompleto.value)}
                    </p>
                    {promoCompleto.hasDiscount && (
                      <span className="inline-flex items-center bg-[#e8f5e0] text-[#4a7c2e] text-xs font-bold px-2.5 py-1 rounded-full">
                        Economize {formatMoney(promoCompleto.originalValue - promoCompleto.value)}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#666] mt-1">
                    ou 3x de R${formatMoney(promoCompleto.value / 3)} sem juros
                  </p>
                </div>
                <Button disabled variant="secondary" size="lg" className="min-h-14">
                  ESGOTADO
                </Button>
              </div>
              <p className="text-xs text-[#5F5F5F] mt-3">
                Contém Shot Rush, atualmente sem estoque.
              </p>
            </div>
          </article>
        </div>

        {/* CARD 4 — Kit Shot Rush + Cápsulas (destacado no topo) */}
        <div className="max-w-6xl mx-auto mb-10 scroll-mt-32" id="kit-rush-anchor" hidden>
          <article
            id="card-kit-rush-top"
            className="relative bg-white rounded-2xl border border-[#E8ECF1] overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 scroll-mt-32"
          >
            <CouponBadge className="lg:col-span-12 m-3 mb-0" />
            {promoRush.hasDiscount && (
            <div className="lg:col-span-12 bg-gradient-to-r from-[#4667B4] to-[#9BAE52] text-white text-center py-2 text-xs sm:text-sm font-bold uppercase tracking-wide">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Kit com {promoRush.discountPct}% OFF
              </span>
            </div>
            )}

            <div className="lg:col-span-5 relative bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] flex items-center justify-center p-4 sm:p-6 min-h-[280px]">
              <img
                src={assetUrl(kitShotRushImg.url)}
                alt="Kit Shot Rush sabor Frutas Vermelhas + Cápsulas LipoVitta"
                className="w-full h-full max-h-[420px] object-contain"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col">
              <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-white bg-[#E63946] px-3 py-1 rounded-full mb-3">
                Esgotado · Frutas Vermelhas
              </span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#4667B4] mb-2 leading-tight">
                Kit Shot Rush + Cápsulas LipoVitta
              </h3>
              <p className="font-sans text-[#4667B4] font-medium text-sm sm:text-base mb-3">
                Energia, vitalidade e cuidado corporal em uma rotina só.
              </p>
              <p className="font-sans text-[#555] text-sm sm:text-base mb-4">
                Une o Shot Rush sabor Frutas Vermelhas (disposição e performance) com a Cápsula LipoVitta, motor do Sistema LipoVitta por Clara Caldas.
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {["Zero açúcares", "Sem glúten", "Sem lactose", "180g", "30 cápsulas"].map((s) => (
                  <span
                    key={s}
                    className="text-[11px] sm:text-xs font-semibold text-[#4667B4] bg-[#EEF2FA] border border-[#D9E2F1] px-2.5 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-5">
                <ul className="space-y-2">
                  <li className="text-xs font-bold uppercase tracking-wide text-[#5F5F5F] mb-1">O que vem</li>
                  <li className="flex items-start gap-2 text-[#333] text-sm">
                    <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                    <span>1 Shot Rush sabor Frutas Vermelhas (180g)</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#333] text-sm">
                    <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                    <span>1 Cápsulas LipoVitta (30 cápsulas)</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="text-xs font-bold uppercase tracking-wide text-[#5F5F5F] mb-1">Pensado para</li>
                  {[
                    "Energia e disposição diária",
                    "Vitalidade e vigor na rotina",
                    "Apoio à constância no Sistema LipoVitta",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[#333] text-sm">
                      <Check className="w-4 h-4 text-[#9BAE52] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <KitIngredients productIds={["shot-rush", "capsulas"]} className="mb-5" />

              <div className="mt-auto pt-4 border-t border-[#EEF2FA] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  {promoRush.hasDiscount && (
                    <span className="inline-flex items-center gap-1.5 bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-2">
                      <Sparkles className="w-3 h-3" />
                      {promoRush.discountPct}% OFF
                    </span>
                  )}
                  <div className="flex items-center gap-3 flex-wrap">
                    {promoRush.hasDiscount && (
                      <span className="text-[#5F5F5F] line-through text-base sm:text-lg">R${formatMoney(promoRush.originalValue)}</span>
                    )}
                    <p className="text-[#4667B4] font-extrabold text-3xl sm:text-4xl leading-none">
                      R${formatMoney(promoRush.value)}
                    </p>
                    {promoRush.hasDiscount && (
                      <span className="inline-flex items-center bg-[#e8f5e0] text-[#4a7c2e] text-xs font-bold px-2.5 py-1 rounded-full">
                        Economize {formatMoney(promoRush.originalValue - promoRush.value)}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#666] mt-1">
                    ou 3x de R${formatMoney(promoRush.value / 3)} sem juros
                  </p>
                </div>
                <Button disabled variant="secondary" size="lg" className="min-h-14">
                  ESGOTADO
                </Button>
              </div>
              <p className="text-xs text-[#5F5F5F] mt-3">
                Contém Shot Rush, atualmente sem estoque.
              </p>
            </div>
          </article>
        </div>

        {/* Guarantee Block */}
        <div className="max-w-3xl mx-auto bg-white border border-[#E8ECF1] rounded-2xl p-6 text-center mb-6 shadow-sm">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Shield className="w-7 h-7 text-[#4667B4]" />
            <span className="text-lg font-bold text-[#4667B4]">Garantia de 30 dias</span>
          </div>
          <p className="text-[#555] text-sm max-w-lg mx-auto">
            Se não fizer sentido para a sua rotina, devolvemos seu dinheiro. Sem perguntas.
          </p>
        </div>

        <p className="max-w-3xl mx-auto text-[11px] text-[#5F5F5F] text-center leading-relaxed px-4">
          Este produto não é medicamento. Não substitui uma alimentação equilibrada. Não tem finalidade de diagnosticar, tratar, curar ou prevenir doenças. Gestantes, lactantes, crianças, pessoas com doenças ou em uso de medicamentos devem consultar um profissional de saúde antes do uso.
        </p>
      </div>
    </section>

  );
};

export default OfferSection;
