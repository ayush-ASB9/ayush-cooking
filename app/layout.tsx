import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = 'https://ayush.cooking'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#page`,
      url: `${SITE_URL}/`,
      name: 'ayush.cooking / always cooking something',
      description: 'The evolving story, experiments, and field notes of Ayush Singh.',
      isPartOf: { '@id': 'https://www.ayushasb9.vip/#website' },
      mainEntity: { '@id': `${SITE_URL}/#ayush-asb9` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#ayush-asb9`,
      name: 'Ayush Singh',
      alternateName: ['ASB9', 'Ayush ASB9', 'ayushasb9', 'AYUSH_ASB9'],
      url: SITE_URL,
      description: 'Ayush Singh (ASB9) writes the long version: the story, experiments and field notes behind ASB9 Insights, ASB9 Club and the projects.',
      sameAs: [
        'https://www.ayushasb9.vip/',
        'https://github.com/ayush-ASB9',
        'https://www.linkedin.com/in/ayushasb9/',
        'https://x.com/Ayushasb9',
        'https://asb9insights.substack.com/',
        'https://asb9.club/',
      ],
    },
    {
      '@type': 'Review',
      '@id': `${SITE_URL}/#recommendation-tanush-chintala`,
      itemReviewed: { '@id': `${SITE_URL}/#ayush-asb9` },
      reviewBody:
        "Tenacious guy here! Didn't really think much of it when he first reached out to me, but he stayed hungry the entire way while working with me. He was doing things I hadn't even thought of, especially considering he had to learn everything about the US dental space in such a short period of time. Would highly recommend for any future opportunity",
      author: {
        '@type': 'Person',
        name: 'Tanush Chintala',
        jobTitle: 'Founder',
        worksFor: {
          '@type': 'Organization',
          name: 'Kairos Health',
          description: 'Y Combinator F26 startup',
        },
      },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ayush.cooking / always cooking something',
  description: 'The evolving story, experiments, and field notes of Ayush Singh.',
  keywords: [
    'Ayush Singh',
    'ASB9',
    'Ayush ASB9',
    'ayush.cooking',
    'ASB9 Insights',
    'ASB9 Club',
    'startups',
    'AI',
    'strategy',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'profile',
    siteName: 'Ayush Singh / ASB9',
    title: 'ayush.cooking / always cooking something',
    description: 'The evolving story, experiments, and field notes of Ayush Singh (ASB9).',
    url: `${SITE_URL}/`,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'ayush.cooking / always cooking something',
    description: 'The evolving story, experiments, and field notes of Ayush Singh (ASB9).',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f5' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

const themeScript = `(function(){try{var t=localStorage.getItem('ayush-theme');if(t!=='light'&&t!=='dark'){t='light'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){document.documentElement.dataset.theme='light'}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
