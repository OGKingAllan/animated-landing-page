import { allSeries } from '@/lib/books';
import SeriesSection from '@/components/SeriesSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Books — Ira Soul',
  description: 'Explore all three series by Ira Soul — The Ash Series, The Anatomy Series, and The Alter Series. Nine emotionally immersive romance novels.',
};

export default function BooksPage() {
  return (
    <div style={{ paddingTop: '64px' }}>
      {/* Page header — Gothic library atmosphere */}
      <section
        className="spotlight"
        style={{
          padding: '5rem 2rem 4rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(245,208,112,0.04) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 50%, rgba(139, 58, 90, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 50%, rgba(201, 168, 76, 0.05) 0%, transparent 50%)
            `,
            pointerEvents: 'none',
          }}
        />

        {/* Gothic arch silhouettes — left and right edges */}
        <div
          className="gothic-frame"
          aria-hidden
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: '60px',
            background: 'linear-gradient(90deg, rgba(28,20,16,0.6), transparent)',
            clipPath: 'polygon(0 0, 100% 5%, 80% 50%, 100% 95%, 0 100%)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="gothic-frame"
          aria-hidden
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '60px',
            background: 'linear-gradient(270deg, rgba(28,20,16,0.6), transparent)',
            clipPath: 'polygon(100% 0, 0% 5%, 20% 50%, 0% 95%, 100% 100%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          {/* Eyebrow with brass diamond */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ width: '5px', height: '5px', background: '#b8944a55', transform: 'rotate(45deg)' }} />
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #b8944a66, transparent)' }} />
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
              The Library
            </span>
          </div>

          <h1
            className="gold-foil"
            style={{
              fontFamily: "'Cormorant Garant', serif",
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              fontWeight: 300,
              letterSpacing: '0.05em',
              lineHeight: 0.95,
              marginBottom: '1.5rem',
            }}
          >
            All Books
          </h1>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              color: '#8a7d70',
              maxWidth: '520px',
              lineHeight: 1.7,
            }}
          >
            Three series. Three worlds. Nine novels built on secrets, sacrifice, and love that refuses to be anything less than total.
          </p>

          {/* Series quick-nav — brass tabs */}
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '2.5rem',
              flexWrap: 'wrap',
            }}
          >
            {allSeries.map((series) => (
              <a
                key={series.id}
                href={`#${series.id}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: series.accentColor,
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  border: `1px solid ${series.accentColor}33`,
                  background: 'linear-gradient(to bottom, rgba(42,24,16,0.5), rgba(28,20,16,0.6))',
                  boxShadow: `inset 0 1px 0 rgba(201,168,76,0.06), 0 2px 4px rgba(0,0,0,0.3)`,
                  transition: 'all 0.3s ease',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    background: series.accentColor,
                    transform: 'rotate(45deg)',
                    opacity: 0.6,
                  }}
                />
                {series.shortName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Series sections */}
      {allSeries.map((series, index) => (
        <div key={series.id} id={series.id}>
          <SeriesSection series={series} isFirst={index === 0} />
        </div>
      ))}

      {/* Coming soon note — parchment notecard with wax seal */}
      <section
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '560px',
            margin: '0 auto',
            padding: '2.5rem',
            background: `
              radial-gradient(ellipse at 30% 20%, rgba(30,20,16,0.95) 0%, transparent 80%),
              #1a1410
            `,
            border: '1px solid #3d261c44',
            boxShadow: 'inset 0 1px 0 rgba(201,168,76,0.05), 0 4px 16px rgba(0,0,0,0.4)',
            transform: 'rotate(-0.5deg)',
            position: 'relative',
          }}
        >
          {/* Gold diamond ornament */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a44)' }} />
            <div style={{ width: '8px', height: '8px', background: 'linear-gradient(135deg, #c9a84c, #8b6914)', transform: 'rotate(45deg)', boxShadow: '0 0 8px rgba(201,168,76,0.25)' }} />
            <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, #b8944a44, transparent)' }} />
          </div>

          <p
            style={{
              fontFamily: "'Cormorant Garant', serif",
              fontSize: '1.125rem',
              fontStyle: 'italic',
              color: '#8a7d70',
              lineHeight: 1.7,
              marginBottom: '1.5rem',
            }}
          >
            The Ash Series is available now on Amazon. The Anatomy Series and The Alter Series are coming soon — sign up below to be the first to know when they launch.
          </p>
          <a href="/newsletter" className="btn-gold">
            Get Notified
          </a>
        </div>
      </section>
    </div>
  );
}
