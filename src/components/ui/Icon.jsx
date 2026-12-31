/**
 * One inline SVG sprite component. Inline beats an icon font or an icon
 * package here: zero extra network requests, zero layout shift, and it
 * inherits currentColor so both themes work for free.
 */

const paths = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9Z" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.2l2.1 10.4a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17.5" cy="19.5" r="1.3" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.9 4.9L19 10l-5.1 2.1L12 17l-1.9-4.9L5 10l5.1-2.1L12 3Z" />
      <path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-8 8H8l-4 2 1.2-3.6A8 8 0 1 1 21 12Z" />
      <path d="M9 11h6M9 14.5h3.5" />
    </>
  ),
  pen: (
    <>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z" />
      <path d="m14.5 5.5 3 3" />
    </>
  ),
  code: (
    <>
      <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
    </>
  ),
  rocket: (
    <>
      <path d="M13.5 3C17 4 20 7 21 10.5l-6.5 6.5-3-3L13.5 3Z" />
      <path d="M11.5 14.5 7 10M7 14l-3 6 6-3" />
      <circle cx="15.5" cy="8.5" r="1.4" />
    </>
  ),
  bolt: (
    <>
      <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.4-3 8.2-7.5 9.5-4.5-1.3-7.5-5.1-7.5-9.5V6L12 3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  rupee: (
    <>
      <path d="M7 4h10M7 9h10M15.5 4c0 3.3-2.4 5-6 5h-.5l7 11" />
    </>
  ),
  check: (
    <>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </>
  ),
  arrowUp: (
    <>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h4.5" />
    </>
  ),
  github: (
    <>
      <path d="M9 19.5c-4 1.2-4-2.1-5.6-2.6m11.2 5.1v-3.3c0-1 .1-1.4-.5-2 2.2-.3 4.2-1.1 4.2-5a3.9 3.9 0 0 0-1.1-2.7 3.6 3.6 0 0 0-.1-2.8s-1.2-.3-3.7 1.4a9.3 9.3 0 0 0-5 0C5.9 5.9 4.7 6.2 4.7 6.2a3.6 3.6 0 0 0-.1 2.8 3.9 3.9 0 0 0-1.1 2.8c0 3.8 2 4.6 4.2 5-.6.6-.6 1.2-.5 2v3.3" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M7.5 10.5V17M7.5 7.3v.1M11.5 17v-3.6a2 2 0 0 1 4 0V17M11.5 17v-6.5" />
    </>
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 7 7.3 5.2a2 2 0 0 0 2.4 0L20.5 7" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.6a8.6 8.6 0 0 1-12.7 7.6L3.5 20.5l1.4-4.6A8.6 8.6 0 1 1 21 11.6Z" />
      <path d="M9 9c0 3 2 5 5 5 1 0 1.5-.6 1.5-1.2 0-.3-1.6-1.3-1.9-1.3-.4 0-.7.8-1 .8-.6 0-1.9-1.3-1.9-1.9 0-.3.8-.6.8-1 0-.3-1-1.9-1.3-1.9C9.6 7.5 9 8 9 9Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </>
  ),
  moon: (
    <>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
};

export default function Icon({ name, className = 'size-6', strokeWidth = 1.6 }) {
  const content = paths[name];
  if (!content) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  );
}
