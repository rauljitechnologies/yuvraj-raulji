/**
 * Structured data for the whole site.
 *
 * One entity, defined once. Every page emits the same `@id` for the person,
 * the company and the website, and references them rather than restating them.
 * Before this file was reorganised, the homepage and the About page each
 * declared a Person with a different `jobTitle` and a different `description`
 * under the same `@id`, which is precisely the condition that stops a search
 * engine resolving an entity confidently.
 *
 * The relationship the brief cares about most is expressed the way schema.org
 * actually models it:
 *
 *     Organization.founder  →  Person
 *     Person.worksFor       →  Organization
 *
 * `Person.founder` is not a property that exists. Declaring one would validate
 * as an unrecognised term and carry no meaning, so the pair above is used
 * instead and it says the same thing in both directions.
 *
 * Nothing here may invent a property value. Where the record has no figure,
 * the property is absent rather than estimated.
 */

import { GUIDES, GUIDE_COUNT } from './expertise-guides';
import { NumberWord } from './numbers';
import { TIMELINE } from './home';
import { PRIVACY } from './legal';
import { REMOTE } from './remote';
import { CERTS } from './certifications';
import { PRICING } from './pricing';
import { SERVICES } from './services-hub';
import { PARTNER } from './technology-partner';
import { servicePageHref, type ServicePage } from './service-pages';
import { RESUME } from './resume';
import { CAREER_START_YEAR, CURRENT_EMPLOYER } from './career';
import { DESCRIPTION, PERSON_JOB_TITLE, ROLES_ADDITIONAL, ROLE_TITLE } from './identity';
import { PILLARS, pillarHref, type Pillar } from './expertise';
import { TECHNOLOGIES, techHref, type Technology } from './technology';
import { POSTS, postDateISO } from './posts';
import { serviceHref, servicesFor, type PlatformService } from './platform-services';
import { HIRE } from './hire';
import { AGENCIES } from './agencies';
import { AUDIT } from './audit-offer';
import { MIGRATION } from './migration';
import type { CaseStudy } from './brand';
import { CERTIFICATIONS, CONTACT, EDUCATION, EXPERIENCE, PROFILES, SITE_URL } from './site';

/* ═══════════════════════════════════════════════════════════════
   STABLE NODE IDENTIFIERS
   ═══════════════════════════════════════════════════════════════ */

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

/* `COMPANY_ID` stood here. It was the `@id` of an Organization node that was
   removed on 25 Aug 2026, nothing referenced it afterwards, and it was the
   last thing in this file reading the company constants from lib/home.ts. */

/** Reference to an already-defined node, rather than a second copy of it. */
export const personRef = { '@id': PERSON_ID } as const;

const ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Vadodara',
  addressRegion: 'Gujarat',
  addressCountry: 'IN',
} as const;

/**
 * The one description of the person, used wherever a description is needed.
 *
 * It carries no company and no foundership. That is not only the Phase 1
 * naming rule: there is exactly one Person node on this site, sharing one
 * `@id` across every page, and it has to say the same thing on all of them.
 * Two bodies under one `@id` is the precise condition that stops a search
 * engine resolving an entity, which is the problem this file was reorganised
 * to fix in the first place.
 *
 * The company relationship is still expressed, from the side schema.org
 * actually models it on: `Organization.founder → Person`, in
 * `organizationNode()` below. Pages outside the personal-brand set emit that
 * node; Home, About and Work do not.
 */
export const PERSON_DESCRIPTION = DESCRIPTION;

/**
 * The positioning string, as a job title. One string, used everywhere.
 *
 * Matched to the homepage H1 and <title>. It read "AI & eCommerce Consultant"
 * while the homepage called him an "eCommerce, AI & Technology Consultant",
 * which is two job titles for one person across markup and visible text. Both
 * are now gone: the one title is `ROLE` in lib/identity.ts, and this reads it
 * from there so the Person node cannot drift from the H1 again.
 *
 * `jobTitle` takes `ROLE_TITLE`, the occupation, not `ROLE`, the positioning
 * line. The page says "Freelance eCommerce Developer & Technology
 * Professional", which is what a client needs to read; `jobTitle` is consumed
 * by tooling that expects an occupation, and "Senior Software Engineer" is
 * the honest one. The additional titles are capability claims and go in
 * `knowsAbout`; a `jobTitle` carrying six strings tells a parser nothing.
 */
export { PERSON_JOB_TITLE };

/** Points at a file that exists in public/. Verified, not assumed. */
const PERSON_IMAGE = `${SITE_URL}/assets/yuvraj-raulji-portrait.jpg`;

/* ═══════════════════════════════════════════════════════════════
   CORE NODES
   ═══════════════════════════════════════════════════════════════ */

