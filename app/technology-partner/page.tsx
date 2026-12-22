import type { Metadata } from 'next';
import { Page, PageHero } from '../../components/chrome/page';
import { StepCard } from '../../components/chrome/step-card';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, InlineLink, Marker, Section, Shell } from '../../components/homepage/primitives';
import { partnerSchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { PARTNER } from '../../lib/technology-partner';

/**
 * /technology-partner/. The reasoning for the page, and how it stays off the
 * queries /hire/, /how-we-work/ and /agencies/ own, is in
 * lib/technology-partner.ts.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: PARTNER.label, href: PARTNER.path },
];

export const metadata: Metadata = {
  title: PARTNER.title,
  description: PARTNER.description,
  alternates: { canonical: `${SITE_URL}${PARTNER.path}` },
  openGraph: {
    title: PARTNER.title,
    description: PARTNER.description,
    url: `${SITE_URL}${PARTNER.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PARTNER.title,
    description: PARTNER.description,
    images: [OG_IMAGE],
  },
};

const BODY = 'm-0 font-body text-body text-ink-secondary';

export default function TechnologyPartnerPage() {
  return (
    <Page schema={partnerSchema(crumbs)}>
      <PageHero
        eyebrow="Strategy | Architecture | Delivery"
        lines={PARTNER.h1}
        lede={PARTNER.lede}
        crumbs={crumbs}
        aside={
          <div className="yr-panel">
            <h2 className="m-0 font-heading text-h4 font-semibold text-ink">
              {PARTNER.definition.question}
            </h2>
            <p className="m-0 mt-4 font-body text-[16px] leading-[1.65] text-ink-secondary">
              {PARTNER.definition.answer}
            </p>
          </div>
        }
      >
        <ContactButton>Book a 30-minute consultation</ContactButton>
        <Btn href="/work/" variant="ghost">
          Explore related work
        </Btn>
      </PageHero>

      <Section id="role" labelledBy="role-title">
        <Shell>
          <Marker label="The role" />
          <div className="mb-grid">
            <Lines as="h2" id="role-title" lines={['Four moments when', 'it earns its place.']} />
          </div>
          <dl className="m-0 border-t border-line">
            {PARTNER.duties.map((d, i) => (
              <Rise
                key={d.name}
                delay={i * 0.05}
                className="grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-[1fr_1.4fr]"
              >
                <dt className="m-0 font-heading text-h3 font-semibold text-ink">{d.name}</dt>
                <dd className={`${BODY} max-w-measure`}>{d.body}</dd>
              </Rise>
            ))}
          </dl>
        </Shell>
      </Section>

      <Section id="compare" labelledBy="compare-title" className="yr-band">
        <Shell>
          <Marker label="The alternatives" />
          <div className="mb-grid">
            <Lines as="h2" id="compare-title" lines={['Partner, agency,', 'freelancer or hire?']} />
          </div>
          <div
            role="region"
            aria-labelledby="compare-title"
            tabIndex={0}
            className="overflow-x-auto border-t border-line"
          >
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr>
                  {PARTNER.compare.columns.map((c, i) =>
                    c ? (
                      <th
                        key={c}
                        scope="col"
                        className={`border-b border-line py-6 pr-8 font-heading text-h5 font-semibold ${i === 1 ? 'text-accent-bright' : 'text-ink'}`}
                      >
                        {c}
                      </th>
                    ) : (
                      <td key="corner" className="border-b border-line" />
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {PARTNER.compare.rows.map(([head, ...cells]) => (
                  <tr key={head} className="border-b border-line align-top">
                    <th
                      scope="row"
                      className="py-6 pr-8 font-mono text-eyebrow font-medium uppercase text-ink-muted"
                    >
                      {head}
                    </th>
                    {cells.map((c, i) => (
                      <td
                        key={PARTNER.compare.columns[i + 1]}
                        className={`py-6 pr-8 font-body text-[16px] leading-[1.55] ${i === 0 ? 'text-ink' : 'text-ink-secondary'}`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Rise delay={0.1} className="mt-8">
            <InlineLink href="/how-we-work/" lead>
              The engagement models, and how each one is structured
            </InlineLink>
          </Rise>
        </Shell>
      </Section>

      <Section id="first-month" labelledBy="month-title">
        <Shell>
          <Marker label="How it begins" />
          <div className="mb-grid">
            <Lines as="h2" id="month-title" lines={['What the first month', 'looks like.']} />
          </div>
          <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-4">
            {PARTNER.month.map((s, i) => (
              <Rise key={s.num} as="li" delay={i * 0.05} className="flex">
                <StepCard
                  badge={s.num}
                  title={s.title}
                  tone={i === PARTNER.month.length - 1 ? 'inverted' : 'default'}
                >
                  <p className="m-0">{s.body}</p>
                </StepCard>
              </Rise>
            ))}
          </ol>
        </Shell>
      </Section>

      <Section id="not-for" labelledBy="not-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Marker label="Fit" />
              <Lines as="h2" id="not-title" lines={['When I am', 'the wrong choice.']} />
            </div>
            <ul className="m-0 list-none border-t border-line p-0">
              {PARTNER.notFor.map((n, i) => (
                <Rise key={n} as="li" delay={i * 0.05} className={`${BODY} border-b border-line py-6`}>
                  {n}
                </Rise>
              ))}
            </ul>
          </div>
        </Shell>
      </Section>

      <Section id="questions" labelledBy="questions-title" className="yr-band">
        <Shell>
          <Marker label="Questions" />
          <div className="mb-grid">
            <Lines as="h2" id="questions-title" lines={['Asked before', 'the first call.']} />
          </div>
          <dl className="m-0 border-t border-line">
            {PARTNER.faqs.map((f, i) => (
              <Rise
                key={f.q}
                delay={i * 0.04}
                className="grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-[1fr_1.4fr]"
              >
                <dt className="m-0 font-heading text-h4 font-semibold text-ink">{f.q}</dt>
                <dd className={`${BODY} max-w-measure`}>{f.a}</dd>
              </Rise>
            ))}
          </dl>
        </Shell>
      </Section>

      <Section id="start" labelledBy="start-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
            <Lines as="h2" id="start-title" lines={PARTNER.finalHeadline} />
            <Rise delay={0.12}>
              <p className={`${BODY} max-w-measure`}>
                Tell me what you are deciding and what is making it difficult. More about{' '}
                <InlineLink href="/about/">how I think and where I have worked</InlineLink>, or the{' '}
                <InlineLink href="/expertise/ecommerce-consulting/">
                  eCommerce strategy work
                </InlineLink>{' '}
                if you want the consulting on its own.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ContactButton>Book a 30-minute consultation</ContactButton>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
