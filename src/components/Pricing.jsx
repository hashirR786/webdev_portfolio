import { pricing, pricingNote } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-y border-border bg-bg-soft/60 py-20 sm:py-28"
      aria-labelledby="pricing-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="pricing-heading"
          align="center"
          title="Project pricing"
          lead="Business and E-commerce projects are quoted based on what you need."
        />

        <div className="mt-14 grid items-start gap-5 lg:grid-cols-3">
          {pricing.map((tier, index) => (
            <Reveal
              key={tier.name}
              delay={index * 0.08}
              className={`flex h-full flex-col rounded-card border border-t-2 bg-surface p-7 sm:p-8 ${
                tier.highlighted
                  ? 'border-border border-t-accent'
                  : 'border-border'
              }`}
            >
              <h3 className="font-display text-xl font-bold">{tier.name}</h3>
              <p className="mt-1.5 min-h-10 text-sm text-faint">{tier.best}</p>

              {tier.price && (
                <p className="mt-6 font-display text-4xl font-bold">{tier.price}</p>
              )}

              <ul className="mt-7 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                    <Icon
                      name="check"
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      strokeWidth={2.4}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-block rounded-md px-6 py-3.5 text-center text-sm font-semibold transition-colors ${tier.price ? 'pixel-fire' : ''} ${
                  tier.highlighted
                    ? 'bg-accent text-accent-ink hover:bg-text'
                    : 'border border-border hover:border-accent/60 hover:text-accent'
                }`}
              >
                {tier.cta}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-faint">
            {pricingNote}{' '}
            <a
              href="#contact"
              className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Ask for a custom quote
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
