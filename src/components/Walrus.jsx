import { walrus } from '../data/site.config';
import Reveal from './ui/Reveal';
import WalrusScreenshot from './ui/WalrusScreenshot';
import './WalrusCard.css';

const highlights = ['AI doubt solver', 'Mock tests', 'Exam alerts'];

export default function Walrus() {
  return (
    <section id="walrus" className="scroll-mt-24 py-12 sm:py-16" aria-labelledby="walrus-heading">
      <div className="container-page">
        <Reveal className="walrus-card grid items-center gap-5 rounded-card border border-border bg-surface/95 p-5 sm:p-7">
          <div>
            <h2 id="walrus-heading" className="font-serif text-4xl font-normal sm:text-5xl">{walrus.name}</h2>
            <p className="mt-2 text-muted">{walrus.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {highlights.map((highlight) => (
                <li key={highlight} className="walrus-card-tag bg-bg px-2.5 py-1 text-xs font-medium text-accent">
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a href={`${import.meta.env.BASE_URL}${walrus.caseStudyPath}`} className="nav-cta px-4 py-3 text-sm font-semibold">
                View more
              </a>
              <a
                href={walrus.url}
                className="py-3 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                Try Walrus
              </a>
            </div>
          </div>

          <div className="walrus-card-visual">
            <div className="walrus-card-frame p-[3px]">
              <WalrusScreenshot image={walrus.homeImage} />
            </div>
            <a
              href={`${import.meta.env.BASE_URL}${walrus.caseStudyPath}`}
              aria-label="Take a tour of Walrus with Kimi"
              className="kimi-invite"
            >
              <picture className="kimi-picture">
                <source media="(prefers-reduced-motion: no-preference)" srcSet={`${import.meta.env.BASE_URL}images/kimi-wave.webp`} />
                <img
                  src={`${import.meta.env.BASE_URL}images/kimi-still.webp`}
                  width="380"
                  height="288"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
