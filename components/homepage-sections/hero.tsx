import Link from 'next/link';
import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  Bot,
  Boxes,
  Code2,
  LayoutTemplate,
  Plug,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  User,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { HERO_METRICS } from '../../lib/homepage';
import { HEADLINE, NAME } from '../../lib/identity';
import { HeroScenes } from './hero-scenes';

function CardIcon({ d }: { d: readonly string[] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      {d.map((p) => (
        <path key={p} d={p} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

const METRIC_ICONS = [
  ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5V12l3 2'],
  ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z', 'M4.5 20.5a7.5 7.5 0 0 1 15 0'],
  ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M3 12h18', 'M12 3c5 5.5 5 12.5 0 18-5-5.5-5-12.5 0-18Z'],
  ['M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z', 'm8.5 14-1 7.5L12 19l4.5 2.5-1-7.5'],
] as const;

type Chip = { icon: LucideIcon; title: string; note: string };

/** The parts every scene shares: the claim, the links, three facts and a card. */
function Panel({
  title,
  lead,
  primary,
  chips,
  card,
}: {
  title: ReactNode;
  lead: ReactNode;
  primary: { href: string; label: string };
  chips: readonly Chip[];
  card: { href: string; title: string; note: string; link: string; image?: string };
}) {
  return (
    <>
      {title}
      <p className="hx-lead">{lead}</p>
      <div className="mh-ctas">
        <Link
          href={primary.href}
          data-event={primary.href === '/contact/' ? 'contact_cta_click' : 'cta_click'}
          className="mh-btn mh-btn--lg"
        >
          {primary.label}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/work/" data-event="cta_click" className="mh-btn-2 mh-btn--lg">
          See selected work
        </Link>
      </div>
      <ul className="hx-chips">
        {chips.map(({ icon: Icon, title: name, note }) => (
          <li key={name}>
            <span aria-hidden="true">
              <Icon size={17} strokeWidth={2} />
            </span>
            <span>
              <b>{name}</b>
              {note}
            </span>
          </li>
        ))}
      </ul>
      <Link href={card.href} className="hx-card">
        {card.image ? (
          <img src={card.image} alt="" width={640} height={328} decoding="async" loading="lazy" />
        ) : null}
        <span>
          <b>{card.title}</b>
          {card.note}
          <em>
            {card.link}
            <ArrowRight size={15} aria-hidden="true" />
          </em>
        </span>
      </Link>
    </>
  );
}

const scene = (name: string, small: number, large: number) => ({
  src: `/assets/home/hero/${name}-${large}.webp`,
  srcSet: `/assets/home/hero/${name}-${small}.webp ${small}w, /assets/home/hero/${name}-${large}.webp ${large}w`,
});

/**
 * The homepage's first screen, in four scenes: Yuvraj, then the three kinds of
 * work. Only the first carries the h1.
 */
export function Hero() {
  return (
    <section id="top" className="mh-night hx" aria-labelledby="hero-title">
      <HeroScenes
        scenes={[
          {
            key: 'me',
            tab: 'Work with me',
            icon: <User size={16} />,
            image: scene('me', 1440, 2400),
            panel: (
              <Panel
                title={
                  <h1 id="hero-title" className="hx-title">
                    {HEADLINE.map((line) =>
                      typeof line === 'string' ? `${line} ` : <b key={line.text}>{line.text}</b>,
                    )}
                  </h1>
                }
                lead={
                  <>
                    I’m {NAME}, a Senior Software Developer and Technology Partner. I build online
                    stores on <b>Magento 2, Adobe Commerce, Shopify and WooCommerce</b>, fast
                    storefronts in <b>Next.js and React</b>, and{' '}
                    <b>AI tools that work with your own data</b>. I work remotely with businesses
                    in India and around the world.
                  </>
                }
                primary={{ href: '/contact/', label: 'Start a project' }}
                chips={[
                  { icon: Store, title: 'Magento and Shopify', note: 'Stores, moves and upgrades' },
                  { icon: Code2, title: 'Next.js and React', note: 'Fast storefronts' },
                  { icon: BadgeCheck, title: 'Generative AI', note: 'Certified, November 2026' },
                ]}
                card={{
                  href: '/work/',
                  title: 'Powerlook',
                  note: 'One of the stores I have worked on',
                  link: 'See selected work',
                  image: '/assets/home/screen-powerlook-640.webp',
                }}
              />
            ),
          },
          {
            key: 'stores',
            tab: 'Online stores',
            icon: <ShoppingBag size={16} />,
            image: scene('stores', 960, 1920),
            panel: (
              <Panel
                title={
                  <h2 className="hx-title">
                    An online store that <b>fits how you sell.</b>
                  </h2>
                }
                lead="Magento 2, Adobe Commerce, Shopify and WooCommerce. I build new stores, move old ones and fix the ones that have become slow."
                primary={{ href: '/services/ecommerce-development/', label: 'See store development' }}
                chips={[
                  { icon: Boxes, title: 'Magento and Adobe Commerce', note: 'Modules, B2B, upgrades' },
                  { icon: ShoppingBag, title: 'Shopify and Shopify Plus', note: 'Themes, apps, checkout' },
                  { icon: ArrowLeftRight, title: 'Platform moves', note: 'Products, orders and URLs' },
                ]}
                card={{
                  href: '/work/fashion-d2c/',
                  title: 'Headless fashion storefront',
                  note: 'Magento 2, Next.js and Varnish. My part: architecture and delivery.',
                  link: 'Read the case study',
                }}
              />
            ),
          },
          {
            key: 'ai',
            tab: 'AI and automation',
            icon: <Sparkles size={16} />,
            image: scene('ai', 960, 1920),
            panel: (
              <Panel
                title={
                  <h2 className="hx-title">
                    Less manual work, <b>with you in control.</b>
                  </h2>
                }
                lead="AI search, assistants and workflow automation that use your own catalogue, policies and orders. Your team approves what matters."
                primary={{ href: '/ai-automation/', label: 'See AI and automation' }}
                chips={[
                  { icon: Bot, title: 'AI agents', note: 'Work within fixed limits' },
                  { icon: RefreshCw, title: 'Workflow automation', note: 'Fewer manual steps' },
                  { icon: Search, title: 'AI search', note: 'Understands what shoppers mean' },
                ]}
                card={{
                  href: '/certifications/',
                  title: 'Generative AI certification',
                  note: 'IBM and AcceleratorX, completed November 2026.',
                  link: 'See what it covers',
                }}
              />
            ),
          },
          {
            key: 'apps',
            tab: 'Web apps',
            icon: <Code2 size={16} />,
            image: {
              src: '/assets/hero/code-1600.webp',
              srcSet: '/assets/hero/code-800.webp 800w, /assets/hero/code-1600.webp 1600w',
            },
            panel: (
              <Panel
                title={
                  <h2 className="hx-title">
                    Software built around <b>your own process.</b>
                  </h2>
                }
                lead="Customer portals, internal tools and integrations in Next.js, React and Node.js, connected to the systems you already use."
                primary={{ href: '/services/full-stack-development/', label: 'See web app work' }}
                chips={[
                  { icon: LayoutTemplate, title: 'Next.js and React', note: 'Portals and storefronts' },
                  { icon: Plug, title: 'ERP and CRM', note: 'Stock, prices and orders in step' },
                  { icon: Code2, title: 'Node.js and APIs', note: 'REST and GraphQL' },
                ]}
                card={{
                  href: '/work/b2b-procurement/',
                  title: 'Procurement and approvals platform',
                  note: 'Magento 2, workflows and APIs. My part: systems architecture.',
                  link: 'Read the case study',
                }}
              />
            ),
          },
        ]}
      />
      <div className="mh-hero-strip">
        <ul className="mh-hero-figs">
          {HERO_METRICS.map((m, i) => (
            <li key={m.label} className={m.accent ? 'is-accent' : undefined}>
              <span className="mh-ico" aria-hidden="true">
                <CardIcon d={METRIC_ICONS[i]} />
              </span>
              {/* The count-up script can rewrite this text before React
                  hydrates. Unsuppressed, that mismatch made React throw the
                  server HTML away and render the page again. */}
              <span
                suppressHydrationWarning
                className={m.count ? 'mh-hero-fig-v mh-count' : 'mh-hero-fig-v'}
              >
                {m.value}
              </span>
              <span className="mh-hero-fig-l">{m.label}</span>
              <span className="mh-hero-fig-n">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
