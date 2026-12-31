import { moreProjects } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import './MoreProjects.css';

export default function MoreProjects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-linear-to-b from-transparent via-bg-soft/60 to-transparent py-20 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="projects-heading"
          title="More projects (technical)"
        />

        <ul className="project-grid mt-9">
          {moreProjects.map((project, index) => (
            <Reveal as="li" key={project.name} delay={index * 0.06}>
              <article className="project-card">
                <h3 className="text-lg font-bold">{project.name}</h3>

                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted">
                  {project.blurb}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
