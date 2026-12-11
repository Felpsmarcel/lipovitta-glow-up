# Project architecture

- Keep stock restrictions in `src/config/catalogAvailability.ts` and enforce them in the gift-selection flow; unavailable bundles must not reach checkout through alternate selection paths.
- Render standalone products through the shared `ProductsSection` and use the tracked direct checkout path while gifts are disabled, so purchases never depend on an absent gift section.

- Keep public B2B offers and integer-cent simulation rules in `src/config/partnerOffers.ts`; `/parceiros` reuses `PartnerForm` with optional interest props and the existing application flow to preserve affiliate compatibility.
- Scope partner design tokens and styles to `.partners-page`; B2B presentation must not affect retail or subscription surfaces.

- Keep the Pré Black campaign configuration and countdown rules in `src/config/preBlack.ts`; a single source prevents inconsistent dates and unconfirmed WhatsApp destinations.
- Scope Pré Black styles and native motion to its page and dedicated hook/components; existing pages and tracking flows must remain unaffected.
- Keep `/black` as a redirect to `/pre-black` preserving query and hash, so campaign links share one page and retain attribution.- Keep campaign-insight sales aggregation in `supabase/functions/campaign-insights/aggregate.ts` (pure, vitest-covered); only paid, non-test, non-canceled orders may reach the AI, never customer PII.
