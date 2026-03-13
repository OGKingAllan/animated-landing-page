import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

export const metadata: Metadata = {
  title: 'Ira Soul — Romance that leaves a mark.',
  description:
    'Official website of Ira Soul, romance author of The Ash Series, The Anatomy Series, and The Alter Series. Emotionally immersive love stories filled with tension, vulnerability, and unforgettable chemistry.',
  keywords: ['romance author', 'dark romance', 'Ira Soul', 'Ash Series', 'Anatomy Series', 'Alter Series'],
  openGraph: {
    title: 'Ira Soul',
    description: 'Romance that leaves a mark.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="p:domain_verify" content="bc751853d49f248aed0a6815bccf2c18" />
      </head>
      <body>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
