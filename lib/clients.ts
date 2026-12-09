/**
 * The client logo row under the hero.
 *
 * NOTE: 48 of the 49 marks on the published source list. The one that is
 * missing is on the blocked-brands list in
 * scripts/check-prohibited-titles.sh, which is checked against the exported
 * HTML and so catches it in an `alt` attribute. See `CLIENTS_NOTE` below.
 *
 * ══════════════════════════════════════════════════════════════════════════
 * READ THIS BEFORE CHANGING THE HEADING
 * ══════════════════════════════════════════════════════════════════════════
 *
 * lib/homepage.ts used to carry a note arguing that this row must NOT be a
 * logo wall, and the argument was right at the time: nine years of the work
 * was done as an employee of four companies, so the brands belonged to those
 * employers, and putting their marks on a personal site under "our clients"
 * states a commercial relationship that does not exist.
 * CONTENT-PRINCIPLES.md §1 rules that out.
 *
 * What changed is the source, not the rule. These marks are the client list
 * published by the owner's own company — the GitHub organisation this
 * repository belongs to. They are a real record of work delivered, and they
 * are his to show.
 *
 * The rule still binds the WORDS. `CLIENTS_LABEL` says "brands delivered
 * for" rather than "my clients", and `CLIENTS_NOTE` states that the
 * involvement was mixed. That is the difference between a true claim and an
 * implied one, and the whole reason the note above exists. Do not change
 * either string to something that claims a direct personal retainer with
 * forty-eight brands.
 *
 * ── The images, and why they are in colour ───────────────────────────────
 *
 * They were monochrome white for one release — the standard agency answer
 * for a dark ground — and the owner rejected it on the only test that
 * matters: the logos were not readable. He is right. Monochrome works for
 * simple wordmarks; across forty-eight brands it flattened illustrated
 * marks, filled badges and two-tone lockups into grey silhouettes.
 *
 * So the marks keep their own colours and the GROUND changes instead: each
 * sits on a white tile, with four exceptions that take a dark one (see
 * `dark` on the interface above). That is the only treatment that is
 * correct for every logo in the set regardless of how its designer drew it.
 *
 * `scripts/clients.py` is the processor and carries the method — a
 * conditional background key, a trim, and sizing by constant AREA rather
 * than height. Re-run it if the source list changes; do not hand-edit the
 * output.
 *
 * ── Order ────────────────────────────────────────────────────────────────
 *
 * Alphabetical by slug, and deliberately not "best first". A marquee shows
 * every item for the same length of time, so a ranked order buys nothing and
 * invites an argument about the ranking. The row is split in half across two
 * tracks running in opposite directions; `CLIENTS_SPLIT` is where it cuts.
 */

export interface Client {
  /** The file stem in public/assets/clients/. */
  slug: string;
  /** The brand, as it writes its own name. Used for `alt`. */
  name: string;
  /**
   * This mark needs a DARK tile instead of the white one.
   *
   * Four of the forty-eight were drawn as pale metallic or white ink for a
   * dark ground — `ozen-realtors` is pure white and renders as an empty
   * cell on a white tile. Keying their plate out would be worse, not
   * better: it is the plate that makes them legible.
   *
   * So the cell inverts rather than the logo. Four dark cells scattered
   * through a white grid read as the brands they are, which is what a
   * client wall is for; it is also closer to how each of those four
   * actually appears on its owner's own site.
   *
   * Set from measurement, not taste: a mark whose ink averages above about
   * 0.8 luminance with more than half of it above 0.82 disappears on white.
   * The four below were each rendered on both grounds and looked at.
   */
  dark?: true;
}

