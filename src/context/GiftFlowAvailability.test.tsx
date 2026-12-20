import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GiftFlowProvider, useGiftFlow } from "./GiftFlowContext";
import { MemoryRouter } from "react-router-dom";
import { PreBlackCampaignProvider } from "./PreBlackCampaignContext";

const wrapper = ({ children }: { children: React.ReactNode }) => <MemoryRouter><PreBlackCampaignProvider><GiftFlowProvider>{children}</GiftFlowProvider></PreBlackCampaignProvider></MemoryRouter>;

afterEach(cleanup);

describe("seleção do catálogo reativado", () => {
  it.each(["capsulas", "shot-matinal", "shot-rush", "protocolo", "kit-rush", "kit-completo"])("aceita %s nos caminhos alternativos", (id) => {
    const { result } = renderHook(useGiftFlow, { wrapper });
    act(() => result.current.selectKit({ id, name: id, productCount: 1, checkoutUrl: "https://example.com" }));
    expect(result.current.selectedKit).toMatchObject({ id });
  });
  it("preserva o sabor ao selecionar o Kit Completo", () => {
    const { result } = renderHook(useGiftFlow, { wrapper });
    act(() => result.current.selectKit({ id: "kit-completo", name: "Kit Completo", productCount: 3, checkoutUrl: "https://example.com", flavor: "Limão", flavorId: "limao", requiresFlavor: true }));
    expect(result.current.selectedKit).toMatchObject({ id: "kit-completo", flavor: "Limão", flavorId: "limao", requiresFlavor: true });
  });
});
