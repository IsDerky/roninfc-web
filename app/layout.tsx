import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MatchdayBanner } from "@/components/layout/matchday-banner";
import { getCachedMatches } from "@/app/api/partidos/route";

interface FeaturedMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  startTime?: string;
  status: string;
  competition: string;
}

async function getFeaturedMatch(): Promise<FeaturedMatch | null> {
  try {
    const matches = await getCachedMatches();
    const candidates = matches.filter((m) => m.status !== "Finalizado");
    candidates.sort((a, b) => {
      const ta = a.startTime ? new Date(a.startTime).getTime() : Number.POSITIVE_INFINITY;
      const tb = b.startTime ? new Date(b.startTime).getTime() : Number.POSITIVE_INFINITY;
      return ta - tb;
    });
    return candidates[0] ?? null;
  } catch {
    return null;
  }
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const SITE_URL = "https://roninfc.digital";
const SITE_NAME = "Rōnin FC";
const DEFAULT_DESCRIPTION =
  "Web comunitaria no oficial del Rōnin FC, el proyecto de fútbol de Ibai Llanos. Campeones de Cuarta Catalana 2025/26 y ahora en Tercera Catalana. Partidos, plantilla, clasificación y noticias.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Web Comunitaria`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  keywords: [
    "Rōnin FC",
    "Ronin FC",
    "Ibai Llanos",
    "KOI",
    "Tercera Catalana",
    "Cuarta Catalana",
    "Fútbol Catalán",
    "FCF",
    "Rubí",
    "Barcelona",
    "Campo Municipal 25 de Septiembre",
    "Narcís Barrera",
  ],
  authors: [{ name: "Comunidad Rōnin FC" }],
  creator: "Comunidad Rōnin FC",
  publisher: "Comunidad Rōnin FC",
  alternates: {
    canonical: "/",
    languages: { "es-ES": "/" },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Web Comunitaria`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/ronin-logo.png",
        width: 1200,
        height: 630,
        alt: "Rōnin FC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Web Comunitaria`,
    description: DEFAULT_DESCRIPTION,
    site: "@RoninFutbolClub",
    creator: "@RoninFutbolClub",
    images: ["/ronin-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/ronin-logo.png",
  },
  manifest: "/manifest.webmanifest",
  category: "sports",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const sportsTeamJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "Rōnin FC",
  alternateName: "Ronin Futbol Club",
  sport: "Soccer",
  url: SITE_URL,
  logo: `${SITE_URL}/ronin-logo.png`,
  foundingDate: "2025-08-05",
  founder: { "@type": "Person", name: "Ibai Llanos" },
  coach: { "@type": "Person", name: "Narcís Barrera" },
  location: {
    "@type": "Place",
    name: "Campo Municipal 25 de Septiembre",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Carrer del Penedès, 18",
      addressLocality: "Rubí",
      addressRegion: "Barcelona",
      postalCode: "08191",
      addressCountry: "ES",
    },
  },
  memberOf: { "@type": "SportsOrganization", name: "Tercera Catalana" },
  sameAs: [
    "https://www.instagram.com/roninfutbolclub/",
    "https://www.tiktok.com/@roninfutbolclub",
    "https://x.com/RoninFutbolClub",
    "https://www.youtube.com/@RoninFutbolClub",
    "https://www.twitch.tv/roninfc",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "es-ES",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const featuredMatch = await getFeaturedMatch();

  return (
    <html lang="es-ES">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} antialiased`}
      >
        <Script
          id="ld-sports-team"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsTeamJsonLd) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {featuredMatch && <MatchdayBanner match={featuredMatch} />}
        {children}
      </body>
    </html>
  );
}
