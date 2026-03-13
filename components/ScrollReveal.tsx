'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Animation = 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale-up';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: Animation;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  style?: React.CSSProperties;
  as?: 'div' | 'section' | 'article' | 'span' | 'p';
}

const animationMap: Record<Animation, { from: gsap.TweenVars }> = {
  'fade-up': { from: { opacity: 0, y: 40 } },
  'fade-in': { from: { opacity: 0 } },
  'fade-left': { from: { opacity: 0, x: -40 } },
  'fade-right': { from: { opacity: 0, x: 40 } },
  'scale-up': { from: { opacity: 0, scale: 0.9 } },
};

export default function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 0.9,
  once = true,
  className,
  style,
  as: Tag = 'div',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;

    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(ref.current, { opacity: 1, x: 0, y: 0, scale: 1 });
      return;
    }

    const { from } = animationMap[animation];

    gsap.fromTo(
      ref.current,
      from,
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once,
        },
      }
    );
  }, { scope: ref });

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </Tag>
  );
}
