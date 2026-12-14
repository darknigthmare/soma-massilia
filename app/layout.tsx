import type { Metadata, Viewport } from 'next';
import { GeistSans as geistSans } from 'geist/font/sans';
import { GeistMono as geistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://soma-massilia.vercel.app'),
  title: 'SOMA//MASSILIA — La Chair sous Licence',
  description:
    'SOMA//MASSILIA : campagne cyberpunk originale à Néo-Massilia en 2197. Trois corps, huit quartiers et la Cellule NULL face au Protocole Incarnation.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '64x64', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
  openGraph: {
    title: 'SOMA//MASSILIA — La Chair sous Licence',
    description:
      'Votre corps est un abonnement. Votre identité, une clause révocable.',
    images: ['/art/neo-massilia-port.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SOMA//MASSILIA — La Chair sous Licence',
    description:
      'La Dette de Chair : campagne cyberpunk originale à Néo-Massilia.',
    images: ['/art/neo-massilia-port.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#090b10',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
