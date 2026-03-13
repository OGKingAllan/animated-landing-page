'use client';

import { useRef, useState, useCallback } from 'react';

export default function HeroEntrance() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: '50%', y: '50%' });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightPos({ x: `${x}%`, y: `${y}%` });
  }, []);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: '64px',
      }}
    >
      {/* Background layers */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 30% 70%, rgba(201,168,76,0.04) 0%, transparent 40%),
            linear-gradient(to bottom, #12100e 0%, #0a0908 40%, #1c1410 100%)
          `,
        }}
      />

      {/* Wood texture edges */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(90deg, rgba(28,20,16,0.8) 0%, transparent 15%, transparent 85%, rgba(28,20,16,0.8) 100%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Mouse-tracking spotlight */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(600px circle at ${spotlightPos.x} ${spotlightPos.y}, rgba(245,208,112,0.04) 0%, transparent 60%)`,
          pointerEvents: 'none',
          transition: 'background 0.3s ease-out',
        }}
      />

      {/* Candlelight bloom */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          width: '400px',
          height: '400px',
          marginLeft: '-200px',
          background: 'radial-gradient(circle, rgba(245,208,112,0.08) 0%, transparent 60%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />

      {/* Film grain */}
      <div className="film-grain" aria-hidden />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '900px',
          padding: '0 2rem',
        }}
      >
        {/* Title with eyebrow between IRA and SOUL */}
        <h1
          className="gold-foil"
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            fontSize: 'clamp(2.5rem, 9vw, 7rem)',
            lineHeight: 0.9,
            letterSpacing: '0.2em',
            marginBottom: '1.5rem',
          }}
        >
          <div>IRA</div>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.6875rem',
              fontWeight: 400,
              letterSpacing: '0.2em',
              textTransform: 'uppercase' as const,
              color: '#c9a84c',
              margin: '1rem 0',
              lineHeight: 1,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ width: '24px', height: '1px', background: 'linear-gradient(90deg, transparent, #c9a84c55)' }} />
              Romance Author
              <span style={{ width: '24px', height: '1px', background: 'linear-gradient(90deg, #c9a84c55, transparent)' }} />
            </span>
          </div>
          <div>SOUL</div>
        </h1>

        {/* Diamond divider */}
        <div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}
        >
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a44)' }} />
          <div style={{ width: '4px', height: '4px', background: '#b8944a55', transform: 'rotate(45deg)' }} />
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #b8944a44, transparent)' }} />
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            color: '#c9a84c',
            marginBottom: '1rem',
          }}
        >
          Romance that leaves a mark.
        </p>

        {/* Sub-tagline */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            fontWeight: 300,
            color: '#8a7e6b',
            maxWidth: '500px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}
        >
          Three series. Nine books. Stories that reach into your chest and don&apos;t let go.
        </p>

        {/* CTAs */}
        <div
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' as const }}
        >
          <a href="/books" className="btn-gold">Explore the Books</a>
          <a href="/newsletter" className="btn-ghost">Join the Newsletter</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6875rem',
          letterSpacing: '0.15em',
          color: '#6a5d4e',
          textTransform: 'uppercase' as const,
        }}
      >
        Scroll
      </div>
    </section>
  );
}