/**
 * The Person.
 *
 * `full` adds the credential and education record. Those belong on the page
 * that is genuinely about the person (/about/) and are noise on a service page,
 * but the `@id`, name, jobTitle and description never vary between the two.
 */
export function personNode({ full = false }: { full?: boolean } = {}) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Yuvraj Raulji',
    url: `${SITE_URL}/`,
    email: CONTACT.email,
    telephone: CONTACT.phoneE164,
    image: PERSON_IMAGE,
    jobTitle: PERSON_JOB_TITLE,
    description: PERSON_DESCRIPTION,
    address: ADDRESS,
    /* One list, in lib/site.ts, so a profile added for the entity cannot
       reach one page and miss the other fifty one. */
    sameAs: PROFILES,
    /* 15-1252.00 is the O*NET code for Software Developers, which is the
       occupation this record describes. It read "eCommerce Consultant" against
       the same code, so the name and the category disagreed about the job. */
    hasOccupation: {
      '@type': 'Occupation',
      name: ROLE_TITLE,
      occupationalCategory: '15-1252.00',
      description:
        'Enterprise eCommerce platform engineering and architecture across Magento 2, Adobe Commerce, Shopify and headless storefronts, full-stack application development on Next.js, React and Node.js, and the application of Generative AI to commerce operations.',
    },
    /* `seeks` stood here, listing seven job titles as `Demand` nodes. It is
       the schema.org property for something wanted, and publishing a demand
       for employment contradicts a site that offers services. Removed with
       the recruiter funnel it belonged to. */
    /* ── De-duplicated ──────────────────────────────────────────────
       The literal list below opens with `ROLES_ADDITIONAL`, which already
       contains "Magento 2", "Shopify" and "Generative AI", and then names
       Magento 2 and Generative AI again further down; "Full-Stack
       Development" and "Full Stack Development" were both in it as well.
       The published node carried forty entries with four of them repeated,
       which tells a parser nothing it did not already know and reads, to
       anything weighing the list, as a term being pushed.

       `Set` preserves first-insertion order, so the additional titles still
       lead for the reason the note below gives, and a term added to
       `ROLES_ADDITIONAL` can no longer collide with one written out here. */
    knowsAbout: [...new Set([
      /* The additional titles first, because they are the strongest entity
         terms on the page and `jobTitle` can only carry one of them. */
      ...ROLES_ADDITIONAL,
      'E-Commerce Architecture',
      'Magento 2',
      'Adobe Commerce',
      'Shopify Plus',
      'Headless Commerce',
      'Composable Commerce',
      'E-Commerce SEO',
      'Conversion Rate Optimization',
      'Web Performance Optimization',
      'Commerce Platform Migration',
      'B2B E-Commerce',
      'Next.js',
      'GraphQL',
      'AI Automation',
      'Digital Transformation',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Model Context Protocol',
      'n8n',
      'AI Agents',
      'AI Search',
      'Business Automation',
      /* Added with the repositioning. Each is a subject the site now discusses
         in visible prose on at least one page; none is here to pad the list. */
      'Full Stack Development',
      'React',
      'Node.js',
      'TypeScript',
      'PHP',
      'REST APIs',
      'Generative AI',
      'Prompt Engineering',
      'Software Architecture',
      'Technical Leadership',
      'AWS',
      'Docker',
      'Redis',
      'Elasticsearch',
    ])],
    /* The current employer, named. It was absent from this node entirely: the
       record in lib/site.ts anonymised every employer, so there was nothing
       true to put here. lib/career.ts names them, so `worksFor` can finally
       say where he works, which is the property a recruiter's tooling reads. */
    worksFor: {
      '@type': 'Organization',
      name: CURRENT_EMPLOYER.org,
    },
    ...(full
      ? {
          /*
           * Education is a credential, not an `alumniOf`.
           *
           * This emitted `alumniOf: [{ '@type': 'EducationalOrganization',
           * name: 'Bachelor of Engineering, Information Technology' }]`, which
           * states that Yuvraj attended an organisation *called* "Bachelor of
           * Engineering, Information Technology". A degree name is not an
           * institution name, so the graph carried a false claim about the one
           * person it exists to describe, on the two pages that are
           * authoritative for his biography.
           *
           * `alumniOf` cannot be written correctly here because the record in
           * lib/site.ts holds the qualification and the period and not the
           * awarding institution. Inventing one to fill the property would be
           * exactly the fabrication CONTENT-PRINCIPLES.md forbids, so the
           * property is absent until the institution is on the record.
           *
           * `EducationalOccupationalCredential` is the correct type for both a
           * degree and a certificate, separated by `credentialCategory`, so
           * the education still appears in the graph and now says something
           * true. Add `alumniOf` back the day the institution is recorded.
           */
          hasCredential: [
            ...EDUCATION.map((e) => ({
              '@type': 'EducationalOccupationalCredential',
              name: e.qualification,
              credentialCategory: 'degree',
              /* The period is the award window as the record states it. */
              validFor: e.period,
            })),
            ...CERTIFICATIONS.map((c) => ({
              '@type': 'EducationalOccupationalCredential',
              name: c.name,
              credentialCategory: 'certificate',
              recognizedBy: { '@type': 'Organization', name: c.issuer },
              ...(c.url ? { url: c.url } : {}),
            })),
          ],
        }
      : {}),
  };
}

