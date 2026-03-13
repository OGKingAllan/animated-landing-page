'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function QuoteUnroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !cardRef.current || !contentRef.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cardRef.current, { clipPath: 'inset(0 0 0% 0)' });
      gsap.set(contentRef.current.children, { opacity: 1, y: 0 });
      return;
    }

    // Unroll the parchment card
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    });

    tl.fromTo(
      cardRef.current,
      { clipPath: 'inset(0 0 100% 0)' },
      { clipPath: 'inset(0 0 0% 0)', duration: 1.0, ease: 'power3.out' }
    );

    // Stagger in content after unroll
    tl.fromTo(
      contentRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
      '-=0.3'
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '6rem 2rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Spotlight from above */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(245,208,112,0.05) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={cardRef}
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          position: 'relative',
          padding: '3rem 2.5rem',
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(30,20,16,0.95) 0%, transparent 80%),
            radial-gradient(ellipse at 70% 80%, rgba(26,18,14,0.9) 0%, transparent 80%),
            #1a1410
          `,
          border: '1px solid #3d261c44',
          boxShadow: 'inset 0 1px 0 rgba(201,168,76,0.06), 0 4px 20px rgba(0,0,0,0.4)',
          clipPath: 'inset(0 0 100% 0)',
        }}
      >
        <div ref={contentRef}>
          {/* Gold drop cap quote mark */}
          <div
            className="gold-foil"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '5rem',
              lineHeight: 0.6,
              marginBottom: '1rem',
            }}
          >
            &ldquo;
          </div>
          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.375rem, 2.5vw, 1.875rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              color: '#f0ebe0',
              lineHeight: 1.6,
              letterSpacing: '0.02em',
              marginBottom: '2rem',
            }}
          >
            Emotionally immersive love stories filled with tension, vulnerability, and unforgettable chemistry. Written to leave a mark long after the final page.
          </blockquote>

          <Link href="/about" className="btn-ghost" style={{ fontSize: '0.75rem' }}>
            About Ira Soul
          </Link>
        </div>
      </div>
    </section>
  );
}
