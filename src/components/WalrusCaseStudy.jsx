import { useEffect, useRef, useState } from 'react';
import { walrus } from '../data/site.config';
import mountWalrusWaterBackground from '../walrus-water/walrus-water';
import Icon from './ui/Icon';
import WalrusScreenshot from './ui/WalrusScreenshot';

const sprite = [
  '...pppppp...',
  '..pppppppp..',
  '.ppepppeppp.',
  '.pppbbbpppp.',
  'ppbbbbbbbppp',
  '.ppbbbbbbpp.',
  '..ptppptpp..',
  '...t...t....',
];
const spriteColors = { p: '#d4cca3', b: '#8c826b', t: '#eae6db', e: '#181815' };
const spritePixels = sprite.flatMap((row, y) =>
  [...row].flatMap((pixel, x) => pixel === '.' ? [] : [`${x * 2}px ${y * 2}px ${spriteColors[pixel]}`])
).join(', ');

function WalrusMarker() {
  return (
    <span aria-hidden="true" className="walrus-marker relative hidden h-4 w-6 min-[400px]:block">
      <span className="absolute top-0 left-0 size-[2px]" style={{ boxShadow: spritePixels }} />
    </span>
  );
}

function ScreenshotGallery({ screenshots }) {
  const [selected, setSelected] = useState(0);
  const image = screenshots[selected];

  return (
    <div className="mt-6">
      {screenshots.length > 1 && (
        <div role="group" aria-label="Choose a screenshot" className="mb-3 flex flex-wrap gap-2">
          {screenshots.map(({ src, label }, index) => (
            <button
              key={src}
              type="button"
              aria-controls="walrus-screenshot"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className="walrus-level-button min-h-10 px-3 py-2 text-sm font-medium"
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <figure id="walrus-screenshot">
        <WalrusScreenshot key={image.src} image={image} animate />
        <figcaption className="mt-2 text-sm text-faint">{image.label}</figcaption>
      </figure>
    </div>
  );
}

export default function WalrusCaseStudy() {
  const pageRef = useRef(null);
  const [activeId, setActiveId] = useState('track');
  const level = walrus.levels.find(({ id }) => id === activeId);

  useEffect(() => mountWalrusWaterBackground(pageRef.current), []);

  return (
    <div ref={pageRef} className="walrus-page dashboard-water-page">
      <header className="border-b border-border">
        <div className="container-page pt-7 pb-12 sm:pb-16">
          <a href={`${import.meta.env.BASE_URL}#walrus`} className="inline-block py-2 text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            ← Back to portfolio
          </a>
          <h1 className="mt-9 font-serif text-6xl leading-none font-normal sm:mt-12 sm:text-8xl">{walrus.name}</h1>
          <p className="mt-4 text-xl text-accent">{walrus.summary}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{walrus.description}</p>
          <a href={walrus.url} className="nav-cta mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold">
            Try Walrus
            <Icon name="external" className="size-4" strokeWidth={2} />
          </a>
        </div>
      </header>

      <main className="container-page py-12 sm:py-16">
        <section aria-labelledby="walrus-tour-heading">
          <h2 id="walrus-tour-heading" className="font-serif text-3xl font-normal sm:text-4xl">Explore Walrus</h2>
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-7">
            <div role="group" aria-label="Choose a feature group" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {walrus.levels.map(({ id, label }, index) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeId === id}
                  aria-controls="walrus-level"
                  onClick={() => setActiveId(id)}
                  className="walrus-level-button grid min-h-12 grid-cols-[auto_1fr] items-center gap-2 px-3 text-left text-sm font-semibold min-[400px]:grid-cols-[auto_1fr_1.5rem]"
                >
                  <span aria-hidden="true" className="font-mono text-xs opacity-75">0{index + 1}</span>
                  {label}
                  {activeId === id && <WalrusMarker />}
                </button>
              ))}
            </div>

            <section id="walrus-level" aria-labelledby="walrus-level-heading" className="card-surface min-w-0 p-4 sm:p-7">
              <h3 id="walrus-level-heading" className="text-xl font-semibold sm:text-2xl">{level.title}</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {level.features.map(({ title, description }) => (
                  <li key={title} className="border-t border-border pt-3">
                    <h4 className="text-sm font-semibold text-accent">{title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                  </li>
                ))}
              </ul>

              <ScreenshotGallery key={level.id} screenshots={level.screenshots} />

              {activeId === 'learn' && (
                <div className="mt-5 border-t border-border pt-4">
                  <h4 className="text-base font-semibold">{walrus.example.topic}</h4>
                  <p className="mt-2 text-sm text-muted">{walrus.example.question}</p>
                  <details className="mt-3">
                    <summary className="w-fit cursor-pointer text-sm font-semibold text-accent">Reveal explanation</summary>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{walrus.example.answer}</p>
                  </details>
                </div>
              )}
            </section>
          </div>
        </section>

        <section aria-labelledby="walrus-contact-heading" className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border py-7 sm:mt-16">
          <h2 id="walrus-contact-heading" className="font-serif text-2xl font-normal sm:text-3xl">
            Want something like this for your business?
          </h2>
          <a href={`${import.meta.env.BASE_URL}#contact`} className="nav-cta px-5 py-3 text-sm font-semibold">Get a quote</a>
        </section>
      </main>
    </div>
  );
}