/**
 * The company.
 *
 * `founder: personRef` was here and has been removed, along with the same
 * property on serviceNode() below. The brand rule for this site is that no
 * foundership or directorship is asserted anywhere, in copy or in markup, and
 * structured data is named in that rule explicitly.
 *
 * The relationship itself is not lost, which is the reason this was a safe
 * removal rather than a costly one: `employee: personRef` still points this
 * node at the Person, so a consumer can still resolve the two entities to each
 * other. What is gone is the claim about *which* relationship it is. That is a
 * weaker signal than `founder` and it is a deliberate trade.
 */
/*
 * The Organization node was removed on 25 Aug 2026.
 *
 * Section 27 of BRAND-DESIGN-GUIDELINE.md lists the structured data this site
 * may emit (Person, WebSite, BreadcrumbList, Article, FAQPage, ImageObject) and
 * Organization is not on it; section 4 keeps the corporate name out of markup
 * as well as out of copy. lib/schema-brand.ts had already reached the same
 * conclusion for Home, About and Work, so this brings the remaining routes into
 * line rather than inventing a new rule.
 *
 * Nothing pointed at COMPANY_ID by reference: `provider` and `publisher` both
 * carry `personRef`, so entity resolution runs through the Person and is
 * unaffected.
 */

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Yuvraj Raulji',
    description:
      'Software development and technology strategy by Yuvraj Raulji: Magento 2, Adobe Commerce, Shopify, Next.js, headless commerce and generative AI.',
    publisher: personRef,
    inLanguage: 'en-US',
  };
}

/**
 * The consulting practice as an offering. The offer catalogue is generated from
 * the six pillars rather than the eight homepage disciplines, so that every
 * Offer has a page behind it that a crawler can reach.
 */
export function serviceNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': SERVICE_ID,
    name: 'Yuvraj Raulji',
    description:
      'eCommerce consulting and digital commerce architecture across Magento 2 and Adobe Commerce, Shopify Plus, headless commerce, AI commerce and digital transformation.',
    url: `${SITE_URL}/`,
    telephone: CONTACT.phoneE164,
    email: CONTACT.email,
    /* No `founder` here either; see organizationNode(). `provider` carries the
       Person link this node actually needs. */
    provider: personRef,
    address: ADDRESS,
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Expertise',
      itemListElement: PILLARS.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: p.label,
          description: p.description,
          url: `${SITE_URL}${pillarHref(p.slug)}`,
          provider: personRef,
        },
      })),
    },
  };
}

/* ═══════════════════════════════════════════════════════════════
   PAGE-LEVEL NODES
   ═══════════════════════════════════════════════════════════════ */

export interface Crumb {
  name: string;
  /** Site-relative path, with the trailing slash the export writes. */
  href: string;
}

/**
 * Breadcrumbs. The same array drives the visible trail and this node, so the
 * markup can never describe a path the page does not show.
 *
 * The final crumb keeps its `item`. Google's guidance allows omitting the URL
 * on the last element, but including a self-referential one is also valid and
 * makes the list usable by consumers that do not special-case the tail.
 */
export function breadcrumbNode(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${crumbs[crumbs.length - 1].href}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.href}`,
    })),
  };
}

export function webPageNode({
  path,
  name,
  description,
  type = 'WebPage',
  crumbs,
  primaryImage,
}: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'ProfilePage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  crumbs?: Crumb[];
  primaryImage?: string;
}) {
  return {
    '@type': type,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    about: personRef,
    ...(type === 'ProfilePage' ? { mainEntity: personRef } : {}),
    ...(crumbs ? { breadcrumb: { '@id': `${SITE_URL}${crumbs[crumbs.length - 1].href}#breadcrumb` } } : {}),
    ...(primaryImage ? { primaryImageOfPage: { '@type': 'ImageObject', url: primaryImage } } : {}),
  };
}

/**
 * FAQPage.
 *
 * Only ever called from a page that renders the questions as visible text.
 * FAQPage markup without the matching visible content is a structured-data
 * violation rather than a free win, which is why this takes the same array the
 * component renders instead of a separate list.
 */
