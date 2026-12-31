import { services } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import './Services.css';

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-border bg-bg-soft/60 py-20 sm:py-28"
      aria-labelledby="services-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="services-heading"
          title="Web development services"
        />

        <ul className="mt-9 grid gap-px overflow-hidden rounded-card border border-border bg-surface/90 sm:grid-cols-2">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="service-card p-5 outline outline-1 outline-border sm:p-6 lg:p-8"
            >
              <Reveal y={16} delay={(index % 2) * 0.09} className="flex h-full flex-col">
                <h3 className="flex items-center gap-3 text-xl font-semibold sm:text-[1.375rem]">
                  <Icon name={service.icon} className="size-5 shrink-0 text-accent" />
                  {service.title}
                </h3>

                <div className="mt-3 space-y-1.5">
                  {service.lines.map((line) => (
                    <p key={line} className="text-[0.95rem] leading-relaxed text-muted">
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <p className="mb-2 text-sm font-medium text-text">What&rsquo;s included</p>
                  <ul className="space-y-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                        <Icon
                          name="check"
                          className="mt-0.5 size-4 shrink-0 text-accent"
                          strokeWidth={2.4}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
