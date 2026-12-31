import Reveal from './Reveal';

export default function SectionHeading({ title, lead, align = 'left', id }) {
  const centered = align === 'center';

  return (
    <div
      className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      <Reveal delay={0.05}>
        <h2 id={id} className="font-serif text-3xl leading-tight font-normal sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>

      {lead && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