export function faqNode(path: string, faqs: readonly { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

const graph = (nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/* ═══════════════════════════════════════════════════════════════
   PER-PAGE GRAPHS

   Home, About and Work are not here. They are the personal-brand pages and
   their graphs live in lib/schema-brand.ts, which emits Person, WebSite,
   WebPage and BreadcrumbList and deliberately emits no Organization and no
   ProfessionalService: a service catalogue in the markup is a service
   catalogue, whatever the visible page looks like.
   ═══════════════════════════════════════════════════════════════ */

/** /expertise/ hub. An ItemList of the six pillars, in page order. */
export function expertiseHubSchema(crumbs: Crumb[]) {
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path: '/expertise/',
      name: 'Expertise',
      /* The list is written out and the count is read off GUIDES, so the
         two cannot disagree. They did: this said nine and named nine while
         the hub rendered eleven rows. */
      description: `${NumberWord(GUIDE_COUNT)} technology guides plus eCommerce consulting: ${GUIDES.map(
        (g) => g.name,
      ).join(', ')}.`,
      type: 'CollectionPage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      /* The list is what the hub actually renders: the nine technology pages
         first, then the disciplines that are not technologies. Listing only the
         pillars would have described a page that no longer exists. */
      '@type': 'ItemList',
      '@id': `${SITE_URL}/expertise/#list`,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: TECHNOLOGIES.length + PILLARS.length,
      itemListElement: [
        ...TECHNOLOGIES.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.label,
          url: `${SITE_URL}${techHref(t.slug)}`,
        })),
        ...PILLARS.map((p, i) => ({
          '@type': 'ListItem',
          position: TECHNOLOGIES.length + i + 1,
          name: p.label,
          url: `${SITE_URL}${pillarHref(p.slug)}`,
        })),
      ],
    },
  ]);
}

/** A single expertise pillar. Service + FAQPage, both backed by visible text. */
export function pillarSchema(pillar: Pillar, crumbs: Crumb[]) {
  const path = pillarHref(pillar.slug);
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pillar.label,
      description: pillar.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: pillar.label,
      serviceType: pillar.label,
      description: pillar.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      /* No `offers` node: there is no published price, and an Offer without a
         price is either empty or an invitation to invent one. */
    },
    faqNode(path, pillar.faqs),
  ]);
}

/**
 * A technology landing page.
 *
 * Person, WebPage, BreadcrumbList, Service and FAQPage. The FAQ node is built
 * from the same `faqs` array the page renders as open text, so the markup can
 * never claim a question the visitor cannot see, which is the one thing that
 * turns FAQ structured data from an asset into a manual action.
 *
 * No `offers` node, for the same reason as the pillars: there is no published
 * price, and an Offer without one is either empty or an invitation to invent
 * a number.
 */
const offerOf = (name: string, href: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, url: `${SITE_URL}${href}` },
});

const offerCatalog = (name: string, itemListElement: readonly object[]) => ({
  '@type': 'OfferCatalog',
  name,
  itemListElement,
});

export function technologySchema(tech: Technology, crumbs: Crumb[]) {
  const path = techHref(tech.slug);
  const platformOffers = servicesFor(tech.slug).map((s) =>
    offerOf(s.label, serviceHref(s.platform, s.slug)),
  );
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: tech.label,
      description: tech.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: tech.service?.name ?? tech.label,
      serviceType: tech.service?.type ?? tech.label,
      description: tech.service?.description ?? tech.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: tech.service
        ? [
            ...tech.service.countries.map((name) => ({ '@type': 'Country', name })),
            ...tech.service.places.map((name) => ({ '@type': 'Place', name })),
          ]
        : 'Worldwide',
      ...(tech.service
        ? {
            audience: { '@type': 'BusinessAudience', audienceType: tech.service.audience },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${tech.name} services`,
              itemListElement: tech.aiWork
                ? [
                    offerCatalog(`${tech.name} development`, platformOffers),
                    offerCatalog(
                      `Generative AI and AI automation for ${tech.name}`,
                      tech.aiWork.items.map((j) => offerOf(j.title, j.more.href)),
                    ),
                  ]
                : platformOffers,
            },
          }
        : {}),
    },
    faqNode(path, tech.faqs),
  ]);
}

/**
 * A platform service page, one level under a technology hub.
 *
 * Person, WebPage, BreadcrumbList, Service and FAQPage, the same shape the
 * technology pages emit, with two additions that matter for entity resolution:
 *
 *   - `isPartOf` on the Service points at the parent platform's Service node,
 *     so the seven Magento services resolve as parts of Magento rather than as
 *     seven unrelated offerings from the same person.
 *   - `serviceType` carries the service's own primary keyword rather than its
 *     label, because that is the phrase the page is written to answer and the
 *     one an answer engine matches against.
 *
 * No `offers` node, for the same reason as the pillars and the technology
 * pages: there is no published price, and an Offer without one is either empty
 * or an invitation to invent a number.
 */
export function platformServiceSchema(service: PlatformService, crumbs: Crumb[]) {
  const path = serviceHref(service.platform, service.slug);
  const parent = techHref(service.platform);
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: service.label,
      description: service.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: service.label,
      serviceType: service.primaryKeyword,
      description: service.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      isPartOf: { '@id': `${SITE_URL}${parent}#service` },
    },
    faqNode(path, service.faqs),
  ]);
}

