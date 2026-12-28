import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { UIProvider } from '../components/ui-context';
import { GA_MEASUREMENT_ID, SITE_URL } from '../lib/site';
import './globals.css';
/* The shared editorial page system. Imported here, not per page: the nav and
   the footer are built out of it and they render on every route, including the
   ones that do not wrap their body in `.yr-page`. */
import './home.css';
/* The home system: the floating header and every homepage section.
   Imported here rather than in app/page.tsx because the header it styles
   renders on every route. */
import './mh.css';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE TYPE SYSTEM — three faces doing three jobs, and one doing a fourth
 * ══════════════════════════════════════════════════════════════════════════
 *
 * This file is the only place a face is loaded. app/globals.css fixes what
 * each one is FOR, and tailwind.config.ts is the only place a size exists.
 *
 *   Manrope          display. 200-800 variable. Every h1/h2/h3, every
 *                    numeral set as a graphic, every button label and the
 *                    wordmark. Nothing else.
 *   Inter            body. 400/500, 17-18px, line-height 1.65, measure
 *                    capped at 65ch. Every sentence and every field.
 *   JetBrains Mono   labels, eyebrows and tags ONLY. 500, uppercase, 12px,
 *                    letter-spacing 0.12em. Never a sentence.
 *   Instrument Serif italic 400, and nothing else. One emphasised run per
 *                    display heading. See below for why a fourth face earns
 *                    its request.
 *
 * ── Six families went to four ────────────────────────────────────────────
 *
 * This file loaded SIX: Plus Jakarta Sans, Inter and JetBrains Mono for the
 * site, and Geist, Geist Mono and Instrument Serif again for the homepage,
 * which had been rebuilt to a reference design that was Geist throughout.
 * The note that stood here defended that split on the grounds that one
 * page's reference design is not a reason to re-type the other eighty-five.
 *
 * That was the right conclusion from the wrong premise. The premise was
 * that the homepage should keep the reference's typography; the brief now
 * says the reference is inspiration and the identity has to be Yuvraj's
 * own. With that gone there is nothing left to defend, and what remained
 * was a reader crossing from / to /about/ and changing typeface mid-visit
 * while the browser fetched two sans families to render one site.
 *
 * Manrope replaces both display faces. It is the brief's own first choice
 * and it is the better one for this page: its 200 weight is a genuine
 * hairline at 184px, which is the weight a luxury-editorial headline is
 * actually set in, and Plus Jakarta Sans has no cut that light. One
 * variable file covers 200 through 800, so the hairline display line and
 * the 700 emphasis half of a heading are the same request.
 *
 * ── Why Instrument Serif survived the cut ────────────────────────────────
 *
 * Because a fourth face that is italic-only, 400-only and latin-only is
 * about 15 KB, and it is the one thing on the page a sans cannot do: the
 * emphasised run inside a display heading needs to change VOICE, not just
 * weight, or it reads as a bolder version of the same sentence. Dropping
 * to three faces and setting that run in Manrope 200 was tried and the
 * heading lost its hinge. It is loaded for one treatment and used for one
 * treatment.
 *
 * ── Why the CSS variables are named for the ROLE now ─────────────────────
 *
 * They were named for the file — `--font-jakarta`, `--font-geist` — and
 * app/globals.css mapped them onto roles. With one face per role the
 * indirection has nothing left to absorb, so the variables below are
 * `--font-display-src`, `--font-body-src`, `--font-mono-src` and
 * `--font-serif-display`, and globals.css maps those onto `--font-heading`,
 * `--font-body` and `--font-mono` plus every legacy alias the templates
 * still ask for (`--font-manrope`, `--font-sans`, `--font-serif`).
 *
 * That indirection is why this swap is two files and not a find-and-replace
 * across 400+ `font-manrope` and `font-serif` class names on 89 routes.
 *
 * ── Loading cost ─────────────────────────────────────────────────────────
 *
 * Four files, two variable (one request each for their whole range, no
 * synthesised weights) and two pinned to a single cut, `display: 'swap'` on
 * all four.
 *
 * All four are preloaded, and that was tested rather than assumed: taking
 * the two single-cut faces off the preload list to clear 37 KB from the
 * critical path left Largest Contentful Paint exactly where it was (3.3s)
 * and moved First Contentful Paint the wrong way, 1.1s to 1.5s, because
 * the browser then discovered them from the stylesheet instead of from
 * the document. Measured, reverted, written down so it is not tried twice.
 *
 * `adjustFontFallback` is left at its default (on). next/font
 * computes a size-adjusted local fallback per face, which is what keeps the
 * swap from costing layout shift. CLS measured 0 before this change and has
 * to stay there.
 */
