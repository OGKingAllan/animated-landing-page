'use client';

import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';

export default function ParticleField() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  const options: ISourceOptions = useMemo(() => ({
    fullScreen: false,
    fpsLimit: 60,
    particles: {
      number: {
        value: isMobile ? 15 : 40,
        density: { enable: true },
      },
      color: {
        value: ['#c9a84c', '#f5d070', '#f0ebe0', '#b8944a'],
      },
      shape: { type: 'circle' },
      opacity: {
        value: { min: 0.1, max: 0.4 },
        animation: {
          enable: true,
          speed: 0.3,
          startValue: 'random',
        },
      },
      size: {
        value: { min: 1, max: 3 },
      },
      move: {
        enable: true,
        speed: { min: 0.2, max: 0.6 },
        direction: 'top',
        outModes: { default: 'out' },
        random: true,
        straight: false,
      },
    },
    interactivity: {
      events: {
        onHover: {
          enable: !isMobile,
          mode: 'repulse',
        },
      },
      modes: {
        repulse: {
          distance: 80,
          speed: 0.2,
        },
      },
    },
    detectRetina: true,
  }), [isMobile]);

  if (!ready) return null;

  return (
    <Particles
      id="hero-particles"
      options={options}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
