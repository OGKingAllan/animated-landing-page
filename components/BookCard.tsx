'use client';

import { useState } from 'react';
import type { Book, Series } from '@/lib/books';
import MouseTracker from './MouseTracker';

type BookCardProps = {
  book: Book;
  series: Series;
  index?: number;
};

export default function BookCard({ book, series }: BookCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <MouseTracker
      maxTilt={10}
      scale={1.02}
      className="book-3d-container"
      style={{ position: 'relative', height: '100%' }}
      onClick={() => setFlipped(!flipped)}
    >
      <article
        className="book-3d-inner"
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          minHeight: '500px',
          height: '100%',
        }}
      >
        {/* ─── FRONT FACE ─── */}
        <div className="book-3d-front book-card book-spine deckled-edge" style={{ display: 'flex', flexDirection: 'column', overflow: 'visible' }}>
          {/* Cover — actual image or placeholder */}
          <div
            className={book.coverImage ? 'brass-corners' : 'ribbon-bookmark brass-corners'}
            style={{
              aspectRatio: '2 / 3',
              background: book.coverImage ? '#0f0a08' : `
                radial-gradient(ellipse at 30% 40%, ${series.accentColor}15 0%, transparent 50%),
                radial-gradient(ellipse at 70% 60%, rgba(42,24,16,0.7) 0%, transparent 60%),
                linear-gradient(160deg, #241c16 0%, #1a1210 40%, #0f0a08 100%)
              `,
              borderBottom: `1px solid ${series.accentColor}18`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {book.coverImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={book.coverImage}
                alt={`${book.title} cover`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            ) : (
              <>
                {/* Leather grain overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23c)' opacity='0.1'/%3E%3C/svg%3E")`,
                    mixBlendMode: 'overlay' as const,
                    pointerEvents: 'none' as const,
                  }}
                />

                {/* Embossed book number */}
                <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: '5.5rem',
                      fontWeight: 300,
                      color: `${series.accentColor}20`,
                      lineHeight: 1,
                      letterSpacing: '0.12em',
                      marginBottom: '0.5rem',
                      textShadow: `0 1px 0 ${series.accentColor}18, 0 -1px 0 rgba(0,0,0,0.5)`,
                    }}
                  >
                    {book.coverPlaceholderLabel}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: '0.5625rem',
                      letterSpacing: '0.25em',
                      textTransform: 'uppercase' as const,
                      color: `${series.accentColor}35`,
                    }}
                  >
                    Coming Soon
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Card content — parchment-tinted */}
          <div
            style={{
              padding: '1.5rem',
              paddingLeft: '1.75rem',
              flex: 1,
              display: 'flex',
              flexDirection: 'column' as const,
              gap: '0.75rem',
              background: 'linear-gradient(to bottom, #1a1510, #151210)',
              position: 'relative',
            }}
          >
            {/* Series badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: "var(--font-sans)",
                fontSize: '0.625rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase' as const,
                color: series.accentColor,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '1px',
                  background: `linear-gradient(90deg, ${series.accentColor}, ${series.accentColor}44)`,
                }}
              />
              {series.shortName} Series · Book {book.coverPlaceholderLabel}
            </div>

            {/* Title */}
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: '1.375rem',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#f0ebe0',
                letterSpacing: '0.01em',
              }}
            >
              {book.title}
            </h3>

            {/* Tagline */}
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: '0.9375rem',
                fontStyle: 'italic',
                color: series.accentColor,
                lineHeight: 1.4,
                opacity: 0.85,
                minHeight: '2.8em',
              }}
            >
              {book.tagline}
            </p>

            {/* CTA */}
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column' as const, gap: '0.5rem' }}>
              {book.buyLink && (
                <a
                  href={book.buyLink}
                  className="btn-gold"
                  style={{ fontSize: '0.6875rem', justifyContent: 'center', padding: '0.5rem 1rem' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Buy on Amazon
                </a>
              )}
              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: '0.625rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase' as const,
                  color: '#5a4a40',
                  opacity: 0.6,
                  textAlign: 'center' as const,
                }}
              >
                Click to read more →
              </div>
            </div>
          </div>
        </div>

        {/* ─── BACK FACE ─── */}
        <div
          className="book-3d-back"
          style={{
            background: `
              radial-gradient(ellipse at 50% 30%, rgba(30,20,16,0.95) 0%, transparent 80%),
              #1a1410
            `,
            border: '1px solid #3d261c55',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            overflow: 'auto',
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: '0.625rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase' as const,
              color: series.accentColor,
            }}
          >
            {series.shortName} Series · Book {book.coverPlaceholderLabel}
          </div>

          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: '1.5rem',
              fontWeight: 400,
              color: '#f0ebe0',
            }}
          >
            {book.title}
          </h3>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: '0.6875rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase' as const,
              color: '#5a4a40',
            }}
          >
            {book.characters}
          </p>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: '0.875rem',
              lineHeight: 1.7,
              color: '#8a7d70',
              flex: 1,
            }}
          >
            {book.blurb}
          </p>

          <div style={{ borderTop: '1px solid #2a1810', paddingTop: '1rem' }}>
            {book.buyLink ? (
              <a
                href={book.buyLink}
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.75rem' }}
                onClick={(e) => e.stopPropagation()}
              >
                Buy on Amazon
              </a>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: "var(--font-sans)",
                  fontSize: '0.6875rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase' as const,
                  color: '#5a4a40',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${series.accentColor}, ${series.accentColor}88)`,
                  }}
                />
                Coming Soon to Amazon
              </div>
            )}
          </div>

          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: '0.625rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase' as const,
              color: '#5a4a40',
              opacity: 0.6,
              textAlign: 'center',
            }}
          >
            Click to flip back
          </div>
        </div>
      </article>
    </MouseTracker>
  );
}
