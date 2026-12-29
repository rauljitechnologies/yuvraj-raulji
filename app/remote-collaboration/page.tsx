import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroCard } from '../../components/chrome/hero-brief';
import { Clock } from '../../components/chrome/clock';
import { Page, PageHero } from '../../components/chrome/page';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import { CAREER_STATS } from '../../lib/career';
import { SPECIALTIES } from '../../lib/identity';
import { REMOTE } from '../../lib/remote';
import { remoteWorkSchema, type Crumb } from '../../lib/schema';
import { CONTACT, OG_HIRE, SITE_URL } from '../../lib/site';
import '../home.css';
import { X } from 'lucide-react';
import { ClosingPerson } from '../../components/chrome/closing-person';
import { FaqBand } from '../../components/chrome/home-sections';
import { Photo, PhotoCards, type PhotoName } from '../../components/chrome/person';
import { StudioPortrait } from '../../components/chrome/portrait-frame';
import { MODEL_PHOTOS } from '../../components/relocated';

const CLIENT_PHOTOS: readonly PhotoName[] = ['bags', 'storehouse', 'offices', 'rocket', 'toolkit'];
const START_PHOTOS: readonly PhotoName[] = ['telephone', 'meeting', 'plan', 'code'];

/**
 * /remote-collaboration/ : working with clients worldwide.
 *
 * ── What this page was ────────────────────────────────────────────────────
 *
 * The recruiter funnel: seven target job titles, employment types, work
 * arrangements and an eight-field form asking for a job description URL. The
 * objective is now explicitly freelance client work and explicitly not a
 * recruiter portal, so all of that is gone and the page faces the other way.
 *
 * The URL stayed. It is indexed, it is linked from the header and footer, and
 * "remote work" is still what a client searches when they want someone who
 * works this way. The primary keyword moved with the intent, from "remote
 * magento developer" to "remote ecommerce development".
 *
 * Section order:
 *
 *   01 Hero            H1, lede, two calls to action
 *   02 Direct answer   the extractable "how this works"
 *   03 Logistics       time zone, communication, reply time
 *   04 Engagement      the seven models
 *   05 Who I work with client types and sectors
 *   06 How it starts   four steps
 *   07 Not a fit       the disqualifier, before the CTA
 *   08 FAQ             open text, because the FAQPage markup must match it
 *   09 CTA
 *
 * Section 07 sits before the final call to action for the same reason /hire/
 * puts its equivalent third: a reader who needs an agency should find out
 * before writing, and one who wants a single accountable person reads it as
 * confirmation they are in the right place.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Remote work', href: REMOTE.path },
];

export const metadata: Metadata = {
  title: REMOTE.title,
  description: REMOTE.description,
  keywords: [REMOTE.primaryKeyword, ...REMOTE.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}${REMOTE.path}` },
  openGraph: {
    title: REMOTE.title,
    description: REMOTE.description,
    url: `${SITE_URL}${REMOTE.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_HIRE],
  },
  twitter: {
    card: 'summary_large_image',
    title: REMOTE.title,
    description: REMOTE.description,
    images: [OG_HIRE],
  },
};

export default function RemoteWork() {
  return (
    <Page crumbs={crumbs} schema={remoteWorkSchema(crumbs)} active="How we work" footerAsk={false}>
      <PageHero
        photo="skyline"
        aside={
          <HeroCard
            title="The time right now"
            note="24-hour"
            rows={[
              { label: 'Vadodara, India', value: <Clock zone="Asia/Kolkata" />, accent: true },
              { label: 'UAE', value: <Clock zone="Asia/Dubai" /> },
              { label: 'Europe', value: <Clock zone="Europe/Berlin" /> },
              { label: 'UK', value: <Clock zone="Europe/London" /> },
              { label: 'USA, East Coast', value: <Clock zone="America/New_York" /> },
            ]}
          />
        }
 lines={REMOTE.h1} lede={REMOTE.lede}>
        <Btn href="/contact/" variant="primary">
          {REMOTE.cta}
        </Btn>
        <Btn href={CONTACT.whatsapp} variant="ghost" external>
          Message on WhatsApp
        </Btn>
      </PageHero>

      {/* ── 02 Direct answer and logistics ────────────────────────── */}
      <Section id="how" labelledBy="how-title">
        <Shell>
          <div className="ps-split">
            <div className="ps-stay">
              <StudioPortrait pose="yr-studio-hands" />
            </div>
            <div>
              <Lines as="h2" id="how-title" lines={['How remote work', { text: 'runs with me.', accent: true }]} />
              <p className="m-0 mt-item max-w-[60ch] font-manrope text-[18px] font-normal leading-[1.7] text-ink-secondary">
                {REMOTE.quickAnswer.answer}
              </p>
              <dl className="hp-facts">
                {REMOTE.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                    {f.note ? <dd>{f.note}</dd> : null}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Shell>
      </Section>

      {/* ── 04 Engagement models ─────────────────────────────────── */}
      <Section id="engagement" labelledBy="engagement-title">
        <Shell>
          <div className="mb-grid grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.1fr]">
            <Lines as="h2" id="engagement-title" lines={['Seven ways', 'to work together.']} />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                You do not have to choose now. Tell me about the work and I will suggest the one that fits.
              </p>
              <div className="mt-item">
                <Btn href="/pricing/" variant="ghost">
                  What is inside each model
                </Btn>
              </div>
            </Rise>
          </div>

          <PhotoCards
            over
            items={REMOTE.engagementModels.map((m, i) => ({
              title: m.name,
              body: `${m.shape} ${m.bestFor}`,
              photo: MODEL_PHOTOS[i],
            }))}
          />
        </Shell>
      </Section>

      {/* ── 05 Who I work with ───────────────────────────────────── */}
      <Section id="clients" labelledBy="clients-title">
        <Shell>
          <div className="mb-grid">
            <Lines as="h2" id="clients-title" lines={['Businesses,', { text: 'agencies and brands.', accent: true }]} />
          </div>
          <PhotoCards
            over
            items={REMOTE.clients.map((c, i) => ({ title: c, photo: CLIENT_PHOTOS[i % CLIENT_PHOTOS.length] }))}
          />
          <div className="mt-grid grid gap-x-12 gap-y-item lg:grid-cols-2">
            <div>
              <h3 className="m-0 mb-4 font-manrope text-h4 font-semibold">Industries I have worked in</h3>
              <ul className="ps-tags">
                {REMOTE.industries.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="m-0 mb-4 font-manrope text-h4 font-semibold">Built with</h3>
              <ul className="ps-tags">
                {SPECIALTIES.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="m-0 mt-item max-w-[46ch] font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary">
                This is the short list. The{' '}
                <Link
                  href="/expertise/"
                  className="text-accent-bright underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  full capability set is on the expertise page
                </Link>
                .
              </p>
            </div>
          </div>
        </Shell>
      </Section>

      {/* ── 06 How a project starts ──────────────────────────────── */}
      <Section id="start" labelledBy="start-title">
        <Shell>
          <div className="mb-grid grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.1fr]">
            <Lines as="h2" id="start-title" lines={['Four steps', 'to get started.']} />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                The call and the written scope are free, and you will not get a series of follow-up emails.
              </p>
            </Rise>
          </div>

          <PhotoCards
            items={REMOTE.process.map((p, i) => ({
              title: p.title,
              body: p.body,
              photo: START_PHOTOS[i % START_PHOTOS.length],
            }))}
          />

          {/* The verified record, as a reassurance strip rather than a hero
              claim. A client reading about remote collaboration wants to know
              it has been done at scale before. */}
          <dl className="m-0 mt-grid grid grid-cols-2 gap-px border border-line bg-line">
            {CAREER_STATS.map((s, i) => (
              <Rise
                key={s.label}
                delay={i * 0.05}
                className="flex flex-col bg-[var(--bg)] px-5 py-6 sm:px-7"
              >
                <dd className="m-0 font-manrope text-[clamp(28px,3vw,42px)] font-extralight leading-none tracking-[-0.04em] text-ink">
                  {s.value.replace('+', '')}
                  {s.value.includes('+') && <span className="text-accent">+</span>}
                </dd>
                <dt className="m-0 mt-3 font-mono text-eyebrow font-medium uppercase leading-[1.5] tracking-[0.18em] text-ink-muted">
                  {s.label}
                </dt>
              </Rise>
            ))}
          </dl>
        </Shell>
      </Section>

      {/* ── 07 Not a fit ─────────────────────────────────────────── */}
      <Section id="not-a-fit" labelledBy="not-a-fit-title">
        <Shell>
          <div className="ps-split">
            <div className="ps-framed">
              <Photo name="road" sizes="(max-width: 1023px) 92vw, 520px" />
            </div>
            <div>
              <Lines as="h2" id="not-a-fit-title" lines={['What I am', { text: 'not right for.', accent: true }]} />
              <ul className="m-0 mt-block grid list-none gap-item p-0">
                {REMOTE.notAFit.map((n) => (
                  <li key={n} className="flex gap-4">
                    <X size={20} aria-hidden="true" className="mt-1 shrink-0 text-accent-bright" />
                    <span className="max-w-[58ch] font-manrope text-[17px] font-normal leading-[1.65] text-ink-secondary">
                      {n}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Shell>
      </Section>

      {/* ── 08 FAQ ───────────────────────────────────────────────── */}
      <FaqBand about="remote work" faqs={REMOTE.faqs} />

      {/* ── 09 CTA ───────────────────────────────────────────────── */}
      <ClosingPerson pose="stand" id="contact" heading={<Lines as="h2" id="contact-title" lines={REMOTE.finalHeadline} />}>
        <p>
          Tell me what you want to build or fix. You get a written scope and a price, usually within a
          few days of a short call.
        </p>
        <div className="cp-acts">
          <Btn href="/contact/" variant="primary">
            {REMOTE.cta}
          </Btn>
          <Btn href={CONTACT.whatsapp} variant="ghost" external>
            WhatsApp
          </Btn>
        </div>
        <p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <br />
          <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>
        </p>
      </ClosingPerson>
    </Page>
  );
}
