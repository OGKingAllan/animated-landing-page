import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Ira Soul',
  description: 'Meet Ira Soul, romance author of three dark, emotionally immersive series — The Ash Series, The Anatomy Series, and The Alter Series.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