/**
 * ── Geist for both roles, which is one face fewer, not one more ─────────
 *
 * Manrope set the display and Inter set the sentences. The owner asked for
 * the typography of a reference site to be matched exactly, and that site
 * runs Geist for BOTH, with Geist Mono for its labels.
 *
 * Measured off the reference at five widths rather than eyeballed:
 *
 *   display   Geist 600, clamp(54px, 10.6vw, 184px), line-height 0.86,
 *             letter-spacing -0.045em. The floor binds at 390 and the
 *             ceiling at 1920; 768, 1280 and 1440 all land on exactly
 *             10.60vw, which is what identifies it as one clamp and not
 *             a set of breakpoints.
 *   body      Geist 400, clamp(17px, 1.35vw, 20px), line-height 1.5.
 *   labels    Geist Mono 500, uppercase, tracked.
 *
 * Both roles keep their own CSS variable. `--font-display-src` and
 * `--font-body-src` now resolve to the same family, and that is the point
 * of leaving them separate: every rule in four stylesheets still says which
 * ROLE it is setting, so giving the display its own face again later is a
 * change to this file alone rather than a search across the site.
 *
 * The face count goes from three to two, and the request count with it.
 * This file once loaded six, which is the fault the note above records;
 * matching the reference happens to move in the same direction.
 */
/* ── No `weight` array, and that is the whole point ──────────────────
   Listing weights makes next/font fetch a STATIC cut per weight. This
   did, and the result was three Geist files registering as four
   separate faces (Geist 300, 400, 500, 600) where the reference
   registers exactly one: `Geist 300 700`, a single variable file
   carrying the whole axis.

   Every other font property on the headline already matched the
   reference to the character. The faces did not, and a static 600 and
   a variable axis interpolated to 600 are not required to rasterise
   identically. Omitting `weight` is what asks for the variable file. */
/* ── The three faces, which are the owner's design's three faces ─────────
   The /hire/ /pricing/ /how-we-work/ /resume/ /certifications/ design he
   supplied loads exactly these:

     Plus Jakarta Sans  600/700/800   every heading
     Inter              400/500/600   every sentence and field
     JetBrains Mono     400/500/600   eyebrows, labels and tags

   The site was running Geist for the first two and Geist Mono for the
   third. Two of those three were already a near match in metrics and one
   was not: Geist Mono is narrower than JetBrains Mono, and the eyebrows
   are uppercase and tracked, so that one swap moves real width around.
   See the overflow note in the commit.

   This is the change the role-named variables were built for. The note
   further up this file says repointing them is "one line to reverse", and
   it is still true: these three calls are the only place the site names a
   font file, and 400+ `font-manrope` and `font-display` call sites across
   89 routes resolve through globals.css without being touched.

   No `weight` on the first two, deliberately, for the reason the previous
   note gave: listing weights makes next/font fetch a STATIC cut per weight
   and register them as separate faces. Omitting it asks for the single
   variable file, which covers the whole range in one request. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display-src',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body-src',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono-src',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  /* Italic only, 400. It sets exactly one run per display heading and the
     pull quote in the about section; the roman is never used, so it is not
     requested. */
  weight: ['400'],
  style: ['italic'],
  variable: '--font-serif-display',
});

/* The charcoal ground, so the browser chrome matches the page.
   Literal rather than var(--ink): this is serialised into a <meta> tag at
   build time, where a custom property has nothing to resolve against. Keep
   in sync with --ink in app/globals.css. */