/**
 * /hire/ — how to engage.
 *
 * Person, WebPage, BreadcrumbList and FAQPage, and deliberately **no Service
 * node and no Organization node**. A Service node here would describe a
 * catalogue of offerings, which is the agency reading the page exists to
 * refuse; the services this site sells already carry their own Service nodes on
 * their own pages, and duplicating them under a generic "hire" entity would
 * describe the same work twice under two identities.
 *
 * The FAQ node is built from the same array the page renders as open text.
 */
/**
 * /magento-shopify-migration/
 *
 * Service plus FAQPage, the same shape the platform service pages emit. The
 * Service node names both platforms in `serviceType` because the page is about
 * the pairing rather than about either one, which is also the thing that keeps
 * it distinct from the two per-platform migration pages in the graph.
 */
export function migrationSchema(
  crumbs: Crumb[],
  faqs: readonly { q: string; a: string }[],
) {
  const path = '/magento-shopify-migration/';
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'Magento to Shopify Migration',
      description: MIGRATION.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'Magento and Shopify migration consulting',
      serviceType: 'Commerce replatforming between Magento 2 and Shopify Plus',
      description: MIGRATION.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: MIGRATION.audience },
    },
    faqNode(path, faqs),
  ]);
}

/**
 * /agencies/
 *
 * Service plus FAQPage. `audience` is an explicit Audience node naming agencies
 * rather than businesses, because it is the one page on the site whose buyer is
 * not the end client, and that distinction is what keeps it from reading as a
 * duplicate of the consulting pages in the graph.
 */
export function agenciesSchema(
  crumbs: Crumb[],
  faqs: readonly { q: string; a: string }[],
) {
  const path = '/agencies/';
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'Technical commerce partner for agencies',
      description: AGENCIES.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'Technical commerce partner for agencies',
      serviceType: 'White-label commerce technology consulting and delivery',
      description: AGENCIES.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: {
        '@type': 'Audience',
        audienceType: 'Digital, SEO, marketing and design agencies',
      },
    },
    faqNode(path, faqs),
  ]);
}

/**
 * /ecommerce-audit/
 *
 * Service plus FAQPage. No `offers` node and no price: the page states no
 * price, and emitting one in markup that is not on the page is exactly the
 * mismatch the rest of this file avoids.
 */
export function auditSchema(
  crumbs: Crumb[],
  faqs: readonly { q: string; a: string }[],
) {
  const path = '/ecommerce-audit/';
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'eCommerce technical audit',
      description: AUDIT.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'eCommerce technical audit',
      serviceType: 'Commerce platform technical review and diagnostic',
      description: AUDIT.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: AUDIT.audience },
    },
    faqNode(path, faqs),
  ]);
}

export function hireSchema(crumbs: Crumb[]) {
  return graph([
    personNode({ full: true }),
    websiteNode(),
    webPageNode({
      path: HIRE.path,
      name: 'Hire Yuvraj Raulji',
      description: HIRE.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    faqNode(HIRE.path, HIRE.faqs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${HIRE.path}#service`,
      name: 'Technology Partnership, eCommerce and AI Consulting',
      serviceType: 'Technology Consulting',
      description: HIRE.description,
      provider: personRef,
      areaServed: 'Worldwide',
      url: `${SITE_URL}${HIRE.path}`,
    },
  ]);
}

/** /technology-partner/. The definition leads the questions, as it does on the page. */
export function partnerSchema(crumbs: Crumb[]) {
  return graph([
    personNode({ full: true }),
    websiteNode(),
    webPageNode({ path: PARTNER.path, name: PARTNER.label, description: PARTNER.description, crumbs }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PARTNER.path}#service`,
      name: 'eCommerce Technology Partnership',
      serviceType: 'Technology Strategy',
      description: PARTNER.description,
      provider: personRef,
      areaServed: 'Worldwide',
      url: `${SITE_URL}${PARTNER.path}`,
    },
    faqNode(PARTNER.path, [
      { q: PARTNER.definition.question, a: PARTNER.definition.answer },
      ...PARTNER.faqs,
    ]),
  ]);
}

/**
 * A case-study page.
 *
 * `CreativeWork` rather than `Article`, because these are descriptions of
 * builds rather than pieces of writing, and rather than `Service`, because the
 * service pages already carry those and a second Service node describing the
 * same work under a different name splits the entity.
 *
 * No `review`, no `aggregateRating` and no client `Organization`. Five of the
 * six have no measured outcome, none has a published testimonial, and every
 * client on this site is described rather than named: a schema node is the
 * easiest place for a brand name to reappear after the visible copy stopped
 * using one.
 */
export function caseStudySchema(study: CaseStudy, crumbs: Crumb[]) {
  const path = `/work/${study.id}/`;
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: study.name,
      description: study.challenge,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}${path}#case`,
      name: study.name,
      headline: study.name,
      description: study.challenge,
      abstract: study.approach,
      url: `${SITE_URL}${path}`,
      creator: personRef,
      about: study.industry,
      keywords: study.technology.join(', '),
      inLanguage: 'en-US',
      image: `${SITE_URL}${study.img}`,
      isPartOf: { '@id': `${SITE_URL}/work/#webpage` },
    },
  ]);
}

