import { useEffect, useState } from 'react';
import { site, whatsappLink, mailtoLink } from '../data/site.config';
import Icon from './ui/Icon';
import Reveal from './ui/Reveal';

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-full border border-border bg-surface/90 text-muted shadow-lg backdrop-blur transition-all duration-300 hover:border-accent/60 hover:text-accent ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon name="arrowUp" className="size-5" strokeWidth={2} />
    </button>
  );
}

export default function Footer() {
  const socials = [
    { name: 'GitHub', href: site.contact.github, icon: 'github', external: true },
    { name: 'LinkedIn', href: site.contact.linkedin, icon: 'linkedin', external: true },
    { name: 'WhatsApp', href: whatsappLink, icon: 'whatsapp', external: true },
    { name: 'Email', href: mailtoLink, icon: 'mail', external: false },
  ];

  return (
    <>
      <footer className="border-t border-border bg-bg/70 py-12">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <Reveal y={16}>
              <a
                href="#top"
                className="inline-block font-display text-lg font-bold"
              >
                {site.name}
              </a>
              <p className="mt-3 max-w-sm text-sm text-faint">
                {site.role} in {site.location}. Custom websites, e-commerce stores and
                SEO for growing businesses.
              </p>
            </Reveal>

            <Reveal as="ul" y={16} delay={0.08} className="flex gap-2.5">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.name}
                    className="grid size-11 place-items-center rounded-xl border border-border text-muted transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Icon name={social.icon} className="size-5" />
                  </a>
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal
            as="nav"
            y={14}
            aria-label="Footer"
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-8"
          >
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-faint transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </Reveal>

          <Reveal as="p" y={12} className="mt-6 text-sm text-faint">
            &copy; {new Date().getFullYear()} {site.name}. Built from scratch — React,
            Vite and Tailwind CSS.
          </Reveal>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
