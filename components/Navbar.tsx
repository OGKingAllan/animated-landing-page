'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { href: '/books', label: 'Books' },
  { href: '/about', label: 'About' },
  { href: '/newsletter', label: 'Newsletter' },
];

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  // Scroll-aware background + hide/show
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 60);
        // Hide on scroll down, show on scroll up (only after 200px)
        if (y > 200) {
          setHidden(y > lastScrollY.current && y - lastScrollY.current > 5);
        } else {
          setHidden(false);
        }
        lastScrollY.current = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Magnetic hover handler
  const handleMagnet = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.15;
    const dy = (e.clientY - cy) * 0.15;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }, []);

  const resetMagnet = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = '';
  }, []);

  return (
    <motion.header
      ref={headerRef}
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled
          ? `linear-gradient(to bottom, rgba(42,24,16,0.97), rgba(28,20,16,0.95)),
             radial-gradient(ellipse at 50% 100%, rgba(201,168,76,0.03) 0%, transparent 70%)`
          : 'transparent',
        borderBottom: scrolled ? '2px solid transparent' : '2px solid transparent',
        borderImage: scrolled
          ? 'linear-gradient(90deg, transparent, #b8944a55, #b8944a88, #b8944a55, transparent) 1'
          : 'none',
        boxShadow: scrolled
          ? '0 4px 20px rgba(0,0,0,0.5), inset 0 -1px 0 rgba(201,168,76,0.06)'
          : 'none',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(8px)' : 'none',
        transition: 'background 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease',
      }}
    >
      <nav
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo — gold foil */}
        <Link
          href="/"
          className="gold-foil"
          style={{
            fontFamily: "'Cormorant Garant', serif",
            fontSize: '1.25rem',
            fontWeight: 400,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            viewTransitionName: 'site-logo',
          }}
        >
          Ira Soul
        </Link>

        {/* Desktop nav links */}
        <ul
          className="nav-desktop"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
            listStyle: 'none',
            position: 'relative',
          }}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} style={{ position: 'relative' }}>
                <Link
                  href={link.href}
                  onMouseMove={handleMagnet}
                  onMouseLeave={resetMagnet}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.8125rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: isActive ? '#c9a84c' : '#8a7d70',
                    transition: 'color 0.3s ease, transform 0.2s ease-out',
                    paddingBottom: '4px',
                    position: 'relative',
                    display: 'inline-block',
                  }}
                >
                  {link.label}
                </Link>
                {/* Animated active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="nav-active-indicator"
                    style={{
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, #b8944a88, transparent)',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </li>
            );
          })}

          {/* CTA */}
          <li>
            <Link href="/books" className="btn-gold" style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem' }}>
              Read Now
            </Link>
          </li>
        </ul>

        {/* Hamburger button — mobile only */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <span
            style={{
              display: 'block',
              width: '22px',
              height: '1.5px',
              background: '#c9a84c',
              transition: 'transform 0.3s ease, opacity 0.3s ease',
              transform: menuOpen ? 'rotate(45deg) translate(4.5px, 4.5px)' : 'none',
            }}
          />
          <span
            style={{
              display: 'block',
              width: '22px',
              height: '1.5px',
              background: '#c9a84c',
              transition: 'opacity 0.3s ease',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: 'block',
              width: '22px',
              height: '1.5px',
              background: '#c9a84c',
              transition: 'transform 0.3s ease, opacity 0.3s ease',
              transform: menuOpen ? 'rotate(-45deg) translate(4.5px, -4.5px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '64px',
              left: 0,
              right: 0,
              background: 'linear-gradient(to bottom, rgba(26,18,14,0.98), rgba(18,12,10,0.98))',
              borderBottom: '1px solid #b8944a33',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              padding: '1.5rem 2rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.9375rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: isActive ? '#c9a84c' : '#8a7d70',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid #b8944a15',
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/books"
              onClick={() => setMenuOpen(false)}
              className="btn-gold"
              style={{ marginTop: '0.5rem', justifyContent: 'center', fontSize: '0.75rem' }}
            >
              Read Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
