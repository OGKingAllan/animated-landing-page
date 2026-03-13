'use client';

import type { Series } from '@/lib/books';
import BookCard from './BookCard';
import ScrollReveal from './ScrollReveal';
import StaggerReveal from './StaggerReveal';
import TextReveal from './TextReveal';

type SeriesSectionProps = {
  series: Series;
  isFirst?: boolean;
};

export default function SeriesSection({ series, isFirst = false }: SeriesSectionProps) {
  return (
    <section
      className="spotlight"
      style={{
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Brass ornamental divider between series */}
      {!isFirst && (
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
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a44)' }} />
          <div style={{ width: '5px', height: '5px', background: '#b8944a66', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, #b8944a44, transparent)' }} />
        </div>
      )}

      {/* Background atmosphere — series accent glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at 10% 50%, ${series.accentColor}08 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        {/* Series header */}
        <ScrollReveal animation="fade-up" style={{ marginBottom: '3.5rem' }}>
          {/* Eyebrow with brass rule */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ width: '5px', height: '5px', background: `${series.accentColor}66`, transform: 'rotate(45deg)' }} />
            <div
              style={{
                width: '40px',
                height: '1px',
                background: `linear-gradient(90deg, ${series.accentColor}88, ${series.accentColor}22)`,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: '0.6875rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: series.accentColor,
              }}
            >
              Series
            </span>
          </div>

          {/* Series name — animated text reveal */}
          <TextReveal
            text={series.name}
            splitBy="word"
            delay={0.2}
            staggerDelay={0.08}
            duration={0.6}
            as="h2"
            triggerOnScroll
            className="gold-foil"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 300,
              letterSpacing: '0.03em',
              lineHeight: 1,
              marginBottom: '1rem',
            }}
          />

          {/* Tagline */}
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: '1.125rem',
              fontStyle: 'italic',
              color: series.accentColor,
              marginBottom: '0.75rem',
              letterSpacing: '0.02em',
            }}
          >
            {series.tagline}
          </p>

          {/* Aesthetic note */}
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: '0.875rem',
              color: '#5a4a40',
              letterSpacing: '0.03em',
              maxWidth: '480px',
            }}
          >
            {series.aesthetic}
          </p>
        </ScrollReveal>

        {/* Book grid — staggered reveal */}
        <StaggerReveal
          stagger={0.15}
          delay={0.1}
          className="books-grid"
          style={{
            display: 'grid',
            gap: '2rem',
          }}
        >
          {series.books.map((book, index) => (
            <BookCard key={book.id} book={book} series={series} index={index} />
          ))}
        </StaggerReveal>

        {/* Wood shelf surface beneath books */}
        <ScrollReveal animation="scale-up" delay={0.3}>
          <div
            className="texture-wood"
            style={{
              marginTop: '1.5rem',
              height: '12px',
              borderRadius: '0 0 2px 2px',
              boxShadow: `
                0 4px 16px rgba(0,0,0,0.6),
                inset 0 2px 4px rgba(201,168,76,0.04),
                inset 0 -1px 0 rgba(0,0,0,0.4)
              `,
            }}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
