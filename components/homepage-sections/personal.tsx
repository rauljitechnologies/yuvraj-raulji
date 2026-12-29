import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CONTACT } from '../../lib/homepage';
import { LOCATION, NAME, ROLE_TITLE } from '../../lib/identity';
import { Photo, type PhotoName } from '../chrome/person';

/**
 * The homepage sections that are about Yuvraj rather than about stores: who he
 * is, the stores he has worked on, and his answers to a buyer's questions.
 * Styles are in app/home-personal.css.
 */

/** The record in lib/career.ts, one card per change of role. */
const YEARS: readonly { year: string; title: string; body: string; photo: PhotoName }[] = [
  {
    year: '2018',
    title: 'First Magento and Shopify stores',
    body: 'Modules, store builds and custom Shopify storefronts, here in Vadodara.',
    photo: 'home:manual',
  },
  {
    year: '2020',
    title: 'Senior Magento developer',
    body: 'High-traffic B2B stores: custom modules, approvals, AWS and integrations.',
    photo: 'storehouse',
  },
  {
    year: '2023',
    title: 'Team lead',
    body: 'Leading a development team across Magento 2 and other platforms.',
    photo: 'meeting',
  },
  {
    year: '2026',
    title: 'Certified in generative AI',
    body: 'IBM and AcceleratorX. AI search, assistants and automation for stores.',
    photo: 'robot',
  },
];

export function Story() {
  return (
    <section id="about" className="mh-sec mh-white hp-story" aria-labelledby="ab-h">
      <div className="mh-in">
        <div className="hp-me">
          <figure className="hp-me-photo">
            <img
              src="/assets/home/yr-cut-seated-900.webp"
              srcSet="/assets/home/yr-cut-seated-480.webp 458w, /assets/home/yr-cut-seated-900.webp 858w"
              sizes="(max-width: 900px) 92vw, 600px"
              alt={`${NAME}, ${ROLE_TITLE}, seated, in a dark suit`}
              width={858}
              height={1239}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <b>{NAME}</b>
              {LOCATION}
            </figcaption>
          </figure>
          <div className="hp-me-say">
            <h2 id="ab-h" className="mh-h2">
              Hi, I’m Yuvraj. <span className="mh-em">I build online stores.</span>
            </h2>
            <p>
              I write code every day, and I have done it on live stores since 2018. When you hire
              me, I plan the work, I build it and I am the person you talk to. There is no sales
              team in between.
            </p>
            <blockquote>
              “The platform decision is the one a business cannot easily reverse. That is the part
              worth getting right.”
            </blockquote>
            <p>
              I live in Vadodara, Gujarat, and work with businesses in India and around the world.
              I speak English, Hindi and Gujarati.
            </p>
            <div className="mh-ctas">
              <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
                Start a project
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/about/" className="mh-btn-2 mh-btn--lg">
                More about me
              </Link>
            </div>
          </div>
        </div>

        <ul className="hp-years">
          {YEARS.map((y) => (
            <li key={y.year}>
              <Photo name={y.photo} sizes="(max-width: 700px) 78vw, 340px" />
              <div>
                <b>{y.year}</b>
                <h3>{y.title}</h3>
                <p>{y.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STORES = [
  { file: 'modern-fabrics', wall: 'modern-fabrics', name: 'Modern Fabrics', sells: 'Fabrics' },
  { file: 'powerlook', wall: 'power', name: 'Powerlook', sells: 'Menswear' },
  { file: 'regal', wall: 'regal', name: 'Regal', sells: 'Fabrics' },
] as const;

/** Three real stores, each on a laptop in front of what it sells. */
export function Stores() {
  return (
    <section id="stores" className="mh-sec" aria-labelledby="st-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="st-h" className="mh-h2">
            Real stores <span className="mh-em">I have worked on</span>
          </h2>
          <p className="mh-lead">
            I worked on these with the teams behind them. The screens are the stores themselves.
          </p>
        </div>
        <ul className="hp-stores">
          {STORES.map((s) => (
            <li key={s.file}>
              <img
                className="hp-stores-bg"
                src={`/assets/home/wall/${s.wall}.webp`}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="hp-laptop">
                <img
                  src={`/assets/home/screen-${s.file}-1200.webp`}
                  srcSet={`/assets/home/screen-${s.file}-640.webp 640w, /assets/home/screen-${s.file}-1200.webp 1200w`}
                  sizes="(max-width: 900px) 84vw, 620px"
                  alt={`The ${s.name} online store`}
                  width={1200}
                  height={615}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>
                {s.name}
                <span>{s.sells}</span>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const ANSWERS: readonly {
  q: string;
  a: string;
  photo: PhotoName;
  link: { href: string; label: string };
}[] = [
  {
    q: 'What will it cost?',
    a: 'My rates are on the pricing page. You get a written scope and price before anything starts.',
    photo: 'plan',
    link: { href: '/pricing/', label: 'See prices' },
  },
  {
    q: 'Have you done this before?',
    a: 'Since 2018, on Magento 2, Shopify and headless stores, some with very large catalogues.',
    photo: 'warehouse',
    link: { href: '/work/', label: 'See the work' },
  },
  {
    q: 'Who keeps me updated?',
    a: 'I do, in the tools your team already uses. You see working parts as we go.',
    photo: 'desk',
    link: { href: '/how-we-work/', label: 'See how I work' },
  },
  {
    q: 'What about the time difference?',
    a: 'My day covers the full working day in Europe and the Gulf, and the US East Coast morning.',
    photo: 'skyline',
    link: { href: '/remote-collaboration/', label: 'See remote work' },
  },
  {
    q: 'What happens after launch?',
    a: 'You get handover notes written for your team, a set period where fixes are mine, and a maintenance plan if you want one.',
    photo: 'lighthouse',
    link: { href: '/services/ecommerce-maintenance/', label: 'See maintenance' },
  },
];

/** The questions a buyer asks, on photographs, answered in the first person. */
export function Answers() {
  return (
    <section id="answers" className="mh-sec mh-white" aria-labelledby="an-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="an-h" className="mh-h2">
            Six questions to ask me <span className="mh-em">before you hire me</span>
          </h2>
          <p className="mh-lead">Ask any developer the same six, and compare the answers.</p>
        </div>
        <ul className="hp-answers">
          <li className="hp-answers-me">
            <img
              src="/assets/home/yr-studio-hands-720.webp"
              srcSet="/assets/home/yr-studio-hands-480.webp 480w, /assets/home/yr-studio-hands-720.webp 720w, /assets/home/yr-studio-hands-1080.webp 1080w"
              sizes="(max-width: 700px) 92vw, 440px"
              alt={NAME}
              width={720}
              height={1008}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>Who does the work?</h3>
              <p>I do. I write the code, and you talk to me, not to an account manager.</p>
              <Link href="/hire/">
                Hire me
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </li>
          {ANSWERS.map((x) => (
            <li key={x.q}>
              <Photo name={x.photo} sizes="(max-width: 700px) 92vw, 640px" />
              <div>
                <h3>{x.q}</h3>
                <p>{x.a}</p>
                <Link href={x.link.href}>
                  {x.link.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A small card that offers the person instead of the page. */
export function AskMe({ line }: { line: string }) {
  return (
    <div className="hp-ask">
      <img
        src="/assets/home/yr-cut-front-480.webp"
        alt=""
        width={480}
        height={639}
        loading="lazy"
        decoding="async"
      />
      <p>
        <b>{line}</b>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener">
          WhatsApp me
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
