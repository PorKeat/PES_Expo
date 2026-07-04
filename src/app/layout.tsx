import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://pesexpo.com/";
const ogImage = `${siteUrl}photo/opengraph.png`;

export const metadata: Metadata = {
  title: "PES EXPO | Websites & Business Systems",
  description:
    "PES EXPO builds modern websites, dashboards, business systems, and digital products for growing teams.",
  keywords: [
    "PES EXPO",
    "website development",
    "business systems",
    "web design",
    "dashboards",
    "backend development",
    "digital products",
  ],
  authors: [{ name: "PES EXPO" }],
  robots: "index, follow",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/logo/pes-expo-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "PES EXPO",
    title: "PES EXPO | Websites & Business Systems",
    description:
      "Modern websites, dashboards, backend systems, and digital products built for growing businesses.",
    url: siteUrl,
    images: [
      {
        url: ogImage,
        secureUrl: ogImage,
        width: 1536,
        height: 1024,
        type: "image/png",
        alt: "PES EXPO website and business system development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PES EXPO | Websites & Business Systems",
    description:
      "Modern websites, dashboards, backend systems, and digital products built for growing businesses.",
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c10",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PES EXPO",
  url: siteUrl,
  logo: `${siteUrl}logo/pes-expo-icon.png`,
  email: "pesexpo.dev@gmail.com",
  description:
    "PES EXPO builds modern websites, dashboards, backend systems, and digital products for growing businesses.",
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PES EXPO",
  url: siteUrl,
  description:
    "Websites, business systems, dashboards, backend development, deployment, and support.",
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website and Business System Development",
  provider: {
    "@type": "Organization",
    name: "PES EXPO",
    url: siteUrl,
  },
  areaServed: "Worldwide",
  serviceType: [
    "Website Development",
    "Backend Development",
    "Business System Development",
    "Dashboard Development",
    "Deployment and Support",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
