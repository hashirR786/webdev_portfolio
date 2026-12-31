import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site.config';
import Icon from './ui/Icon';
import PixelName from './ui/PixelName';

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="top"
      className="hero relative isolate flex min-h-svh flex-col overflow-hidden pt-20 pb-7 sm:pt-24 lg:pt-[clamp(5rem,10svh,7rem)] lg:pb-[clamp(1.5rem,5svh,4rem)]"
      aria-labelledby="hero-heading"
    >
      <div className="container-page flex flex-1 flex-col">
        <div className="hero-intro flex max-w-3xl flex-1 flex-col justify-center py-6 sm:py-8">
          <motion.h1
            {...rise(0)}
            id="hero-heading"
            className="text-4xl leading-[1.05] sm:text-5xl lg:text-[clamp(3rem,8svh,4.5rem)]"
          >
            <PixelName name={site.name} />
            <span className="hero-sub mt-3 block text-xl leading-snug font-medium text-accent sm:text-2xl lg:text-[clamp(1.5rem,3.5svh,2rem)]">
              {site.role}
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.08)}
            className="hero-text mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:mt-[clamp(1.25rem,3svh,2rem)]"
          >
            {site.positioning}
          </motion.p>

          <motion.div
            {...rise(0.2)}
            className="hero-actions mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-[clamp(1.5rem,4svh,2.5rem)]"
          >
            <a
              href="#work"
              className="pixel-fire pixel-fire-filled inline-flex items-center gap-2 rounded-md bg-accent px-4 py-3 font-semibold text-accent-ink transition-colors"
            >
              See my work
              <Icon
                name="arrowRight"
                className="size-4"
                strokeWidth={2}
              />
            </a>

            <a
              href="#contact"
              className="py-3 font-medium underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Get a quote
            </a>
          </motion.div>

          <motion.p {...rise(0.26)} className="hero-meta mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-faint">
            <span>{site.location}</span>
            <span className="border-s border-accent/50 ps-3">{site.availability}</span>
          </motion.p>
        </div>

        <motion.dl
          {...rise(0.32)}
          className="hero-stats grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-4 sm:grid-cols-4 sm:gap-x-8 sm:pt-5"
        >
          {site.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-2xl font-semibold text-accent">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
