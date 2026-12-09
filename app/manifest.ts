import type { MetadataRoute } from 'next';
import { NAME, ROLE } from '../lib/identity';
import { HOME_DESCRIPTION } from '../lib/schema-brand';

/**
 * The web app manifest.
 *
 * ── Why a personal site has one ──────────────────────────────────────────
 *
 * Not to be installable — this is a document, not an app, and nothing here
 * asks to be launched from a home screen. It exists because without it the
 * two things that DO read it fall back to something worse:
 *
 *   Android "Add to home screen" makes an icon out of a screenshot of the
 *   page, which for a dark site is a black square.
 *
 *   The address bar and task switcher on Android Chrome read `theme_color`
 *   from here, not from the <meta> tag, so without it the browser chrome
 *   around a charcoal page stays white.
 *
 * `display: 'browser'` rather than `standalone`, deliberately. Declaring
 * standalone tells the OS this should open chromeless, and a reader who
 * saves a link to a portfolio wants the back button and the URL bar. The
 * manifest is here to supply an icon and a colour, not to capture a tab.
 *
 * ── The strings ──────────────────────────────────────────────────────────
 *
 * Composed from lib/identity.ts for the reason that file exists: the
 * manifest is one more surface that states who this person is, and it is
 * exactly the kind of place a positioning line is written out by hand once
 * and then left behind when the positioning moves.
 *
 * `background_color` is the charcoal and not white: it is the colour the OS
 * paints behind the icon on a splash, and a white flash in front of a dark
 * site is the one thing this file can get visibly wrong.
 */
/**
 * Required by `output: 'export'`.
 *
 * A manifest is a ROUTE in the App Router, not a static file, so with a
 * static export Next refuses to build it until it is told the route has no
 * request-time behaviour: "export const dynamic = force-static not
 * configured on route /manifest.webmanifest". This function reads only
 * module-scope constants, so it is static by construction and the
 * declaration is a formality — but it is a formality that fails the build
 * when it is missing.
 */
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${NAME} — ${ROLE}`,
    short_name: NAME,
    description: HOME_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#101113',
    theme_color: '#101113',
    icons: [
      /* `maskable` as well as `any`: Android crops an icon to whatever
         shape the launcher uses, and an icon not declared maskable gets
         shrunk inside a white circle instead. The monogram sits well
         inside the safe area, so one file serves both purposes. */
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
