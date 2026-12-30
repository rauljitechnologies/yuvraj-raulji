# Platform pages, starting with /shopify/

**Why:** the inner pages should have the look and feel of the inner pages on
rauljitechnologies.com. Approved by Yuvraj on 2026-12-30.

**Approach:** a new template for platform pages, used by /shopify/ first. The
alternatives were restyling `TechnologyPage` for every platform at once, which
risks nine pages on an unseen design, and keeping crimson everywhere, which
loses the feel of a page with its own colour.

**The page**

- Headline on the platform's own colour beside one clear photograph of Yuvraj,
  with nothing on top of the photograph. Example store screens sit in the
  section below, on tabs.
- Projects on tabs, problems as a picker, four drawn interface cards, the
  process on tabs over photographs, and the enquiry form on the page itself
  beside Yuvraj's portrait.
- Each platform has a colour: green for Shopify, orange for Magento.
  On orange the hero's main button is white, because crimson does not show there. Other buttons, header and footer stay
  crimson.

**Limits**

- The content in lib/technology.ts, the URL, metadata and schema do not change.
- No label above a heading and no 01, 02, 03.
- No invented figures, reviews or client logos. The store screens are examples
  and the page says so.
- Other platforms keep `TechnologyPage` until Yuvraj has approved this page.

**All platforms (2026-12-30)**

The other nine pages use the same design: WooCommerce purple, WordPress blue,
headless teal, Next.js graphite, Mixpanel indigo, AI commerce royal blue, AI
search bronze, AI automation steel, digital transformation cocoa. A page's
colour, portraits, example screens and drawings are one entry in
`components/platform/looks.ts`; its palette is one block in `app/platform.css`.

**Service and hire pages (2026-12-30)**

The services under a platform take the platform's colour. The `/services/` pages
take the colour of their subject, set in `components/platform/service-looks.ts`.
`/services/` is graphite and `/hire/` is blue. They have no example screens; the
problem picker shows a photograph instead. The shared pieces are in
`components/platform/parts.tsx`.

**Every other inner page (2026-12-30)**

Work, insights, pricing, contact, expertise and the rest use the same hero,
answer band, cards, process tabs and form, from `components/platform/parts.tsx`.
Project and article pages show their own picture in the hero in place of the
portrait. The homepage and /about/ keep their own designs.
