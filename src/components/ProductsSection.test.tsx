import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProductsSection from "./ProductsSection";

const { track } = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock("@/lib/tracking", () => ({ trackCtaClick: track }));
vi.mock("@/context/PreBlackCampaignContext", () => ({ usePreBlackCampaign: () => ({ phase: "teaser" }) }));
vi.mock("@/hooks/useScrollAnimation", () => ({ useScrollAnimation: () => ({ current: null }) }));
vi.mock("@/components/ui/ResponsiveImage", () => ({ ResponsiveImage: () => null }));
vi.mock("@/components/IngredientsAccordion", () => ({ default: () => null, NutritionAccordion: () => null }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); track.mockReset(); });
describe("restocked Shot Rush checkout", () => {
  it("opens the existing checkout directly at R$225 with tracking and no gift", () => {
    const checkoutUrl = "https://seguro.lipovitta.site/b/9LRFVAL976CC";
    const trackedUrl = `${checkoutUrl}?utm_source=meta&utm_term=eid_test`;
    track.mockReturnValue({ eventId: "test", url: trackedUrl });
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ProductsSection />);
    fireEvent.click(screen.getByRole("button", { name: "COMPRAR SHOT RUSH" }));
    expect(track).toHaveBeenCalledWith({ checkoutUrl, location: "complemento_shot_rush", label: "COMPRAR SHOT RUSH", productName: "Shot Rush Pré-Treino", sku: "9LRFVAL976CC", value: 225, eventName: "InitiateCheckout" });
    expect(open).toHaveBeenCalledWith(trackedUrl, "_blank", "noopener");
  });
});