/**
 * /experience/ — the timeline.
 *
 * Modelled as the Person's `hasOccupation` history is not available as a clean
 * schema.org construct, so the page emits a ProfilePage plus the full Person.
 * The timeline itself is rendered as semantic HTML rather than forced into a
 * vocabulary that does not fit it.
 */
export function experienceSchema(crumbs: Crumb[]) {
  return graph([
    personNode({ full: true }),
    websiteNode(),
    webPageNode({
      path: '/experience/',
      name: 'Experience',
      description: `Nine years of commerce and full-stack engineering, from the first Magento role in ${CAREER_START_YEAR} to leading a development team today.`,
      type: 'ProfilePage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/experience/#timeline`,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: TIMELINE.length,
      itemListElement: TIMELINE.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${t.year}: ${t.title}`,
      })),
    },
  ]);
}

/** /contact/ */
/**
 * /privacy-policy/
 *
 * `WebPage`, not `AboutPage` or `ContactPage`, and no `Service` node: the page
 * is a statement, it offers nothing and it is not about the person. The Person
 * node is still in the graph because it identifies the publisher the policy
 * names as the data controller.
 */
export function privacySchema(crumbs: Crumb[]) {
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path: PRIVACY.path,
      name: 'Privacy policy',
      description: PRIVACY.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
  ]);
}

/**
 * /remote-collaboration/
 *
 * `Service` plus `FAQPage`, and no longer `ProfilePage`.
 *
 * The page was a recruiter funnel, so it described a person and emitted the
 * Person node `full` with credentials. It now describes remote development
 * work a business can buy, so it emits a `Service` with the engagement models
 * as an offer catalogue and no price, matching every other service page here.
 *
 * The Person stays in the graph as the `provider`, which is the relationship
 * that is actually true: the service is offered by a person rather than a
 * company, and that is the thing worth saying.
 */
export function remoteWorkSchema(crumbs: Crumb[]) {
  const path = REMOTE.path;
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'Working with clients worldwide',
      description: REMOTE.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'Remote eCommerce and full-stack development',
      serviceType: 'Remote software development',
      description: REMOTE.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: REMOTE.audience },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Engagement models',
        itemListElement: REMOTE.engagementModels.map((m) => ({
          '@type': 'Offer',
          /* No price. The page publishes none; see pricingSchema(). */
          itemOffered: {
            '@type': 'Service',
            name: m.name,
            description: m.shape,
            provider: personRef,
          },
        })),
      },
    },
    faqNode(path, REMOTE.faqs),
  ]);
}

export function resumeSchema(crumbs: Crumb[], available: boolean) {
  return graph([
    personNode({ full: true }),
    websiteNode(),
    {
      ...webPageNode({
        path: RESUME.path,
        name: 'Yuvraj Raulji resume',
        description: RESUME.description,
        type: 'ProfilePage',
        crumbs,
        primaryImage: PERSON_IMAGE,
      }),
      about: personRef,
      ...(available
        ? {
            encoding: {
              '@type': 'MediaObject',
              contentUrl: `${SITE_URL}${RESUME.href}`,
              encodingFormat: 'application/pdf',
            },
          }
        : {}),
    },
    breadcrumbNode(crumbs),
  ]);
}

/**
 * /certifications/
 *
 * The credential list is already on the Person node via `hasCredential` when
 * it is emitted `full`, so this page emits the Person that way and does not
 * restate the credentials as loose nodes. Two descriptions of one credential
 * in one graph is how a consumer ends up counting it twice.
 *
 * `FAQPage` because the three answers are rendered as open text.
 */
export function certificationsSchema(crumbs: Crumb[]) {
  return graph([
    personNode({ full: true }),
    websiteNode(),
    webPageNode({
      path: CERTS.path,
      name: 'Certifications',
      description: CERTS.description,
      type: 'CollectionPage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
    faqNode(CERTS.path, CERTS.faqs),
  ]);
}

/**
 * /pricing/
 *
 * `FAQPage` plus a `Service` whose `hasOfferCatalog` carries the ten priced
 * lines: three hourly rates, three monthly engagements and four fixed-price
 * builds.
 *
 * ── This node used to carry no price at all ───────────────────────────────
 *
 * Deliberately, and the note here said so: the page published no number, and
 * an `Offer` carrying a price the page does not show is exactly the markup
 * mismatch the rest of this file exists to avoid, and the kind of rich result
 * a manual review removes.
 *
 * The rule has not changed; the page has. Every figure emitted below is read
 * from the same `PRICING` object the page prints from, so the visible price
 * and the structured one cannot drift apart. That is the whole reason `Tier`
 * carries `amount`, `currency` and `period` beside `display` rather than
 * asking this function to parse a glyph out of "₹1,70,000".
 *
 * `UnitPriceSpecification` for the hourly and monthly lines, because both are
 * a price PER something and `unitCode` is the field that says which (HUR,
 * MON). The four build tiers are floors rather than prices, so they emit
 * `minPrice` on a `PriceSpecification` and no `price` — a starting figure
 * published as a price is a quote the page never gave.
 */
export function pricingSchema(crumbs: Crumb[]) {
  const path = PRICING.path;
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'Engagement models and pricing',
      description: PRICING.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'eCommerce and full-stack engineering engagements',
      serviceType: 'Software engineering and technical consulting',
      description: PRICING.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: PRICING.audience },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Engagement models and rates',
        itemListElement: [
          ...PRICING.hourly.tiers,
          ...PRICING.monthly.tiers,
          ...PRICING.projects.tiers,
        ]
          /* One offer in dollars, and a second in rupees for India. */
          .flatMap((t) => [
            { ...t, region: null as string | null, currency: 'USD' as 'USD' | 'INR' },
            ...(t.india
              ? [{ ...t, amount: t.india.amount, region: 'India', currency: 'INR' as const }]
              : []),
          ])
          .map((t) => ({
          '@type': 'Offer',
          priceCurrency: t.currency,
          ...(t.region
            ? { eligibleRegion: { '@type': 'Country', name: t.region } }
            : {}),
          priceSpecification: t.from
            ? {
                '@type': 'PriceSpecification',
                minPrice: t.amount,
                priceCurrency: t.currency,
                valueAddedTaxIncluded: false,
              }
            : {
                '@type': 'UnitPriceSpecification',
                price: t.amount,
                priceCurrency: t.currency,
                unitCode: t.period === 'HOUR' ? 'HUR' : 'MON',
                valueAddedTaxIncluded: false,
              },
          itemOffered: {
            '@type': 'Service',
            name: t.name,
            description: t.blurb ?? t.stack.join(', '),
            provider: personRef,
          },
        })),
      },
    },
    faqNode(path, PRICING.faqs),
  ]);
}

/**
 * /services/
 *
 * `CollectionPage` plus a `Service` with an offer catalogue built from the
 * four groups, and `FAQPage` for the five open answers.
 *
 * The catalogue lists the groups, not the twenty-six individual services.
 * Each of those already has its own page emitting its own `Service` node via
 * `platformServiceSchema()`, and restating them here would put twenty-six
 * duplicate service descriptions in the graph of a page that is only meant to
 * route to them. Same reasoning as `expertiseHubSchema()`.
 */
export function servicesHubSchema(crumbs: Crumb[]) {
  const path = SERVICES.path;
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: 'Services',
      description: SERVICES.description,
      type: 'CollectionPage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: 'eCommerce, full-stack and AI engineering services',
      serviceType: 'eCommerce development and software engineering',
      description: SERVICES.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: SERVICES.audience },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Service groups',
        itemListElement: SERVICES.groups.map((g) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: g.name,
            description: g.body,
            provider: personRef,
          },
        })),
      },
    },
    faqNode(path, SERVICES.faqs),
  ]);
}

/**
 * /services/{slug}/
 *
 * `Service` plus `FAQPage`. The `Service` node carries `serviceType` and an
 * `audience`, and deliberately no `offers` and no price: these pages publish
 * none, and markup that claims a price the page does not show is the mismatch
 * the rest of this file is written to avoid.
 *
 * `isRelatedTo` points at the platform page each service sits beside. It is
 * the structured-data half of the visible `boundary` line on the page, and it
 * tells a consumer the two are adjacent rather than duplicates, which is
 * exactly the relationship they have.
 */
export function servicePageSchema(service: ServicePage, crumbs: Crumb[]) {
  const path = servicePageHref(service.slug);
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path,
      name: service.label,
      description: service.description,
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: service.label,
      serviceType: service.eyebrow.replace(/\s*\|\s*/g, ', '),
      description: service.description,
      url: `${SITE_URL}${path}`,
      provider: personRef,
      areaServed: 'Worldwide',
      audience: { '@type': 'Audience', audienceType: service.audience },
      isRelatedTo: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${service.boundary.link.href}#webpage`,
        url: `${SITE_URL}${service.boundary.link.href}`,
      },
    },
    /*
      The quick answer leads the FAQ node, not just the four authored
      questions.

      `quickAnswer` is the passage on these pages written to be lifted, and
      its `question` was dead data: the page renders only the answer, under
      the heading "The short answer", and the question appeared in no markup
      at all. An answer published without its question is the one shape an
      answer engine cannot use. It is now rendered above the paragraph on the
      page and carried here, which is what the FAQPage markup must match.
    */
    faqNode(path, [
      { q: service.quickAnswer.question, a: service.quickAnswer.answer },
      ...service.faqs,
    ]),
  ]);
}

