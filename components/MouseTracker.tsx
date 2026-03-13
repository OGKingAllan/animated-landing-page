'use client';

import { useRef, useState, useCallback } from 'react';

interface MouseTrackerProps {
  children: React.ReactNode;
  maxTilt?: number;
  scale?: number;
  glareEnabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function MouseTracker({
  children,
  maxTilt = 12,
  scale = 1.02,
  glareEnabled = true,
  className,
  style,
  onClick,
}: MouseTrackerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Normalize -1 to 1
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);

    const rotateX = -y * maxTilt;
    const rotateY = x * maxTilt;

    setTransform(
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
    );

    if (glareEnabled) {
      // Position glare based on mouse position
      const glareX = ((e.clientX - rect.left) / rect.width) * 100;
      const glareY = ((e.clientY - rect.top) / rect.height) * 100;
      setGlareStyle({
        background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(245,208,112,0.12) 0%, transparent 60%)`,
      });
    }
  }, [maxTilt, scale, glareEnabled]);

  const handleMouseLeave = useCallback(() => {
    setTransform('');
    setGlareStyle({});
  }, []);

  // Check for touch device
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return (
      <div className={className} style={style} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transform: transform || undefined,
        transition: transform ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
      {glareEnabled && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            ...glareStyle,
            transition: 'background 0.1s ease-out',
          }}
        />
      )}
    </div>
  );
}
