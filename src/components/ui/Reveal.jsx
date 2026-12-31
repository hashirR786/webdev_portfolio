import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-reveal wrapper. Animates once, on entry, and becomes a plain
 * passthrough when the visitor asks for reduced motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  scale = 1,
  as = 'div',
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={`scroll-reveal ${className}`}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -24px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
