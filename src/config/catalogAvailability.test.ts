import { describe, expect, it } from "vitest";
import { isCatalogItemAvailable } from "./catalogAvailability";

describe("catálogo liberado pelo dono", () => {
  it.each(["capsulas", "shot-matinal", "shot-rush", "protocolo", "kit-rush", "kit-completo"])("permite comprar %s", (id) => {
    expect(isCatalogItemAvailable(id)).toBe(true);
  });
});
