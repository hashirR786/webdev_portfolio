import { featuredProjects } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import WorkShot from './ui/WorkShot';
import './FeaturedWork.css';

function Blurb({ label, children, delay = 0 }) {
  return (
    <Reveal y={14} delay={delay}>
      <p className="work-label text-sm font-semibold text-accent">
        {label}
      </p>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{children}</p>
    </Reveal>
  );
}

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="scroll-mt-24 py-20 sm:py-28"
      aria-labelledby="work-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="work-heading"
          title="Selected work"
        />
        <Reveal as="p" y={14} className="mt-3 text-sm text-muted sm:text-base">
          Try my work in action with{' '}
          <a
            href="#walrus"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            Walrus
          </a>
          , my study app for CBSE Classes 11–12.
        </Reveal>

        <div className="mt-14 space-y-8 sm:space-y-12">
          {featuredProjects.map((project) => (
            <article key={project.name} className="work-card">
              <div className="grid items-center gap-5 p-4 sm:gap-8 sm:p-7 lg:grid-cols-[3fr_2fr]">
                <WorkShot project={project} />

                <Reveal delay={0.07} className="px-2 pb-2 lg:py-3">
                  <h3 className="work-title text-2xl leading-tight font-semibold sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-base text-muted">{project.tagline}</p>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    <Icon name="external" className="size-4" strokeWidth={2} />
                    Live site
                    <span className="sr-only"> — {project.name} (opens in a new tab)</span>
                  </a>
                </Reveal>
              </div>

              <div className="grid gap-5 border-t border-border bg-bg-soft px-6 py-6 sm:px-7 md:grid-cols-3 md:gap-7">
                <Blurb label="Problem">{project.problem}</Blurb>
                <Blurb label="Solution" delay={0.07}>{project.solution}</Blurb>
                <Blurb label="Result" delay={0.14}>{project.result}</Blurb>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
