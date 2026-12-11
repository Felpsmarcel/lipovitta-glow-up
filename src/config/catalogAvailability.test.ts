import { describe, expect, it } from "vitest";
import { isCatalogItemAvailable } from "./catalogAvailability";

describe("Rush stock restriction", () => {
  it.each(["kit-rush", "kit-completo"])("keeps %s blocked until separately authorized", (id) => {
    expect(isCatalogItemAvailable(id)).toBe(false);
  });
  it.each(["shot-rush", "capsulas", "shot-matinal", "protocolo"])("keeps %s available", (id) => {
    expect(isCatalogItemAvailable(id)).toBe(true);
  });
});