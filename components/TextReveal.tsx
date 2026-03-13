'use client';

import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface TextRevealProps {
  text: string;
  splitBy?: 'char' | 'word';
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  triggerOnScroll?: boolean;
}

export default function TextReveal({
  text,
  splitBy = 'char',
  delay = 0,
  staggerDelay = 0.03,
  duration = 0.5,
  className,
  style,
  as: Tag = 'span',
  triggerOnScroll = false,
}: TextRevealProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  const isInView = useInView(ref, { once: true, margin: '-15% 0px' });

  // Check reduced motion
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return <Tag className={className} style={style}>{text}</Tag>;
  }

  const shouldAnimate = triggerOnScroll ? isInView : true;
  const units = splitBy === 'char' ? text.split('') : text.split(' ');

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ ...style, display: 'inline-block', overflow: 'hidden' }}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 20, rotateX: -40 }}
          animate={shouldAnimate ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 20, rotateX: -40 }}
          transition={{
            duration,
            delay: delay + i * staggerDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            display: 'inline-block',
            whiteSpace: unit === ' ' || splitBy === 'word' ? 'pre' : undefined,
          }}
        >
          {splitBy === 'word' && i < units.length - 1 ? `${unit} ` : unit}
        </motion.span>
      ))}
    </Tag>
  );
}
