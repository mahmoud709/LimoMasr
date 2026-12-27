import type { Metadata } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/seo";
import { Cairo, Outfit } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo-loaded",
  display: "swap",
  preload: true,
});

const outfit = Outfit({
  preload: false,
  subsets: ["latin"],
  variable: "--font-outfit-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: "ليمو مصر | حجز فنادق، استقبال مطارات، وسيارات VIP في مصر",
  description: "رتب رحلتك إلى مصر بالكامل في خطوة واحدة. حجز أرقى الفنادق والشقق الفندقية، استقبال من المطار بسيارات فاخرة (ليموزين)، وخدمات المسار السريع (VIP Fast Track).",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

import Script from "next/script";
import { cookies } from "next/headers";
import { GoogleAdsEvents } from "@/components/GoogleAdsEvents";

const ga4Id = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID || "")
  ? process.env.NEXT_PUBLIC_GA4_ID : undefined;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const requestedLocale = (await headers()).get('x-site-locale') || cookieStore.get('NEXT_LOCALE')?.value;
  const locale = requestedLocale === 'en' ? 'en' : 'ar';
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir} className={`${cairo.variable} ${outfit.variable} h-full antialiased bg-[#F9F8F6] overflow-x-hidden`}>
      <head>
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics-tag" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${ga4Id}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col font-cairo bg-[#F9F8F6] text-[#111111] selection:bg-[#B88A44]/30 selection:text-black overflow-x-hidden">
        <div className="noise-overlay"></div>
        <GoogleAdsEvents />
        {children}
      </body>
    </html>
  );
}
