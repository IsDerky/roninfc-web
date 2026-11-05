import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { NextMatchCountdown } from '@/components/partidos/next-match-countdown';
import { PartidosViewToggle } from '@/components/partidos/partidos-view-toggle';
import { Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partidos',
  description:
    'Calendario completo y resultados del Rōnin FC en Tercera Catalana. Próximos partidos, jornadas pasadas, horarios y marcadores en directo.',
  alternates: { canonical: '/partidos' },
  openGraph: {
    title: 'Partidos · Rōnin FC',
    description: 'Calendario y resultados del Rōnin FC.',
    url: '/partidos',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 120;

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  date: string;
  time: string;
  competition: string;
  status: string;
  homeLogo?: string;
  awayLogo?: string;
  startTime?: string;
}

function opponentOf(match: Match): string {
  if (/Rōnin|Ronin/.test(match.homeTeam)) return match.awayTeam;
  return match.homeTeam;
}

function normalizeTeam(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/\b(fc|cf|cd|ud|b|jr|i|ii|club|futbol|f\.?c\.?)\b/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

function findPreviousMeeting(matches: Match[], next: Match): Match | undefined {
  const rivalKey = normalizeTeam(opponentOf(next));
  if (!rivalKey) return undefined;
  const finished = matches.filter((m) => m.status === 'Finalizado');
  finished.sort((a, b) => {
    const ta = a.startTime ? new Date(a.startTime).getTime() : 0;
    const tb = b.startTime ? new Date(b.startTime).getTime() : 0;
    return tb - ta;
  });
  return finished.find((m) => normalizeTeam(opponentOf(m)) === rivalKey);
}

async function getMatches(): Promise<Match[]> {
  try {
    const partidosModule = await import('@/app/api/partidos/route');
    const response = await partidosModule.GET();
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching matches:', error);
    return [];
  }
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Partidos', item: 'https://roninfc.digital/partidos' },
  ],
};

export default async function PartidosPage() {
  const matches = await getMatches();
  const proximos = matches.filter((m) => m.status !== 'Finalizado');

  // Próximo partido (más cercano por startTime) para el hero ampliado.
  const proximosSorted = [...proximos].sort((a, b) => {
    const ta = a.startTime ? new Date(a.startTime).getTime() : Number.POSITIVE_INFINITY;
    const tb = b.startTime ? new Date(b.startTime).getTime() : Number.POSITIVE_INFINITY;
    return ta - tb;
  });
  const featured = proximosSorted[0];
  const previousMeeting = featured ? findPreviousMeeting(matches, featured) : undefined;

  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-partidos"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Partidos
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Calendario completo de la temporada
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="bg-card border border-border p-12 text-center">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-white/40" />
            <p className="text-white/60">
              No se encontraron partidos disponibles en este momento.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Hero ampliado del próximo partido */}
            {featured && (
              <NextMatchCountdown
                match={featured}
                variant="full"
                previousMeeting={previousMeeting}
              />
            )}

            {/* Selector de temporada + toggle Lista / Calendario */}
            <PartidosViewToggle matches={matches} />
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
