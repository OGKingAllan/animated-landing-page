'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import ScrollReveal from '@/components/ScrollReveal';
import StaggerReveal from '@/components/StaggerReveal';

export default function NewsletterPage() {
  const [formState, setFormState] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formState.email, name: formState.name }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError('Something went wrong. Try again.');
      }
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ paddingTop: '64px' }}>
      <section
        className="spotlight"
        style={{
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          padding: '5rem 2rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Atmospheric background */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(245,208,112,0.04) 0%, transparent 40%),
              radial-gradient(ellipse at 30% 40%, rgba(201, 168, 76, 0.05) 0%, transparent 55%),
              radial-gradient(ellipse at 70% 70%, rgba(42,24,16,0.3) 0%, transparent 50%)
            `,
            pointerEvents: 'none',
          }}
        />

        <ScrollReveal animation="scale-up" duration={0.8} style={{ width: '100%' }}>
          <div
            className="newsletter-card"
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              width: '100%',
              position: 'relative',
              padding: '3rem 2.5rem',
              background: `
                radial-gradient(ellipse at 30% 20%, rgba(30,20,16,0.95) 0%, transparent 80%),
                radial-gradient(ellipse at 70% 80%, rgba(26,18,14,0.9) 0%, transparent 80%),
                #1a1410
              `,
              border: '1px solid #3d261c55',
              boxShadow: `
                inset 0 1px 0 rgba(201,168,76,0.06),
                0 8px 32px rgba(0,0,0,0.5)
              `,
              transform: 'rotate(-0.5deg)',
            }}
          >
            {/* Wax seal at top center — hover melt effect */}
            <div
              style={{
                position: 'absolute',
                top: '-16px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a44)' }} />
              <div style={{ width: '10px', height: '10px', background: 'linear-gradient(135deg, #c9a84c, #8b6914)', transform: 'rotate(45deg)', boxShadow: '0 0 10px rgba(201,168,76,0.3)' }} />
              <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, #b8944a44, transparent)' }} />
            </div>

            {/* Eyebrow */}
            <ScrollReveal animation="fade-in" delay={0.2}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginTop: '0.5rem',
                  marginBottom: '2rem',
                }}
              >
                <div style={{ width: '5px', height: '5px', background: '#b8944a44', transform: 'rotate(45deg)' }} />
                <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, #b8944a55, transparent)' }} />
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
                  Stay Close
                </span>
              </div>
            </ScrollReveal>

            {/* Heading */}
            <ScrollReveal animation="fade-up" delay={0.3}>
              <h1
                style={{
                  fontFamily: "'Cormorant Garant', serif",
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  fontWeight: 300,
                  letterSpacing: '0.03em',
                  color: '#f0ebe0',
                  lineHeight: 1.05,
                  marginBottom: '1.5rem',
                }}
              >
                Get a Free
                <br />
                <span className="gold-foil">
                  Bonus Scene.
                </span>
              </h1>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal animation="fade-up" delay={0.4}>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '1rem',
                  color: '#8a7d70',
                  lineHeight: 1.8,
                  marginBottom: '3rem',
                  maxWidth: '480px',
                }}
              >
                Subscribe and get an exclusive scene from The Architect of Ruin — written from Elias&apos;s perspective. You&apos;ll never find it anywhere else. Plus cover reveals, release dates, and behind-the-scenes from all three series.
              </p>
            </ScrollReveal>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Form */}
                  <form
                    onSubmit={handleSubmit}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    {/* Name field */}
                    <div>
                      <label
                        htmlFor="name"
                        style={{
                          display: 'block',
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.6875rem',
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          color: '#8a7d70',
                          marginBottom: '0.5rem',
                        }}
                      >
                        First Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                        placeholder="Your name"
                        required
                        className="newsletter-input"
                        style={{
                          width: '100%',
                          padding: '0.875rem 1rem',
                          background: 'rgba(240,235,224,0.04)',
                          border: '1px solid #3d261c66',
                          color: '#f0ebe0',
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.9375rem',
                          outline: 'none',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#b8944a66';
                          e.currentTarget.style.boxShadow = '0 0 12px rgba(201,168,76,0.08)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = '#3d261c66';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                    </div>

                    {/* Email field */}
                    <div>
                      <label
                        htmlFor="email"
                        style={{
                          display: 'block',
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.6875rem',
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          color: '#8a7d70',
                          marginBottom: '0.5rem',
                        }}
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="your@email.com"
                        required
                        className="newsletter-input"
                        style={{
                          width: '100%',
                          padding: '0.875rem 1rem',
                          background: 'rgba(240,235,224,0.04)',
                          border: '1px solid #3d261c66',
                          color: '#f0ebe0',
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.9375rem',
                          outline: 'none',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#b8944a66';
                          e.currentTarget.style.boxShadow = '0 0 12px rgba(201,168,76,0.08)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = '#3d261c66';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                    </div>

                    {/* Submit — spring press animation */}
                    <motion.button
                      ref={buttonRef}
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      style={{
                        marginTop: '0.5rem',
                        width: '100%',
                        padding: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        background: 'linear-gradient(to bottom, #8b1a1a, #5a1010)',
                        border: '1px solid #a03030',
                        color: '#f0ebe0',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.8125rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase' as const,
                        cursor: 'pointer',
                        boxShadow: `
                          inset 0 1px 0 rgba(255,255,255,0.1),
                          inset 0 -1px 0 rgba(0,0,0,0.3),
                          0 2px 8px rgba(0,0,0,0.4)
                        `,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'linear-gradient(to bottom, #a03030, #6b1818)';
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.15), 0 0 20px rgba(139,26,26,0.2), 0 2px 8px rgba(0,0,0,0.4)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'linear-gradient(to bottom, #8b1a1a, #5a1010)';
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.4)';
                      }}
                    >
                      {loading ? 'Subscribing...' : 'Get My Free Scene'}
                    </motion.button>
                  </form>

                  {error && (
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', color: '#a03030', marginTop: '0.75rem' }}>
                      {error}
                    </p>
                  )}

                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.75rem',
                      color: '#5a4a40',
                      marginTop: '1.25rem',
                      letterSpacing: '0.03em',
                    }}
                  >
                    No spam. Unsubscribe any time. Your email stays with me.
                  </p>

                  {/* What you get — brass bullets */}
                  <div
                    style={{
                      marginTop: '3rem',
                      paddingTop: '2rem',
                      borderTop: '1px solid #3d261c44',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.6875rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#8a7d70',
                        marginBottom: '1.25rem',
                      }}
                    >
                      What to expect
                    </p>
                    <StaggerReveal stagger={0.1} animation="fade-left" as="ul" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {[
                        'An exclusive bonus scene from The Architect of Ruin — Elias\'s POV',
                        'Cover reveals before anyone else sees them',
                        'Release dates and behind-the-scenes writing updates',
                        'Content you won\'t find anywhere else',
                      ].map((item) => (
                        <li
                          key={item}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.75rem',
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '0.875rem',
                            color: '#8a7d70',
                            lineHeight: 1.5,
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-block',
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #b8944a, #8a6d35)',
                              marginTop: '0.4rem',
                              flexShrink: 0,
                            }}
                          />
                          {item}
                        </li>
                      ))}
                    </StaggerReveal>
                  </div>
                </motion.div>
              ) : (
                /* Success state — wax seal stamp animation */
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="ribbon-bookmark"
                  style={{
                    padding: '2rem 0',
                    textAlign: 'center',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: [0, 1.15, 1], rotate: [- 20, 5, 0] }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div style={{ width: '14px', height: '14px', background: 'linear-gradient(135deg, #c9a84c, #8b6914)', transform: 'rotate(45deg)', boxShadow: '0 0 12px rgba(201,168,76,0.4)' }} />
                    </motion.div>
                  </div>
                  <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="gold-foil"
                    style={{
                      fontFamily: "'Cormorant Garant', serif",
                      fontSize: '2rem',
                      fontWeight: 400,
                      marginBottom: '1rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    You&apos;re on the list.
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9375rem',
                      color: '#8a7d70',
                      lineHeight: 1.7,
                      marginBottom: '2rem',
                    }}
                  >
                    Welcome, {formState.name}. Your bonus scene is on its way — check your inbox. You&apos;ll be the first to know when something new is happening.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <Link href="/books" className="btn-gold">
                      Explore the Books
                    </Link>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
