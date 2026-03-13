'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const outer = useRef({ x: 0, y: 0 });

  // Check if we should enable the custom cursor
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isTouch && !reducedMotion) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('custom-cursor');

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setVisible(true);

      // Inner dot follows instantly
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    // Detect hoverable elements
    const onOverInteractive = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a, button, [role="button"], input, textarea, select, .book-3d-container')
      ) {
        setHovering(true);
      }
    };
    const onOutInteractive = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a, button, [role="button"], input, textarea, select, .book-3d-container')
      ) {
        setHovering(false);
      }
    };

    // Lerp animation for outer ring
    let raf: number;
    const lerp = () => {
      outer.current.x += (mouse.current.x - outer.current.x) * 0.15;
      outer.current.y += (mouse.current.y - outer.current.y) * 0.15;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outer.current.x}px, ${outer.current.y}px)`;
      }
      raf = requestAnimationFrame(lerp);
    };
    raf = requestAnimationFrame(lerp);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseover', onOverInteractive);
    document.addEventListener('mouseout', onOutInteractive);

    return () => {
      document.body.classList.remove('custom-cursor');
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseover', onOverInteractive);
      document.removeEventListener('mouseout', onOutInteractive);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer ring — trails with lerp */}
      <div
        ref={outerRef}
        aria-hidden
        style={{
          position: 'fixed',
          top: -12,
          left: -12,
          width: hovering ? '40px' : '24px',
          height: hovering ? '40px' : '24px',
          borderRadius: '50%',
          border: `1.5px solid ${hovering ? '#c9a84c' : 'rgba(201,168,76,0.4)'}`,
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease, border-color 0.2s ease, width 0.2s ease, height 0.2s ease',
          willChange: 'transform',
          ...(hovering ? { top: -20, left: -20 } : {}),
        }}
      />
      {/* Inner dot */}
      <div
        ref={innerRef}
        aria-hidden
        style={{
          position: 'fixed',
          top: -3,
          left: -3,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: hovering ? '#c9a84c' : 'rgba(201,168,76,0.7)',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease, background 0.2s ease',
          willChange: 'transform',
        }}
      />
    </>
  );
}
