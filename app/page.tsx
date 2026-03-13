import Link from 'next/link';
import { allSeries } from '@/lib/books';
import HeroEntrance from '@/components/HeroEntrance';
import ScrollReveal from '@/components/ScrollReveal';
import StaggerReveal from '@/components/StaggerReveal';
import QuoteUnroll from '@/components/QuoteUnroll';

export default function HomePage() {
  return (
    <>
      {/* ─── Hero — Orchestrated Book Opening ────────────────── */}
      <HeroEntrance />

      {/* ─── The Collections — Series Teasers ───────────────── */}
      <section
        className="spotlight"
        style={{ padding: '6rem 2rem', position: 'relative' }}
      >
        {/* Brass top divider */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '80%',
            maxWidth: '600px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a33)' }} />
          <div style={{ width: '5px', height: '5px', background: '#b8944a55', transform: 'rotate(45deg)' }} />
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, #b8944a33, transparent)' }} />
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Section header — brass framed */}
          <ScrollReveal animation="fade-up" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ width: '5px', height: '5px', background: '#b8944a44', transform: 'rotate(45deg)' }} />
              <div style={{ flex: 1, maxWidth: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a33)' }} />
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: '0.6875rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#b8944a',
                  opacity: 0.8,
                }}
              >
                The Collections
              </span>
              <div style={{ flex: 1, maxWidth: '60px', height: '1px', background: 'linear-gradient(90deg, #b8944a33, transparent)' }} />
              <div style={{ width: '5px', height: '5px', background: '#b8944a44', transform: 'rotate(45deg)' }} />
            </div>
            <h2
              className="gold-foil"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 300,
                letterSpacing: '0.05em',
              }}
            >
              Three Worlds. Nine Stories.
            </h2>
          </ScrollReveal>

          {/* Series cards — staggered reveal */}
          <StaggerReveal
            stagger={0.15}
            className="series-grid"
            style={{
              display: 'grid',
              gap: '1.5rem',
              justifyContent: 'center',
            }}
          >
            {allSeries.map((series) => (
              <Link
                key={series.id}
                href="/books"
                style={{ textDecoration: 'none', height: '100%' }}
              >
                <div
                  className="book-card book-spine"
                  style={{
                    padding: '2rem',
                    paddingLeft: '2.25rem',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'block',
                    height: '100%',
                  }}
                >
                  {/* Accent glow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '120px',
                      height: '120px',
                      background: `radial-gradient(circle, ${series.accentColor}12, transparent 70%)`,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Accent line */}
                  <div
                    style={{
                      width: '2px',
                      height: '40px',
                      background: `linear-gradient(to bottom, ${series.accentColor}, transparent)`,
                      marginBottom: '1.5rem',
                    }}
                  />

                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: '1.625rem',
                      fontWeight: 400,
                      color: '#f0ebe0',
                      marginBottom: '0.75rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {series.name}
                  </h3>

                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: '1rem',
                      fontStyle: 'italic',
                      color: series.accentColor,
                      marginBottom: '1rem',
                      lineHeight: 1.5,
                      opacity: 0.9,
                      minHeight: '3em',
                    }}
                  >
                    {series.tagline}
                  </p>

                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: '0.8125rem',
                      color: '#5a4a40',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                      minHeight: '2.6em',
                    }}
                  >
                    {series.aesthetic}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: "var(--font-sans)",
                      fontSize: '0.6875rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: series.accentColor,
                    }}
                  >
                    View Series
                    <span style={{ fontSize: '0.875rem' }}>→</span>
                  </div>

                  {/* Embossed book count */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '1.5rem',
                      right: '1.5rem',
                      fontFamily: "var(--font-serif)",
                      fontSize: '3rem',
                      fontWeight: 300,
                      color: `${series.accentColor}10`,
                      lineHeight: 1,
                      letterSpacing: '0.1em',
                      textShadow: `0 1px 0 ${series.accentColor}08, 0 -1px 0 rgba(0,0,0,0.3)`,
                    }}
                  >
                    3
                  </div>
                </div>
              </Link>
            ))}
          </StaggerReveal>

          {/* Wood shelf under series cards */}
          <div
            className="texture-wood"
            style={{
              marginTop: '1rem',
              height: '10px',
              borderRadius: '0 0 2px 2px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.5), inset 0 2px 3px rgba(201,168,76,0.03)',
            }}
          />

          <ScrollReveal animation="fade-up" delay={0.2} style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/books" className="btn-ghost">
              See All 9 Books
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Quote section — parchment unroll ─────────────── */}
      <QuoteUnroll />
    </>
  );
}
