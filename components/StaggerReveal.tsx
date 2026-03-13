'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Animation = 'fade-up' | 'fade-left' | 'fade-right';

const animFromMap: Record<Animation, gsap.TweenVars> = {
  'fade-up': { opacity: 0, y: 30 },
  'fade-left': { opacity: 0, x: -30 },
  'fade-right': { opacity: 0, x: 30 },
};

const animToMap: Record<Animation, gsap.TweenVars> = {
  'fade-up': { opacity: 1, y: 0 },
  'fade-left': { opacity: 1, x: 0 },
  'fade-right': { opacity: 1, x: 0 },
};

interface StaggerRevealProps {
  children: React.ReactNode;
  stagger?: number;
  duration?: number;
  delay?: number;
  animation?: Animation;
  className?: string;
  style?: React.CSSProperties;
  childSelector?: string;
  as?: 'div' | 'ul' | 'section';
}

export default function StaggerReveal({
  children,
  stagger = 0.12,
  duration = 0.8,
  delay = 0,
  animation = 'fade-up',
  className,
  style,
  childSelector = ':scope > *',
  as: Tag = 'div',
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(ref.current.querySelectorAll(childSelector), { opacity: 1, x: 0, y: 0 });
      return;
    }

    const els = ref.current.querySelectorAll(childSelector);
    if (!els.length) return;

    gsap.fromTo(
      els,
      animFromMap[animation],
      {
        ...animToMap[animation],
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, { scope: ref });

  return (
    <Tag ref={ref as React.RefObject<never>} className={className} style={style}>
      {children}
    </Tag>
  );
}
