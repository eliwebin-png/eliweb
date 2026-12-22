import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import GoogleTranslateScript from '@/components/GoogleTranslateScript';
import CollectChatLoader from '@/components/CollectChatLoader';
import { getSiteUrl, getAbsoluteOgImageUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const ogImageUrl = getAbsoluteOgImageUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'EliWeb.in | Modern Digital Engineering, Architecture & Video Craft',
    template: '%s | EliWeb.in',
  },
  description:
    'EliWeb.in is your end-to-end digital partner — building powerful software products and growing your brand with data-driven digital marketing.',
  keywords: [
    'Web Development',
    'Next.js Agency',
    'Software Architecture',
    'Digital Marketing',
    'App Development',
    'Video Production',
    'UI/UX Design',
    'Full-Stack Engineering',
    'SEO Optimization',
    'EliWeb',
    'EliWeb.in',
  ],
  authors: [{ name: 'EliWeb.in Team', url: siteUrl }],
  creator: 'EliWeb.in',
  publisher: 'EliWeb.in',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'EliWeb.in',
    title: 'EliWeb.in | Modern Digital Engineering, Architecture & Video Craft',
    description:
      'EliWeb.in is your end-to-end digital partner — building powerful software products and growing your brand with data-driven digital marketing.',
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1672,
        height: 941,
        type: 'image/webp',
        alt: 'EliWeb.in — Modern Digital Engineering & Architecture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EliWeb.in | Modern Digital Engineering, Architecture & Video Craft',
    description:
      'EliWeb.in is your end-to-end digital partner — building powerful software products and growing your brand with data-driven digital marketing.',
    images: [ogImageUrl],
    creator: '@eliweb_in',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon1.png',
    shortcut: '/favicon1.png',
    apple: '/favicon1.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EliWeb.in',
    alternateName: 'EliWeb Studio',
    url: siteUrl,
    logo: `${siteUrl}/eliweb-logo.png`,
    image: ogImageUrl,
    description:
      'End-to-end digital engineering and software architecture partner building bespoke web apps, digital products, and brand media systems.',
    foundingDate: '2024',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      addressLocality: 'India',
    },
    areaServed: [
      'Worldwide',
      'India',
      'United States',
      'United Kingdom',
      'United Arab Emirates',
      'Canada',
      'Australia',
    ],
    knowsAbout: [
      'Web Development',
      'Next.js Full-Stack Architecture',
      'Software Architecture',
      'Commercial Video Production',
      'Digital Marketing & Brand Strategy',
      'SEO & Generative Engine Optimization',
      'UI/UX Design Systems',
      'Cloud DevOps & Security',
    ],
    sameAs: [
      'https://www.instagram.com/eliweb.in/',
      'https://twitter.com/eliweb_in',
      'https://www.linkedin.com/company/eliweb',
      'https://wa.me/917973851691',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+91-7973851691',
      email: 'admin@eliweb.in',
      url: `${siteUrl}/contact`,
      availableLanguage: ['English', 'Hindi'],
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon1.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;1,9..144,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
          <GoogleTranslateScript />
        </LanguageProvider>

        <CollectChatLoader />
      </body>
    </html>
  );
}
