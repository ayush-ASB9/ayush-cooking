import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = 'https://ayush.cooking'
const PERSON_ID = `${SITE_URL}/#ayush-asb9`
const WEBSITE_ID = `${SITE_URL}/#website`

const PERSON_DESCRIPTION =
  'Ayush Singh (ASB9) is a 17-year-old builder, researcher and writer from Faridabad, India. He writes the long version at ayush.cooking: the story, experiments and field notes behind ASB9 Insights, ASB9 Club, THEOFF9 and the projects.'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: 'ayush.cooking',
      alternateName: ['Ayush Singh (ASB9)', 'Ayush ASB9'],
      description: PERSON_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#page`,
      url: `${SITE_URL}/`,
      name: 'Ayush Singh (ASB9) — ayush.cooking',
      description: PERSON_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Ayush Singh',
      givenName: 'Ayush',
      familyName: 'Singh',
      alternateName: ['ASB9', 'Ayush ASB9', 'ayushasb9', 'AYUSH_ASB9', 'Ayush Singh (ASB9)'],
      url: `${SITE_URL}/`,
      mainEntityOfPage: { '@id': `${SITE_URL}/#page` },
      description: PERSON_DESCRIPTION,
      image: `${SITE_URL}/og.png`,
      jobTitle: 'Founder',
      knowsAbout: [
        'Startups',
        'Venture Capital',
        'Fundraising',
        'Investor Research',
        'Artificial Intelligence',
        'Media Strategy',
        'Anime',
        'Quantitative Research',
      ],
      worksFor: [
        {
          '@type': 'Organization',
          name: 'THEOFF9',
          url: 'https://www.theoff9.xyz/',
        },
        {
          '@type': 'Organization',
          name: 'ASB9 Insights',
          url: 'https://asb9insights.substack.com/',
        },
      ],
      affiliation: [
        {
          '@type': 'Organization',
          name: 'ASB9 Club',
          url: 'https://www.asb9.club/',
        },
      ],
      sameAs: [
        'https://www.ayushasb9.vip/',
        'https://github.com/ayush-ASB9',
        'https://www.linkedin.com/in/ayushasb9/',
        'https://x.com/Ayushasb9',
        'https://asb9insights.substack.com/',
        'https://www.asb9.club/',
        'https://www.theoff9.xyz/',
        'https://www.ihate.study/',
        'https://jailer-archive.dino.icu/',
      ],
    },
    {
      '@type': 'Review',
      '@id': `${SITE_URL}/#recommendation-tanush-chintala`,
      itemReviewed: { '@id': PERSON_ID },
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

const TITLE = 'Ayush Singh (ASB9) — ayush.cooking / always cooking something'
const DESCRIPTION =
  'Ayush Singh (ASB9) is a 17-year-old builder and researcher. ayush.cooking is the long version: the story, projects, experiments and field notes behind ASB9 Insights, ASB9 Club and THEOFF9.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'ayush asb9',
    'asb9',
    'Ayush Singh',
    'Ayush Singh ASB9',
    'Ayush ASB9',
    'ayushasb9',
    'ayush.cooking',
    'ASB9 Insights',
    'ASB9 Club',
    'THEOFF9',
    'startups',
    'AI',
    'strategy',
  ],
  authors: [{ name: 'Ayush Singh', url: `${SITE_URL}/` }],
  creator: 'Ayush Singh (ASB9)',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'profile',
    siteName: 'Ayush Singh / ASB9',
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
    locale: 'en_IN',
    firstName: 'Ayush',
    lastName: 'Singh',
    username: 'ayushasb9',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Ayush Singh (ASB9) — ayush.cooking',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@Ayushasb9',
    images: ['/og.png'],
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
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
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