export function contactSchema(crumbs: Crumb[]) {
  return graph([
    personNode(),
    websiteNode(),
    serviceNode(),
    webPageNode({
      path: '/contact/',
      name: 'Contact',
      description: `Discuss a commerce platform, migration, headless architecture or AI project with ${'Yuvraj Raulji'}.`,
      type: 'ContactPage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
  ]);
}

/**
 * A blog article.
 *
 * The author is a reference to the one Person node, not a repeated name string.
 * That reference is the entire point of the author block on every article: it
 * ties eight pieces of writing to the same entity the rest of the site defines.
 */
export function articleSchema({
  slug,
  crumbs,
  keywords,
  citation,
  faqs = [],
}: {
  slug: string;
  crumbs: Crumb[];
  /** The pages on other sites that the article links to. */
  citation?: readonly string[];
  /** The article's tags. Left off the node entirely when there are none,
      rather than emitted as an empty string. */
  keywords?: string[];
  /** The same array the page renders as open text. See `faqNode`. */
  faqs?: readonly { q: string; a: string }[];
}) {
  const post = POSTS[slug];
  const path = `/insights/${slug}/`;
  const published = postDateISO(post.date);
  const mins = parseInt(post.readTime, 10);
  const timeRequired = !isNaN(mins) ? `PT${mins}M` : undefined;

  return graph([
    personNode(),
    websiteNode(),
    breadcrumbNode(crumbs),
    {
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}${path}#article`,
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}${path}`,
      image: `${SITE_URL}${post.ogImg}`,
      datePublished: published,
      dateModified: post.updated ? postDateISO(post.updated) : published,
      articleSection: post.cat,
      ...(keywords?.length ? { keywords: keywords.join(', ') } : {}),
      ...(timeRequired ? { timeRequired } : {}),
      inLanguage: 'en-US',
      ...(citation?.length ? { citation } : {}),
      author: personRef,
      publisher: personRef,
      isPartOf: { '@id': `${SITE_URL}/insights/#blog` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
    },
    ...(faqs.length ? [faqNode(path, faqs)] : []),
  ]);
}

