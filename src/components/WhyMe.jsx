import { whyMe } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';

export default function WhyMe() {
  return (
    <section
      id="why"
      className="scroll-mt-24 py-20 sm:py-28"
      aria-labelledby="why-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="why-heading"
          title="Working with me"
          lead="I handle the design, development, launch, and support myself."
        />

        <ul className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {whyMe.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 0.06} className="flex gap-4">
              <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
