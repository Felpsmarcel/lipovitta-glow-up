/** Movimento LipoVitta — comunidade por assinatura (checklist atualizado). */
export const MOVIMENTO_CONFIG = {
  name: "Movimento LipoVitta",
  priceCents: 2990,
  /** Link de checkout recorrente da Yampi. Vazio = botão desativado até o link oficial ser confirmado. */
  checkoutUrl: "",
} as const;

export const formatMovimentoPrice = (cents: number = MOVIMENTO_CONFIG.priceCents) =>
  (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Aceita apenas checkout HTTPS no domínio seguro da LipoVitta (Yampi). */
export const getMovimentoCheckoutUrl = (raw: string = MOVIMENTO_CONFIG.checkoutUrl): string | null => {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && u.hostname === "seguro.lipovitta.site" ? u.toString() : null;
  } catch {
    return null;
  }
};