/** /insights/ hub. */
export function blogHubSchema(crumbs: Crumb[]) {
  const posts = Object.entries(POSTS);
  return graph([
    personNode(),
    websiteNode(),
    webPageNode({
      path: '/insights/',
      name: 'Insights',
      description:
        'Practical writing on Magento 2, Shopify, headless commerce, infrastructure, analytics, SEO and AI.',
      type: 'CollectionPage',
      crumbs,
    }),
    breadcrumbNode(crumbs),
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/insights/#blog`,
      url: `${SITE_URL}/insights/`,
      name: 'Insights on eCommerce Technology & AI',
      description:
        'Practical writing on Magento 2, Shopify, headless commerce, infrastructure, analytics, SEO and AI.',
      inLanguage: 'en-US',
      publisher: personRef,
      author: personRef,
      blogPost: posts.map(([slug, p]) => ({
        '@type': 'BlogPosting',
        '@id': `${SITE_URL}/insights/${slug}/#article`,
        headline: p.title,
        url: `${SITE_URL}/insights/${slug}/`,
        image: `${SITE_URL}${p.ogImg}`,
        datePublished: postDateISO(p.date),
        author: personRef,
      })),
    },
  ]);
}

/** Employment record, exported so the About page can render it from one place. */
export { EXPERIENCE };
