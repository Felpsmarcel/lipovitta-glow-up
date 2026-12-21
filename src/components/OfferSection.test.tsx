import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import OfferSection from "./OfferSection";

const { track } = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock("@/lib/tracking", () => ({ trackCtaClick: track }));
vi.mock("@/lib/metaPixel", () => ({ trackEvent: vi.fn() }));
vi.mock("@/context/PreBlackCampaignContext", () => ({ usePreBlackCampaign: () => ({ phase: "teaser" }) }));
vi.mock("@/hooks/useScrollAnimation", () => ({ useScrollAnimation: () => ({ current: null }) }));
vi.mock("@/components/ui/ResponsiveImage", () => ({ ResponsiveImage: () => null }));
vi.mock("@/components/IngredientsAccordion", () => ({ default: () => null, KitIngredients: () => null, NutritionAccordion: () => null }));

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); track.mockReset(); });

describe("Protocolo Favorito por sabor", () => {
  it.each([
    ["abacaxi", "Abacaxi", "https://seguro.lipovitta.site/b/OLARB2GZLVK0"],
    ["limao", "Limão", "https://seguro.lipovitta.site/b/JP74XU7YP0GG"],
    ["tangerina", "Tangerina", "https://seguro.lipovitta.site/b/GJIS14XKB1KO"],
  ])("abre o checkout correto para %s mantendo o preço de 474,30 reais", (flavorId, flavor, checkoutUrl) => {
    const trackedUrl = `${checkoutUrl}?utm_source=instagram&sabor=${flavorId}`;
    track.mockReturnValue({ eventId: "test", url: trackedUrl });
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<OfferSection />);
    const buy = screen.getByRole("button", { name: "ESCOLHER PROTOCOLO FAVORITO" });
    expect(buy).toBeDisabled();
    fireEvent.click(document.getElementById(`protocolo-sabor-${flavorId}`)!);
    expect(buy).toBeEnabled();
    fireEvent.click(buy);
    expect(track).toHaveBeenCalledWith(expect.objectContaining({ checkoutUrl, flavorId, flavor, value: 474.3, eventName: "InitiateCheckout" }));
    expect(open).toHaveBeenCalledWith(trackedUrl, "_blank", "noopener");
  });
});