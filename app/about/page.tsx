'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import StaggerReveal from '@/components/StaggerReveal';
import TextReveal from '@/components/TextReveal';

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '64px' }}>
      <section
        className="candlelight"
        style={{
          minHeight: 'calc(100vh - 64px)',
          padding: '5rem 2rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Atmospheric background — author's study */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at 80% 20%, rgba(245,208,112,0.05) 0%, transparent 40%),
              radial-gradient(ellipse at 20% 80%, rgba(184, 148, 74, 0.06) 0%, transparent 50%),
              radial-gradient(ellipse at 0% 50%, rgba(28,20,16,0.5) 0%, transparent 30%),
              radial-gradient(ellipse at 100% 50%, rgba(28,20,16,0.5) 0%, transparent 30%)
            `,
            pointerEvents: 'none',
          }}
        />

        <div
          className="about-grid"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
            gap: '6rem',
            alignItems: 'start',
          }}
        >
          {/* Author photo placeholder — gilt frame with zoom reveal */}
          <ScrollReveal animation="scale-up" duration={1.1}>
            <div>
              <div
                className="brass-corners"
                style={{
                  aspectRatio: '1 / 1',
                  background: `
                    radial-gradient(ellipse at 30% 40%, rgba(184, 148, 74, 0.08) 0%, transparent 50%),
                    radial-gradient(ellipse at 70% 60%, rgba(42,24,16,0.7) 0%, transparent 60%),
                    linear-gradient(160deg, #241c16 0%, #1a1210 40%, #0f0a08 100%)
                  `,
                  border: '2px solid #b8944a33',
                  boxShadow: `
                    inset 0 2px 0 rgba(201,168,76,0.08),
                    inset 0 -2px 0 rgba(0,0,0,0.3),
                    0 4px 20px rgba(0,0,0,0.5),
                    0 0 0 4px rgba(28,20,16,0.8),
                    0 0 0 5px #b8944a22
                  `,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {/* Leather grain */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23a)' opacity='0.08'/%3E%3C/svg%3E")`,
                    mixBlendMode: 'overlay' as const,
                    pointerEvents: 'none' as const,
                  }}
                />

                {/* IS monogram logo */}
                <img
                  src="/author.png"
                  alt="Ira Soul"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                  }}
                />
              </div>

              {/* Quote below photo — bookmark edge feel */}
              <ScrollReveal animation="fade-left" delay={0.3}>
                <div
                  style={{
                    marginTop: '2rem',
                    paddingLeft: '1rem',
                    borderLeft: '2px solid #b8944a33',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Cormorant Garant', serif",
                      fontSize: '1rem',
                      fontStyle: 'italic',
                      color: '#8a7d70',
                      lineHeight: 1.7,
                    }}
                  >
                    &ldquo;She writes like late-night confessions — raw, intimate, and impossible to forget.&rdquo;
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          {/* Bio content */}
          <div>
            {/* Eyebrow */}
            <ScrollReveal animation="fade-right" delay={0.1}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '2rem',
                }}
              >
                <div style={{ width: '5px', height: '5px', background: '#b8944a55', transform: 'rotate(45deg)' }} />
                <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #b8944a88, transparent)' }} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.6875rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#b8944a',
                    opacity: 0.8,
                  }}
                >
                  The Author
                </span>
              </div>
            </ScrollReveal>

            {/* Name — gold foil with text reveal */}
            <h1
              className="gold-foil"
              style={{
                fontFamily: "'Cormorant Garant', serif",
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 300,
                letterSpacing: '0.05em',
                lineHeight: 0.95,
                marginBottom: '2rem',
              }}
            >
              <TextReveal text="Ira Soul" splitBy="char" staggerDelay={0.06} triggerOnScroll />
            </h1>

            {/* Tagline */}
            <ScrollReveal animation="fade-up" delay={0.2}>
              <p
                style={{
                  fontFamily: "'Cormorant Garant', serif",
                  fontSize: '1.375rem',
                  fontStyle: 'italic',
                  color: '#c9a84c',
                  marginBottom: '2.5rem',
                  lineHeight: 1.4,
                  letterSpacing: '0.02em',
                }}
              >
                Romance that leaves a mark.
              </p>
            </ScrollReveal>

            {/* Brass divider */}
            <ScrollReveal animation="fade-in" delay={0.3}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '80px', marginBottom: '2.5rem' }}>
                <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, #b8944a55, transparent)' }} />
                <div style={{ width: '4px', height: '4px', background: '#b8944a44', transform: 'rotate(45deg)' }} />
              </div>
            </ScrollReveal>

            {/* Bio paragraphs — staggered reveal with bookmark thread */}
            <StaggerReveal stagger={0.15} animation="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              {[
                "Ira Soul is a pen name — but the stories are real. I write emotionally immersive romance filled with tension, vulnerability, and unforgettable chemistry. I explore multiple subgenres, but at the core it's always the same thing: powerful connection and characters you can't forget.",
                "My stories reach across architectural noir, dark medical romance, and paranormal vampire fiction — but every series shares the same DNA: obsessive intensity, slow-building desire, and a love that costs something real to earn.",
                "I write to leave a mark long after the final page.",
              ].map((text, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '1rem',
                    color: '#b0a898',
                    lineHeight: 1.8,
                    paddingLeft: '1rem',
                    borderLeft: '1px solid #b8944a22',
                  }}
                >
                  {text}
                </p>
              ))}
            </StaggerReveal>

            {/* Writing style — leather notecard with slide-in */}
            <ScrollReveal animation="fade-right" delay={0.1}>
              <div
                className="texture-leather border-embossed"
                style={{
                  padding: '1.75rem',
                  marginBottom: '2.5rem',
                  position: 'relative',
                }}
              >
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.6875rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#b8944a',
                    marginBottom: '1.25rem',
                    opacity: 0.8,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  Writing Style
                </p>
                <StaggerReveal stagger={0.1} animation="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative', zIndex: 1 }}>
                  {[
                    { label: 'Heat Level', value: 'Medium to high — tension builds before everything else' },
                    { label: 'Themes', value: 'Second chances, healing, vulnerability, love after heartbreak' },
                    { label: 'Voice', value: 'Raw, intimate, sensory-focused, slightly poetic' },
                    { label: 'Promise', value: 'Every book earns its ending — nothing is given for free' },
                  ].map((item) => (
                    <div key={item.label} className="writing-row">
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.75rem',
                          color: '#8a7d70',
                          letterSpacing: '0.05em',
                          minWidth: '100px',
                          paddingTop: '0.1rem',
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.875rem',
                          color: '#b0a898',
                          lineHeight: 1.5,
                        }}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </StaggerReveal>
              </div>
            </ScrollReveal>

            {/* CTAs */}
            <ScrollReveal animation="fade-up" delay={0.2}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/books" className="btn-gold">
                  Read the Books
                </Link>
                <Link href="/newsletter" className="btn-ghost">
                  Join the Newsletter
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
