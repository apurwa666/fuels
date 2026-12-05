import type { Metadata } from 'next';
import Script from 'next/script';
import { MobileReveal } from './mobile-reveal';
import './globals.css';

export const metadata: Metadata = {
  title: 'FuelMails | Fueling your growth',
  description:
    'We build and run your B2B pipeline end to end, from lead generation and first touch to closed deals. One team, accountable for revenue rather than activity.',
  // Square versions of the logo mark (the original logo.png is wider than tall, so
  // browsers squeezed it into the square tab icon and it looked thin).
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap"
        />
        {/* Served as static files on purpose: the bundler's CSS minifier folds
            animation-timeline into the animation shorthand, which browsers reject,
            and that silently kills every scroll-driven animation. Each file is
            scoped to its page's root class (.fm-home / .fm-case). */}
        <link rel="stylesheet" href="/css/home.css" />
        <link rel="stylesheet" href="/css/case-study.css" />
        {/* Tablet and phone layer: must load after the two design stylesheets. */}
        <link rel="stylesheet" href="/css/responsive.css" />
      </head>
      <body>
        {/* Meta Pixel Code */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1963646921020614');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1963646921020614&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <MobileReveal />
      </body>
    </html>
  );
}