export const viewport: Viewport = { themeColor: '#101113' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: 'Yuvraj Raulji', url: SITE_URL }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const isProd = process.env.NODE_ENV === 'production';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* `suppressHydrationWarning` below is for <html>'s ATTRIBUTES, not its
     tree: the pre-paint script at the foot of this file sets `data-theme` and
     `data-rv` on <html> before React loads, which is the whole point of it
     running there, and React then reports the two attributes it did not
     render as a hydration mismatch on every page load in dev. The warning is
     a false positive, and it buried a real one — the homepage form stealing
     focus on mount — under its own stack trace. */
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} ${instrument.variable}`}
    >
      <body className="bg-ground text-ink font-body overflow-x-hidden">
        {/* The GTM noscript iframe stood here. It went with the container.
            See the note above the tag scripts at the bottom of this file. */}
        <UIProvider>{children}</UIProvider>

        {/*
          Scroll-reveal failsafe.

          The reveals write `opacity:0` into the server-rendered HTML and rely
          on the bundle hydrating and an IntersectionObserver firing to clear
          it. When that does not happen, and it does not on a failed chunk, a
          blocked script or a tab Chrome has throttled the observer in, the
          reader gets a painted but empty page and reads it as still loading.
          The <noscript> block only covers scripting being switched off, which
          is the one case that never actually happens in the wild.

          This only touches elements that are in the viewport and still
          invisible after two seconds, so it can never reveal below-the-fold
          content early and never fights a reveal that is working. The hero
          does not rely on it at all: that animates from CSS and carries no
          .yr-rv marker.

          A client navigation swaps the page under this script, so a
          MutationObserver arms it again for whatever arrived. Without that, a
          reader who had scrolled one page to its end (which retires the
          listeners) got the next one with everything below the fold hidden.

          Raw script rather than next/script, deliberately. It has to survive
          the framework runtime not arriving, which is the failure it exists
          for.

          The second half is the smooth-scroll opt-in. `scroll-behavior: smooth`
          used to sit on `html` unconditionally, which meant the App Router's
          scroll-to-top on every client navigation was *animated*: leaving a long
          page scrolled the reader all the way back up before the next page
          appeared, which reads as a broken navigation rather than a nicety.

          Smooth is now a class, added here only for a click on a link whose
          target is a fragment on the page you are already on, and dropped a
          second later. Route changes land instantly; anchors still glide. The
          listener is delegated on the document and capturing, so it survives
          every client-side navigation without re-binding, and it costs no
          bundle.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('yr-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}})();(function(){var d=document.documentElement;d.setAttribute('data-rv','on');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches){d.removeAttribute('data-rv');return}}catch(e){}var q=function(){return document.querySelectorAll('.yr-rv:not(.yr-in)')};function sweep(){var n=q(),h=innerHeight,k=0;for(var i=0;i<n.length;i++){if(n[i].getBoundingClientRect().top<h){n[i].classList.add('yr-in');k++}}return n.length-k}var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting||e.intersectionRatio>0){e.target.classList.add('yr-in');io.unobserve(e.target)}}},{threshold:0.1}):null;function observe(){if(!io)return;var n=q();for(var i=0;i<n.length;i++)io.observe(n[i])}var t=0;function onScroll(){if(t)return;t=1;requestAnimationFrame(function(){t=0;if(sweep()===0){removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);on=0}})}var on=0;function arm(){if(!on){on=1;addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll)}}var m=0;function start(){sweep();observe();arm();if('MutationObserver' in window)new MutationObserver(function(){if(m)return;m=1;requestAnimationFrame(function(){m=0;if(q().length){sweep();observe();arm()}})}).observe(document.body,{childList:true,subtree:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();addEventListener('load',function(){sweep();observe()});addEventListener('pageshow',sweep);})();(function(){addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-rail]');if(!b)return;var r=document.getElementById(b.getAttribute('data-rail'));if(!r)return;var c=r.firstElementChild;if(!c)return;var step=c.getBoundingClientRect().width+parseFloat(getComputedStyle(r).columnGap||'0');r.scrollBy({left:step*parseInt(b.getAttribute('data-dir'),10),behavior:'smooth'});});})();(function(){var n=document.querySelectorAll('.mh-count');if(!n.length)return;var red=false;try{red=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(red||!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);var m=(el.textContent||'').match(/^([0-9.]+)(.*)$/);if(!m)return;var to=parseFloat(m[1]),suf=m[2],dec=(m[1].split('.')[1]||'').length,t0=0;function step(t){if(!t0)t0=t;var k=Math.min((t-t0)/900,1);var v=to*(1-Math.pow(1-k,3));el.textContent=v.toFixed(dec)+suf;if(k<1)requestAnimationFrame(step);else el.textContent=m[1]+suf;}el.textContent='0'+suf;requestAnimationFrame(step);});},{threshold:0.4});n.forEach(function(e){io.observe(e)});})();(function(){if(!matchMedia('(pointer: fine)').matches)return;var t=0,e=null,x=0,y=0;addEventListener('pointermove',function(v){var c=v.target&&v.target.closest&&v.target.closest('.mh-spot');if(!c)return;e=c;x=v.clientX;y=v.clientY;if(t)return;t=1;requestAnimationFrame(function(){t=0;if(!e)return;var r=e.getBoundingClientRect();e.style.setProperty('--spot-x',(x-r.left)+'px');e.style.setProperty('--spot-y',(y-r.top)+'px');});},{passive:true});})();(function(){var m,d=document.documentElement;addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}if(!u.hash||u.origin!==location.origin||u.pathname!==location.pathname)return;d.classList.add('yr-smooth');clearTimeout(m);m=setTimeout(function(){d.classList.remove('yr-smooth')},1000)},true)})();",
          }}
        />
        {/*
          Conversion tracking for the routes a reader leaves by.

          Delegated on the document, capturing, and written as a raw script for
          the same reason the block above is: it costs no bundle and it survives
          every client-side navigation without re-binding. The alternative was
          an onClick on every call to action, which would have turned a few
          dozen server components into client components to record a click.

          Form submissions are not here. Those fire from lib/lead.ts, which is
          the one path both the /contact/ form and the enquiry modal go through,
          so a submission is counted once wherever it was sent from.

          `wa.me` is counted as a conversion rather than as a CTA click because
          on this site it is one: the WhatsApp link is a real way a reader
          starts a conversation, not a step toward one.

          The booking call to action fires `consultation_cta_click`, not
          `consultation_booked`, and it is deliberately not a conversion. There
          is no scheduling step on the site yet: "Book a 30-minute consultation"
          resolves to an on-page anchor or to WhatsApp, so a click means a
          reader wanted to book and could not. Counting that as a booking would
          put the exact number we need to see into the column that hides it.
          When a real booking destination exists, `consultation_booked` fires
          on arrival there and becomes the conversion.

          Three events were added with the repositioning, and each is a
          conversion the brief asks to be able to count:

            resume_download     any link to the CV file, wherever it is. Keyed
                                off the href rather than a class, so a link
                                added on a new page is counted without the
                                author remembering to mark it up.
            linkedin_click      an outbound click to the LinkedIn profile. It
                                was invisible: `wa.me` was matched and
                                linkedin.com was not, so the second-largest
                                way a recruiter makes contact counted as
                                nothing.
            project_view        a click through to a case study. `destination`
                                carries the slug, so the per-project numbers
                                the brief asks for fall out of one event.

          `contact_cta_click` was added after testing every rule above against
          the live tag and finding that the site's most prominent conversion
          action fired nothing at all. The last rule here is a fallback keyed
          on the `yr-btn` class, and no link to /contact/ carries it: the
          header call to action uses HEADER_CTA_CLASS, the bar above it uses a
          mono underline, and the homepage hero uses its own `Cta`. So the
          header button on all 89 pages, the "Start a project" link beside it
          and "Hire Me for Your Project" in the hero were all untracked, which
          is the top of the funnel on a site whose objective is enquiries.

          Keyed off the destination rather than a class, for the reason
          `resume_download` is: a new call to action on a new page is counted
          without the author remembering to mark it up.

          `data-event` is honoured first where a link declares it, so a page
          can name its own event without this script needing to know about it.

          ── Why `p()` calls gtag and not dataLayer ──────────────────────────

          It pushed `{ event: name, ... }` to `dataLayer`, which is GTM's
          object format, and gtag.js does not read it. Every one of the nine
          events above was therefore recorded into nothing: no WhatsApp tap,
          no phone tap, no email click, no resume download and no project view
          has ever reached GA4 from this site.

          The reason it went unnoticed is that the push itself always
          succeeds. `dataLayer` exists, the array grows, nothing throws, and
          the only way to see the failure is to watch for the collect request
          that never arrives.

          The container was audited to settle which path is live. GTM-TNKVWXJ5
          contains no GA4 tag: its published JavaScript does not mention the
          measurement ID. Blocking gtag.js and leaving GTM in place produces
          zero GA4 hits; blocking GTM and leaving gtag.js produces the full
          set. So gtag is the live path and this now calls it, falling back to
          the container's format when gtag is absent. Same change, same
          reasoning, as lib/analytics.ts; the note there has the measurements.

          The container has since been removed from the page entirely, for
          the reason set out below. The `dataLayer` fallback stays: it costs
          one line and it is what makes this code correct again the day a
          container is reintroduced.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function p(e,o){o=o||{};o.page_path=location.pathname;if(typeof window.gtag==='function'){window.gtag('event',e,o);return}window.dataLayer=window.dataLayer||[];o.event=e;window.dataLayer.push(o)}addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href],button');if(!a)return;var c=a.cloneNode(true);c.querySelectorAll('[aria-hidden=true]').forEach(function(x){x.remove()});var t=(c.textContent||'').trim().slice(0,80);var h=a.getAttribute('href')||'';var d=a.getAttribute('data-event');if(d)return p(d,{cta_text:t,destination:h});if(h.indexOf('mailto:')===0)return p('email_click');if(h.indexOf('tel:')===0)return p('phone_click');if(h.indexOf('wa.me')>-1)return p('whatsapp_click',{cta_text:t});if(h.indexOf('linkedin.com')>-1)return p('linkedin_click',{cta_text:t,destination:h});if(h.indexOf('/contact/')===0||h.indexOf('#contact')>-1)return p('contact_cta_click',{cta_text:t,destination:h});if(/\\.pdf(\\?|$)/i.test(h))return p('resume_download',{cta_text:t,destination:h});if(/^\\/work\\/[^/]+\\//.test(h))return p('project_view',{cta_text:t,destination:h});if(/^\\/pricing\\//.test(h))return p('pricing_view',{cta_text:t,destination:h});if(/^\\/(services\\/[^/]+|magento|shopify|woocommerce|nextjs|headless-commerce)\\/$/.test(h))return p('service_view',{cta_text:t,destination:h});if(/book/i.test(h)||/book\\s*(a\\s*)?30/i.test(t))return p('consultation_cta_click',{cta_text:t,destination:h});if(/(yr|mh)-btn/.test(String(a.className||'')))p('cta_click',{cta_text:t,destination:h})},true)})();",
          }}
        />
        {/*
          One tagging path, which is gtag.js.

          GTM-TNKVWXJ5 loaded on every production page beside it. The
          container was fetched and read on 19 Nov 2026, not inferred:

            https://www.googletagmanager.com/gtm.js?id=GTM-TNKVWXJ5
            "tags":[]   "rules":[]

          It is empty. No GA4 tag, no Ads tag, no pixel, nothing. It cost
          every visitor a connection to googletagmanager.com and a 335 KB
          script that fires nothing, on a site where the article pages were
          already the heaviest thing a mobile reader downloads.

          Removing it also removes the standing hazard the note below used to
          describe: with both loaded, adding a GA4 tag to the container would
          have doubled every page view silently.

          The container is not deleted and the ID is still recorded in
          lib/site.ts. If it is ever given tags, this snippet comes back as
          four lines, and the GA4 config below comes out in the same release.
        */}
        {isProd && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
