import { process } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 py-20 sm:py-28"
      aria-labelledby="process-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="process-heading"
          title="From brief to launch"
        />

        <ol className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.1}
              className="border-t border-border pt-4"
            >
              <h3 className="flex items-baseline gap-2 text-lg font-semibold">
                <span aria-hidden="true" className="font-serif text-accent">{index + 1}.</span>
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
