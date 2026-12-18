import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Gabarito, Onest, Instrument_Serif } from 'next/font/google';
import './globals.css';

const gabarito = Gabarito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-1',
  display: 'swap',
});

const onest = Onest({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-2',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-3',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://cliqover.vercel.app'),
  title: "Cliqover — Independent Digital Agency",
  description: "We're Cliqover, an independent digital agency. We design, build and grow brands, websites and digital products that people love.",
  generator: "8B Templates",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/favicon-32x32.png',
  },
  openGraph: {
    type: 'website',
    title: "Cliqover — Independent Digital Agency",
    description: "We're Cliqover, an independent digital agency. We design, build and grow brands, websites and digital products that people love.",
    images: [
      {
        url: 'https://cliqover.vercel.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Cliqover Digital',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cliqover — Independent Digital Agency",
    description: "We're Cliqover, an independent digital agency. We design, build and grow brands, websites and digital products that people love.",
    images: ['https://cliqover.vercel.app/og-image.png'],
  },
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";
const introGate = "try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches&&window.scrollY<40&&!sessionStorage.getItem('cliqover_intro_seen')){document.documentElement.setAttribute('data-intro','active')}else{document.documentElement.setAttribute('data-intro','done')}}catch(e){document.documentElement.setAttribute('data-intro','done')}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${gabarito.variable} ${onest.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate + introGate }} />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
