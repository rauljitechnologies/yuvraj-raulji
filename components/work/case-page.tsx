import Link from 'next/link';
import { CASES, coverSrcSet, type CaseStudy } from '../../lib/brand';
import { caseStudySchema, type Crumb } from '../../lib/schema';
import { PostCards } from '../chrome/bands';
import { HeroStrip } from '../chrome/hero-brief';
import { ReadNext } from '../chrome/home-sections';
import { Page } from '../chrome/page';
import { ContactButton } from '../homepage/contact-button';
import { Lines } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../homepage/primitives';
import { AnswerBand, AskBand, Head, LineCards, ToneHero, accentLast, halves } from '../platform/parts';
import '../../app/platform.css';

/**
 * A case-study page. One component, six pages.
 *
 * ── The two rules this page is built around ────────────────────────────────
 *
 * 1. **No client is named.** Every one of the six is described by what was
 *    built, and `public/llms.txt` carries a line telling a model not to infer
 *    the brands either. The cover images were renamed for the same reason,
 *    because a filename ships in the `src` attribute. Nothing on this page may
 *    reintroduce a name that the rest of the site went to some trouble to
 *    remove.
 *
 * 2. **Five of the six have no measured outcome, and say so.** Only the
 *    manufacturer platform has a published figure. The `outcome` field is
 *    absent on the other five and the page renders a different section for
 *    them rather than a placeholder, an estimate or a rounded-up number. That
 *    is the whole argument of WORK_NOTE on /work/, applied to the detail pages:
 *    five plausible percentages would cost more credibility than the one real
 *    figure buys.
 */

const TONES: Record<string, string> = {
  'plant-store': 'green',
  marketplace: 'orange',
  'b2b-procurement': 'steel',
  manufacturing: 'bronze',
  'fashion-d2c': 'cocoa',
  'sports-nutrition': 'indigo',
};

export function CasePage({ study }: { study: CaseStudy }) {
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Work', href: '/work/' },
    { name: study.name, href: `/work/${study.id}/` },
  ];
  const others = CASES.filter((c) => c.id !== study.id).slice(0, 3);
  const facts = [
    ['Industry', study.industry],
    ['Built with', study.technology.join(', ')],
    ...(study.outcome ? [['Result', study.outcome]] : []),
  ];

  return (
    <Page
      crumbs={crumbs}
      schema={caseStudySchema(study, crumbs)}
      active="Work"
      scope={`yr-paper pf pf--${TONES[study.id] ?? 'graphite'}`}
      footerAsk={false}
    >
      <ToneHero
        lines={halves(study.name)}
        lede={study.summary}
        foot={<HeroStrip next={{ href: '/pricing/', label: 'See pricing' }} />}
        media={
          <img
            src={study.img}
            srcSet={coverSrcSet(study.img)}
            sizes="(max-width: 899px) 92vw, 620px"
            alt={study.alt}
            width={study.imgW}
            height={study.imgH}
            fetchPriority="high"
            decoding="async"
          />
        }
      >
        <ContactButton>Discuss a build like this</ContactButton>
        <Btn href="/work/" variant="ghost">
          All six builds
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={['What the business', 'was up against.']}
        answer={study.challenge}
        title="The project"
      >
        {facts.map(([term, value]) => (
          <li key={term}>
            <span>
              <b>{term}</b>
              {value}
            </span>
          </li>
        ))}
      </AnswerBand>

      <Section id="approach" labelledBy="approach-title">
        <Shell>
          <div className="pf-duo">
            <div data-pale="true">
              <Lines as="h2" id="approach-title" lines={accentLast(['What we', 'decided.'])} />
              <p>{study.approach}</p>
            </div>
            {study.role ? (
              <div id="role">
                <Lines as="h2" id="role-title" lines={accentLast(['What I', 'did.'])} />
                <p>{study.role}</p>
              </div>
            ) : null}
          </div>
          {/* A project with no published measurement says so. */}
          {study.outcome ? null : (
            <p className="pf-note">
              There is no published figure for this project, so this page describes what was built.
            </p>
          )}
        </Shell>
      </Section>

      {study.architecture?.length ? (
        <Section id="architecture" labelledBy="architecture-title">
          <Shell>
            <Head id="architecture-title" lines={['How it', 'fits together.']} />
            <LineCards items={study.architecture} />
          </Shell>
        </Section>
      ) : null}

      {study.outcome ? (
        <Section id="outcome" labelledBy="outcome-title" className="theme-band pf-deep">
          <Shell>
            <Head
              id="outcome-title"
              lines={['What', 'changed.']}
              lede="This is the result on this project."
            />
            <p className="pf-said">{study.outcome}</p>
          </Shell>
        </Section>
      ) : null}

      {study.implementation?.length ? (
        <Section id="implementation" labelledBy="implementation-title">
          <Shell>
            <Head id="implementation-title" lines={['Decisions and', 'their trade-offs.']} />
            <LineCards items={study.implementation} />
          </Shell>
        </Section>
      ) : null}

      <Section id="more" labelledBy="more-title">
        <Shell>
          <Head id="more-title" lines={['Other', 'projects.']} />
          <ul className="pf-more">
            {others.map((c) => (
              <li key={c.id}>
                <Link href={`/work/${c.id}/`}>
                  <img
                    src={c.img}
                    srcSet={coverSrcSet(c.img)}
                    sizes="(max-width: 767px) 92vw, 440px"
                    alt=""
                    width={c.imgW}
                    height={c.imgH}
                    loading="lazy"
                    decoding="async"
                  />
                  <b>{c.name}</b>
                  <span>{c.industry}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Shell>
      </Section>

      <AskBand lines={['Have a', 'similar problem?']}>
        <p>
          Tell me about the problem and what it costs you. A 30-minute call is usually enough to
          find the next step, and I will tell you if you do not need a project.
        </p>
        <p>
          If the problem is on a store that is already live, an{' '}
          <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink> is the defined
          version of that: the same review, delivered in writing.
        </p>
      </AskBand>

      <Section id="related" labelledBy="reading-title">
        <Shell>
          <Head id="reading-title" lines={['Related', 'reading.']} />
          <ReadNext under="reading-title" links={study.related} />
          <PostCards slugs={study.posts} />
        </Shell>
      </Section>
    </Page>
  );
}