export const CLIENTS: readonly Client[] = [
  { slug: 'africa-fashion-house', name: 'Africa Fashion House' },
  { slug: 'al-maha-optical', name: 'Al Maha Optical' },
  { slug: 'aljazira-supermarket', name: 'Al Jazira Supermarket' },
  { slug: 'arkarise', name: 'Arkarise' },
  { slug: 'aura-realtors', name: 'Aura Realtors', dark: true },
  { slug: 'auriga', name: 'Auriga' },
  { slug: 'bangpromo', name: 'Bangpromo' },
  { slug: 'bratz', name: 'Bratz' },
  { slug: 'buykriya', name: 'BuyKriya' },
  { slug: 'car-decor', name: 'Car Decor' },
  { slug: 'cybermart', name: 'Cybermart' },
  { slug: 'esr', name: 'ESR' },
  { slug: 'faye', name: 'Faye' },
  { slug: 'future-roots', name: 'Future Roots' },
  { slug: 'goodees', name: 'Goodees' },
  { slug: 'indian-beautiful-art', name: 'Indian Beautiful Art' },
  { slug: 'kajol-raswwan', name: 'Kajol R. Paswwan' },
  { slug: 'knectt', name: 'Knectt' },
  { slug: 'modern-fabrics', name: 'Modern Fabrics' },
  { slug: 'myesuq', name: 'MyesuQ' },
  { slug: 'nateeva', name: 'Nateeva' },
  { slug: 'neysa', name: 'Neysa' },
  { slug: 'nobaj', name: 'Nobaj' },
  { slug: 'office-khojo', name: 'Office Khojo' },
  { slug: 'only-for-organic', name: 'Only For Organic Madhupur' },
  { slug: 'orgo-manya', name: 'Orgo Manya' },
  { slug: 'ozen-infiniacity', name: 'Ozen Infinia City', dark: true },
  { slug: 'ozen-realtors', name: 'Ozen Realtors', dark: true },
  { slug: 'power', name: 'Powerlook' },
  { slug: 'promomilia', name: 'Promomilia' },
  { slug: 'prozo', name: 'Prozo' },
  { slug: 'regal', name: 'Regal' },
  { slug: 's3-buy', name: 'S3 Buy' },
  { slug: 'sbl-mobile-tyres', name: 'SBL Mobile Tyres' },
  { slug: 'shelf-additions', name: 'Shelf Additions' },
  { slug: 'shreeji-ventures', name: 'Shreeji Ventures' },
  { slug: 'smp-global-stone', name: 'SMP Global Stone' },
  { slug: 'sure-safety', name: 'Sure Safety' },
  { slug: 'synergy', name: 'Synergy' },
  { slug: 'tescon-green', name: 'Tescon Green' },
  { slug: 'the-delta-group', name: 'The Delta Group', dark: true },
  { slug: 'the-dj-shop', name: 'The DJ Shop' },
  { slug: 'unicore', name: 'Unicore Apparel' },
  { slug: 'washrooms-and-beyond', name: 'Washrooms and Beyond' },
  { slug: 'wayuvega', name: 'Wayuvega' },
  { slug: 'wear91', name: 'Wear91' },
  { slug: 'woodminimum', name: 'Woodminium' },
  { slug: 'yesssworks', name: 'YesssWorks' },
] as const;

/**
 * The directory the marks are served from, and why it has a number in it.
 *
 * ── The bug this exists to prevent ───────────────────────────────────────
 *
 * The logos shipped once as white monochrome and once in colour, under the
 * same filenames. Vercel serves everything in public/ with
 * `cache-control: public, max-age=31536000, immutable`, so the second
 * deploy changed nothing a visitor could see: the CDN kept handing out the
 * white files for a year, and because the new design puts them on WHITE
 * tiles, forty-four of the forty-eight cells rendered as empty rectangles
 * on the live site. The build was green, the local render was correct, and
 * the page was blank. `immutable` means it.
 *
 * A static export has no content hashing for files in public/, so the only
 * thing that can bust that cache is a different URL. The version lives in
 * the path rather than as a `?v=` query because some CDNs and some proxies
 * strip or ignore query strings on static assets, and a path segment
 * cannot be ignored by anything.
 *
 * ── The rule ─────────────────────────────────────────────────────────────
 *
 * If you re-run scripts/clients.py and the OUTPUT changes in any way — new
 * marks, different colours, different sizing — bump this and move the files
 * to match. Not bumping it ships a deploy that does nothing.
 */
export const CLIENTS_VERSION = 'v2';

/** The src for a mark, versioned. Never build this path by hand. */
export function clientLogo(slug: string): string {
  return `/assets/clients/${CLIENTS_VERSION}/${slug}.webp`;
}

/** The heading. See the note at the top of this file. */
export const CLIENTS_LABEL = 'Brands delivered for';

/**
 * The qualifier, and the reason the heading above is allowed to exist.
 *
 * One sentence, under the row, stating what the relationship actually is.
 * Without it the row implies forty-eight direct personal retainers; with it
 * the row is a true statement about delivered work.
 *
 * ── Why it does not name the company ─────────────────────────────────────
 *
 * It did, and the build rejected it. scripts/check-prohibited-titles.sh
 * keeps four historical company names off this site entirely — "Raulji
 * Technologies", "Raulji Group", "Ariya InfoTech" and "Nxtby" — checked
 * against the EXPORTED HTML, so a template, an alt attribute or a schema
 * field cannot smuggle one in. The rule comes from section 4 of the brand
 * brief and the reason is the whole positioning of this site: it is a
 * person, not an agency, and an agency name next to a forty-eight-logo wall
 * turns it into one.
 *
 * So the sentence does the same job without the name: it says the
 * involvement was mixed. That is the honest part — "lead developer on some,
 * part of a delivery team on others" is what makes the row a record rather
 * than a claim of forty-eight personal retainers.
 *
 * If the company IS to be named here, that is an owner decision about the
 * brand brief, and the place to make it is the BRANDS list in
 * scripts/check-prohibited-titles.sh plus section 4 of the guideline — not
 * by working around a gate that exists on purpose.
 */
export const CLIENTS_NOTE =
  'Platforms delivered for brands across India, the UK, the Gulf and Africa. Lead developer on some, part of a delivery team on others.';
