import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { BELIEFS, KNOWS, PROCESS, STEPS } from '../../lib/about';
import { CAREER } from '../../lib/career';
import { EDUCATION } from '../../lib/site';
import { NAME, ROLE_TITLE } from '../../lib/identity';
import { PhotoCards, type PhotoName } from '../chrome/person';
import { ContactButton } from '../homepage/contact-button';
import { Btn, InlineLink, Shell } from '../homepage/primitives';

/**
 * /about/, told as one story: a photograph of Yuvraj and a year at a time.
 * Styles are in app/about.css. Roles and dates come from lib/career.ts.
 */

const ME = '/assets/home/me';

const YEARS = [
  { year: '2010', label: 'Studying IT' },
  { year: '2018', label: 'First job' },
  { year: '2020', label: 'Bigger stores' },
  { year: '2023', label: 'Team lead' },
  { year: '2026', label: 'Generative AI' },
] as const;

export function Hero({ lede }: { lede: string }) {
  return (
    <section className="ay-hero theme-band" aria-labelledby="page-title">
      <img
        className="ay-hero-pic"
        src={`${ME}/cap-1500.webp`}
        srcSet={`${ME}/cap-800.webp 800w, ${ME}/cap-1500.webp 1500w`}
        sizes="(max-width: 899px) 100vw, 58vw"
        alt={`${NAME} in a blue cap, looking to one side`}
        width={1500}
        height={1699}
        fetchPriority="high"
      />
      <div className="ay-hero-in">
        <h1 id="page-title">
          Yuvraj <span>Raulji</span>
        </h1>
        <p className="ay-role">{ROLE_TITLE}</p>
        <p className="ay-lede">{lede}</p>
        <div className="ay-acts">
          <ContactButton>Work with me</ContactButton>
          <Btn href="/work/" variant="ghost">
            See the work
          </Btn>
        </div>
        <ol className="ay-line">
          {YEARS.map((y) => (
            <li key={y.year}>
              <a href={`#y${y.year}`}>
                <b>{y.year}</b>
                {y.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Year({ year, children }: { year: string; children: string }) {
  return (
    <h2 id={`y${year}-title`} className="ay-h">
      <time dateTime={year}>{year}</time> {children}
    </h2>
  );
}

export function Studies() {
  return (
    <section id="y2010" className="ay-night theme-band" aria-labelledby="y2010-title">
      <img
        src={`${ME}/early-630.webp`}
        alt={`${NAME} at night in a blue jacket, with a backpack`}
        width={630}
        height={680}
        loading="lazy"
        decoding="async"
      />
      <div className="ay-say">
        <Year year="2010">Learning how it all works</Year>
        <p>
          I started with six years of study in information technology. In between, I built my first
          websites and online stores for other people.
        </p>
        <p>
          Then I found Magento. I took its modules apart to see how the platform worked, before
          it was my job.
        </p>
        <dl>
          {[...EDUCATION].reverse().map((e) => (
            <div key={e.qualification}>
              <dt>{e.period}</dt>
              <dd>{e.qualification}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** The three roles that began in 2018, oldest first. */
const FIRST_ROLES = CAREER.filter((r) => r.period.includes('2018')).reverse();

export function FirstJobs() {
  return (
    <section id="y2018" className="ay-red" aria-labelledby="y2018-title">
      <Shell>
        <div className="ay-top">
          <Year year="2018">Three jobs, and a lot of stores</Year>
          <p>
            My first job was Magento: modules and store builds. Then I built Shopify stores for
            skincare brands. In July I moved on to stores for Saudi Arabia: groceries, kitchen
            equipment and fashion.
          </p>
        </div>
        <ol className="ay-roles">
          {FIRST_ROLES.map((r) => (
            <li key={r.org}>
              <p>{r.period}</p>
              <h3>{r.title}</h3>
              <p>{r.org}</p>
              <p>{r.summary}</p>
            </li>
          ))}
        </ol>
      </Shell>
    </section>
  );
}

export function BigStores() {
  return (
    <section id="y2020" className="ay-big" aria-labelledby="y2020-title">
      <img
        src={`${ME}/arms-900.webp`}
        srcSet={`${ME}/arms-480.webp 480w, ${ME}/arms-900.webp 900w`}
        sizes="(max-width: 899px) 80vw, 520px"
        alt={`${NAME} with folded arms, in a dark suit`}
        width={900}
        height={1289}
        loading="lazy"
        decoding="async"
      />
      <div className="ay-say">
        <Year year="2020">The stores got bigger</Year>
        <p>
          As a senior developer I moved to busy B2B stores. Their orders and quotes needed several
          approvals, so I built that into the store.
        </p>
        <p>
          I also looked after the servers on AWS, and made slow pages faster with Varnish, Redis and
          database tuning.
        </p>
        <InlineLink href="/experience/" lead>
          Every role in detail
        </InlineLink>
      </div>
    </section>
  );
}

const TESTS = ['Add to cart', 'Pay by card', 'Order in the ERP', 'Confirmation email'] as const;

export function FourJobs() {
  return (
    <section className="ay-jobs" aria-labelledby="jobs-title">
      <Shell>
        <div className="ay-top">
          <h2 id="jobs-title" className="ay-h">
            One person, <em>four jobs</em>
          </h2>
          <p>On a project with me there is no department to be passed to. I do all four.</p>
        </div>
        <div className="ay-desks">
          <figure>
            <img
              src={`${ME}/stand-523.webp`}
              alt={`${NAME} standing in a blue velvet jacket`}
              width={523}
              height={1213}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <article data-tone="white">
            <div className="ay-doc" aria-hidden="true">
              <b>Written scope</b>
              <span>What is included</span>
              <span>What is not</span>
              <span>Price and dates</span>
            </div>
            <h3>Planning</h3>
            <p>I find the real problem, then write down what we will do and what it costs.</p>
          </article>
          <article data-tone="ink">
            <div className="ay-term" aria-hidden="true">
              <span>$ bin/magento setup:upgrade</span>
              <span>$ bin/magento cache:flush</span>
              <span>Flushed cache types:</span>
            </div>
            <h3>Code</h3>
            <p>I write it myself, in your repository, where your team can read it.</p>
          </article>
          <article data-tone="red">
            <div className="ay-flow" aria-hidden="true">
              <span>Store</span>
              <i />
              <span>ERP</span>
              <i />
              <span>Warehouse</span>
            </div>
            <h3>Connections</h3>
            <p>Payments, shipping, ERP and CRM, so nobody types an order twice.</p>
          </article>
          <article data-tone="white">
            <ul className="ay-tests" aria-hidden="true">
              {TESTS.map((t) => (
                <li key={t}>
                  <Check size={15} strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <h3>Testing</h3>
            <p>I test the whole way from cart to warehouse before it goes live.</p>
          </article>
        </div>
      </Shell>
    </section>
  );
}

export function Lead() {
  return (
    <section id="y2023" className="ay-lead theme-band" aria-labelledby="y2023-title">
      <div className="ay-say">
        <Year year="2023">From writing code to leading a team</Year>
        <p>
          As team lead I decide how the stores are built, review the code and answer for the result. I
          set up approval steps for the development team as well.
        </p>
        <p>I still write code every day. It keeps my advice honest.</p>
      </div>
      <img
        src="/assets/home/yr-cut-seated-900.webp"
        srcSet="/assets/home/yr-cut-seated-480.webp 458w, /assets/home/yr-cut-seated-900.webp 858w"
        sizes="(max-width: 899px) 80vw, 500px"
        alt={`${NAME}, seated, in a dark suit`}
        width={858}
        height={1239}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}

export function Now() {
  return (
    <section id="y2026" className="ay-now" aria-labelledby="y2026-title">
      <Shell>
        <div className="ay-top">
          <Year year="2026">AI joins the work</Year>
          <p>
            Each step came from a problem I could not solve with what I knew before. The latest one is
            generative AI.{' '}
            <InlineLink href="/certifications/">See what the certificate covers</InlineLink>.
          </p>
        </div>
        <ol className="ay-steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </Shell>
    </section>
  );
}

export function Knows() {
  return (
    <section className="ay-knows" aria-labelledby="knows-title">
      <Shell>
        <div className="ay-knows-in">
          <figure>
            <img
              src="/assets/home/yr-studio-hands-720.webp"
              srcSet="/assets/home/yr-studio-hands-480.webp 480w, /assets/home/yr-studio-hands-720.webp 720w, /assets/home/yr-studio-hands-1080.webp 1080w"
              sizes="(max-width: 899px) 92vw, 500px"
              alt={`${NAME}, explaining with both hands`}
              width={1080}
              height={1512}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div>
            <h2 id="knows-title" className="ay-h">
              What I <em>know best</em>
            </h2>
            <p>Online stores, mostly, and the systems behind them.</p>
            <ul>
              {KNOWS.map((k) => (
                <li key={k.href}>
                  <Link href={k.href}>
                    <b>{k.title}</b>
                    <span>{k.body}</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Shell>
    </section>
  );
}

export function Teaches() {
  return (
    <section className="ay-lecture theme-band" aria-labelledby="lecture-title">
      <img
        src="/assets/home/me/lecture-1600.webp"
        srcSet="/assets/home/me/lecture-800.webp 800w, /assets/home/me/lecture-1600.webp 1600w"
        sizes="(max-width: 899px) 100vw, 64vw"
        alt={`${NAME} at a desk with a laptop`}
        width={1600}
        height={1194}
        loading="lazy"
        decoding="async"
      />
      <div className="ay-say">
        <h2 id="lecture-title" className="ay-h">
          I teach it <em>as well</em>
        </h2>
        <p>In September 2022 I gave a live online session on eCommerce for Parul University in
          Vadodara, and they gave me{' '}
          <InlineLink href="/certifications/#all">a certificate for it</InlineLink>. On a call with
          you, I explain things the same way: in plain words.
        </p>
      </div>
    </section>
  );
}

const BELIEF_PHOTOS: readonly PhotoName[] = [
  'home:growth',
  'meeting',
  'home:convert',
  'home:systems',
  'mountains',
];

export function Beliefs() {
  return (
    <section className="ay-beliefs" aria-labelledby="beliefs-title">
      <Shell>
        <div className="ay-top">
          <h2 id="beliefs-title" className="ay-h">
            What <em>I believe</em>
          </h2>
          <p>Technology changes. How we think about it matters more.</p>
        </div>
        <PhotoCards
          over
          items={BELIEFS.map((b, i) => ({
            title: b.claim,
            body: b.because,
            photo: BELIEF_PHOTOS[i % BELIEF_PHOTOS.length],
          }))}
        />
        <h3 className="ay-think">How I think through a project</h3>
        <ol className="ay-order">
          {PROCESS.map((s) => (
            <li key={s.verb}>
              <b>
                {s.verb} {s.object}
              </b>
              <span>{s.body}</span>
            </li>
          ))}
        </ol>
      </Shell>
    </section>
  );
}
