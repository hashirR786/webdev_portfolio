import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site.config';
import Icon from './ui/Icon';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('');
  const reduce = useReducedMotion();

  // Compact the header once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  //
  // Measured on scroll rather than with IntersectionObserver: the sections
  // vary a lot in height, so "whichever section owns the point just below the
  // header" tracks the reader far more faithfully than intersection ratios.
  useEffect(() => {
    const sections = site.nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    let frame = 0;

    function measure() {
      frame = 0;
      const line = window.innerHeight * 0.3;

      // At the very bottom of the page, the last section is the active one.
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      if (atBottom) {
        setCurrent(`#${sections[sections.length - 1].id}`);
        return;
      }

      let active = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) active = `#${section.id}`;
      }
      setCurrent(active);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Lock the page behind the mobile menu and close it on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <header
        className={`nav-background fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border bg-bg/80 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 sm:h-18">
          <nav aria-label="Main" className="col-start-2 hidden items-center gap-1 md:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={current === item.href ? 'location' : undefined}
                className="nav-link px-3.5 py-2 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="col-start-3 flex items-center gap-2 justify-self-end">
            <a
              href="#contact"
              className="nav-cta hidden px-4 py-2.5 text-sm font-semibold sm:inline-block"
            >
              Get a quote
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-xl border border-border text-text md:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile"
              className="container-page flex h-full flex-col justify-center gap-2 pb-16"
            >
              {site.nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  aria-current={current === item.href ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.05 + index * 0.05 }}
                  className="nav-link border-b border-border py-4 font-display text-2xl font-semibold"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="nav-cta mt-6 px-6 py-4 text-center font-display text-lg font-bold"
              >
                Get a quote
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
