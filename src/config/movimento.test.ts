import { describe, expect, it } from "vitest";
import { MOVIMENTO_CONFIG, formatMovimentoPrice, getMovimentoCheckoutUrl } from "./movimento";

describe("Movimento LipoVitta", () => {
  it("custa R$ 29,90 por mês", () => {
    expect(MOVIMENTO_CONFIG.priceCents).toBe(2990);
    expect(formatMovimentoPrice().replace(/\s/g, " ")).toBe("R$ 29,90");
  });
  it("só aceita checkout da Yampi LipoVitta", () => {
    expect(getMovimentoCheckoutUrl("https://seguro.lipovitta.site/b/ABC")).toBe("https://seguro.lipovitta.site/b/ABC");
    expect(getMovimentoCheckoutUrl("https://outro.site/b/ABC")).toBeNull();
    expect(getMovimentoCheckoutUrl("")).toBeNull();
  });
});
