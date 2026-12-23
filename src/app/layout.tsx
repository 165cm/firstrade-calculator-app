// src/app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import ClientLayout from '@/components/ClientLayout';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { CURRENT_EDITION, IS_ON_SALE, PRODUCT_NAME } from '@/config/license';
import { OPERATOR } from '@/config/legal';

const BASE_URL = 'https://firstrade.nomadkazoku.com';

const siteTitle = 'Firstradeの確定申告準備｜配当金・売却損益の円換算と年間集計 | FirstScope';
const siteDescription = 'Firstrade証券のCSVから、米国株の配当金・利子・売却損益を取引日ごとの為替レートで円換算し、ブラウザ内で年間集計。登録不要の無料デモで計算結果を確認できます。申告書の作成・提出には対応していません。';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: siteTitle,
    template: `%s | ${PRODUCT_NAME}`,
  },
  description: siteDescription,
  keywords: ['Firstrade', '確定申告', '配当金', '売却損益', '為替レート', 'ECB', 'ポートフォリオ', '米国株', '外国税額控除'],
  authors: [{ name: OPERATOR.businessName }],
  creator: OPERATOR.businessName,
  publisher: OPERATOR.businessName,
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
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: 'website',
    siteName: PRODUCT_NAME,
    title: siteTitle,
    description: siteDescription,
    url: BASE_URL,
    locale: 'ja_JP',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/images/og-image.png'],
  },
}

// Service Workerの強制クリーンアップスクリプト
const swCleanupScript = `
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for (let registration of registrations) {
      registration.unregister().then(function(success) {
        if (success) console.log('Service Worker unregistered');
      });
    }
  });
  // キャッシュも削除
  if ('caches' in window) {
    caches.keys().then(function(names) {
      for (let name of names) {
        caches.delete(name);
      }
    });
  }
}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;500;700&family=Noto+Serif+JP:wght@400;700&family=Sora:wght@400;600;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: swCleanupScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': `${BASE_URL}/#website`,
                  url: BASE_URL,
                  name: PRODUCT_NAME,
                  description: siteDescription,
                  publisher: {
                    '@id': `${BASE_URL}/#organization`,
                  },
                  inLanguage: 'ja',
                },
                {
                  '@type': 'Organization',
                  '@id': `${BASE_URL}/#organization`,
                  name: OPERATOR.businessName,
                  url: 'https://www.nomadkazoku.com',
                  logo: {
                    '@type': 'ImageObject',
                    url: `${BASE_URL}/images/og-image.png`,
                  },
                },
                {
                  '@type': 'SoftwareApplication',
                  name: PRODUCT_NAME,
                  applicationCategory: 'FinanceApplication',
                  operatingSystem: 'Web Browser',
                  offers: IS_ON_SALE ? {
                    '@type': 'Offer',
                    price: CURRENT_EDITION.priceValue,
                    priceCurrency: 'USD',
                    availability: 'https://schema.org/InStock',
                    description: `${CURRENT_EDITION.label}（${CURRENT_EDITION.validUntil}まで利用可）`,
                  } : undefined,
                  description: siteDescription,
                  featureList: [
                    '配当金明細の自動計算',
                    '売却損益の日本円換算',
                    'ECB為替レート自動取得',
                    'CSVエクスポート',
                    'ポートフォリオ分析',
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning={true} className="bg-slate-50">
        <GoogleAnalytics />
        <ClientLayout>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            {children}
          </div>
        </ClientLayout>
      </body>
    </html>
  );
}
