import type { Metadata, Viewport } from "next";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import { serializeJsonLd } from "./_lib/json-ld";
import "./globals.css";

/* eslint-disable @next/next/next-script-for-ga -- Keep the standard GTM bootstrap in the static HTML head for ownership verification. */

export const metadata: Metadata = {
  metadataBase: new URL("https://soocly.com"),
  title: { default: "Soocly Prep | Trade Certification Practice Tests", template: "%s | Soocly Prep" },
  description: "Original practice tests and clear explanations for skilled-trade certification exams, starting with EPA Section 608.",
  alternates: { canonical: "/" },
  applicationName: "Soocly Prep",
  category: "education",
  creator: "Soocly Prep",
  publisher: "Soocly Prep",
  openGraph: {
    type: "website",
    siteName: "Soocly Prep",
    title: "Soocly Prep | Trade Certification Practice Tests",
    description: "Focused practice for skilled-trade certification exams, starting with EPA Section 608.",
    url: "https://soocly.com",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Soocly Prep EPA 608 practice tests" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soocly Prep | EPA 608 Practice Tests",
    description: "Free source-checked EPA 608 practice tests with explanations.",
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#16324f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://soocly.com/#organization",
      name: "Soocly Prep",
      url: "https://soocly.com",
      logo: "https://soocly.com/icon.svg",
      description: "Independent skilled-trade certification practice and study resources.",
      publishingPrinciples: "https://soocly.com/editorial-policy",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://soocly.com/#website",
      name: "Soocly Prep",
      url: "https://soocly.com",
      publisher: { "@id": "https://soocly.com/#organization" },
      inLanguage: "en-US",
    },
  ];
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="baNWw84n7BCvgepLaYGX1P3NetuGHvnf7IqPeee0JIw" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MGJJMQ79');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MGJJMQ79" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }} />
        <SiteHeader />{children}<SiteFooter />
      </body>
    </html>
  );
}
