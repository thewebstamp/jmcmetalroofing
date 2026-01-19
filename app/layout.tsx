import type { Metadata } from 'next';
import { Josefin_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import Footer from './components/Footer';
import Header from './components/Header';

// Josefin Sans for body/paragraph text
const josefin = Josefin_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
});

// Playfair Display for headings
const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'JMC Metal Roofing LLC | Phoenix Metal Roofing Installation & Repair',
  description: 'Professional metal roofing installation, repair, and supply for residential & commercial properties in Phoenix, Arizona. Quality craftsmanship with durable materials.',
  keywords: [
    'metal roofing',
    'Phoenix roofing contractor',
    'metal roof installation',
    'roof repair',
    'commercial metal roofing',
    'residential metal roofs',
    'standing seam roofing',
    'Arizona roofing company',
    'roofing supply',
    'metal roof replacement'
  ].join(', '),
  authors: [{ name: 'JMC Metal Roofing LLC' }],
  creator: 'JMC Metal Roofing LLC',
  publisher: 'JMC Metal Roofing LLC',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jmcmetalroofing.vercel.app',
    title: 'JMC Metal Roofing LLC | Professional Metal Roofing Services',
    description: 'Expert metal roofing installation and repair services in Phoenix, Arizona for residential and commercial properties.',
    siteName: 'JMC Metal Roofing LLC',
    images: [
      {
        url: '/images/hero-metal-roofing.jpg',
        width: 1200,
        height: 630,
        alt: 'JMC Metal Roofing - Professional Metal Roof Installation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JMC Metal Roofing LLC | Phoenix Metal Roofing Experts',
    description: 'Expert metal roofing installation and repair services in Phoenix, Arizona.',
    images: ['/images/hero-metal-roofing.jpg'],
    creator: '@jmcmetalroofing',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    // Add Google Search Console verification here when available
    // google: 'verification_token',
  },
  alternates: {
    canonical: 'https://jmcmetalroofing.vercel.app',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  name: 'JMC Metal Roofing LLC',
  image: 'https://jmcmetalroofing.vercel.app/images/jmc-logo.png',
  '@id': 'https://jmcmetalroofing.vercel.app',
  url: 'https://jmcmetalroofing.vercel.app',
  telephone: '+1-602-815-2681',
  email: 'jmcmetalroof@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Phoenix',
    addressRegion: 'AZ',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.4484, // Phoenix coordinates
    longitude: -112.0740,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '18:00',
  },
  sameAs: [
    'https://www.instagram.com/jmcmetalroofing/',
  ],
  knowsAbout: [
    'Metal Roofing Installation',
    'Metal Roof Repair',
    'Metal Roofing Supply',
    'Standing Seam Metal Roofing',
    'Metal Shingle Installation',
    'Commercial Metal Roofing',
    'Residential Metal Roofing',
    'Roof Maintenance'
  ],
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 33.4484,
      longitude: -112.0740,
    },
    geoRadius: '80000', // 80km radius covering Phoenix metro area
  },
  serviceType: [
    'Metal Roof Installation',
    'Metal Roof Repair',
    'Metal Roofing Materials Supply'
  ],
  priceRange: '$$',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${josefin.variable} ${playfair.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`bg-gray-50 text-gray-900 antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}