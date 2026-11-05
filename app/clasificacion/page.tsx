import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Trophy } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clasificación',
  description:
    'Tabla de clasificación actualizada de Rōnin FC en Tercera Catalana. Puntos, victorias, empates, derrotas y diferencia de goles.',
  alternates: { canonical: '/clasificacion' },
  openGraph: {
    title: 'Clasificación · Rōnin FC',
    description: 'Tabla de Tercera Catalana en directo.',
    url: '/clasificacion',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 86400; // Cache de 24 horas

interface TeamStanding {
  position: number;
  team: string;
  logo?: string;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: string;
  isRonin?: boolean;
}

async function getStandings(): Promise<TeamStanding[]> {
  try {
    const clasificacionModule = await import('@/app/api/clasificacion/route');
    const response = await clasificacionModule.GET();
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching standings:', error);
    return [];
  }
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Clasificación', item: 'https://roninfc.digital/clasificacion' },
  ],
};

export default async function ClasificacionPage() {
  const standings = await getStandings();

  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-clasificacion"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Clasificación
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Tercera Catalana — Temporada 2026/27
          </p>
        </div>

        {standings.length === 0 ? (
          <div className="bg-card border border-border p-12 text-center">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-white/40" />
            <p className="text-white/60">
              No se encontró información de clasificación disponible.
            </p>
          </div>
        ) : (
          <>
            {/* Vista de tabla completa - Desktop */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">Pos</th>
                    <th className="text-left py-4 px-4 text-white/60 text-sm font-semibold">Equipo</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">Pts</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">PJ</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">G</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">E</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">P</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">GF</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">GC</th>
                    <th className="text-center py-4 px-2 text-white/60 text-sm font-semibold">Dif</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((team) => (
                    <tr
                      key={team.position}
                      className={`border-b border-white/10 transition-colors ${
                        team.isRonin
                          ? 'bg-neutral-800 hover:bg-neutral-700'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <td className="py-4 px-2">
                        <div className={`text-center font-bold ${team.isRonin ? 'text-white' : 'text-white/60'}`}>
                          {team.position}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          {team.logo && (
                            <img
                              src={team.logo}
                              alt={team.team}
                              loading="lazy"
                              decoding="async"
                              className="w-8 h-8 object-contain"
                            />
                          )}
                          <span className={`font-semibold ${team.isRonin ? 'text-white' : 'text-white/80'}`}>
                            {team.team}
                          </span>
                        </div>
                      </td>
                      <td className={`text-center py-4 px-2 font-bold ${team.isRonin ? 'text-white' : 'text-white/80'}`}>
                        {team.points}
                      </td>
                      <td className="text-center py-4 px-2 text-white/60">{team.played}</td>
                      <td className="text-center py-4 px-2 text-green-500">{team.won}</td>
                      <td className="text-center py-4 px-2 text-yellow-500">{team.drawn}</td>
                      <td className="text-center py-4 px-2 text-red-500">{team.lost}</td>
                      <td className="text-center py-4 px-2 text-white/60">{team.goalsFor}</td>
                      <td className="text-center py-4 px-2 text-white/60">{team.goalsAgainst}</td>
                      <td className={`text-center py-4 px-2 font-semibold ${
                        team.goalDifference.startsWith('+') ? 'text-green-500' :
                        team.goalDifference.startsWith('-') ? 'text-red-500' : 'text-white/60'
                      }`}>
                        {team.goalDifference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Vista simplificada - Tablet y Móvil */}
            <div className="lg:hidden space-y-3">
              {standings.map((team) => (
                <div
                  key={team.position}
                  className={`
                    border border-border p-4 transition-all duration-300
                    ${team.isRonin
                      ? 'bg-neutral-800 border-white/30'
                      : 'bg-card hover:border-white/30'
                    }
                  `}
                >
                  {/* Header: Posición, Equipo, Puntos */}
                  <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/10">
                    <div className={`text-2xl font-bold min-w-[40px] text-center ${team.isRonin ? 'text-white' : 'text-white/60'}`}>
                      {team.position}
                    </div>
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {team.logo && (
                        <img
                          src={team.logo}
                          alt={team.team}
                          loading="lazy"
                          decoding="async"
                          className="w-10 h-10 flex-shrink-0 object-contain"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold text-base truncate ${team.isRonin ? 'text-white' : 'text-white/80'}`}>
                          {team.team}
                        </div>
                        <div className="text-xs text-white/40 mt-0.5">
                          {team.played} partidos jugados
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-2xl font-bold ${team.isRonin ? 'text-white' : 'text-white/80'}`}>
                        {team.points}
                      </div>
                      <div className="text-xs text-white/40">pts</div>
                    </div>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-xl font-bold text-green-500">{team.won}</div>
                      <div className="text-xs text-white/40 uppercase tracking-wider">Victorias</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-500">{team.drawn}</div>
                      <div className="text-xs text-white/40 uppercase tracking-wider">Empates</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-red-500">{team.lost}</div>
                      <div className="text-xs text-white/40 uppercase tracking-wider">Derrotas</div>
                    </div>
                  </div>

                  {/* Goles */}
                  <div className="grid grid-cols-3 gap-3 text-center mt-3 pt-3 border-t border-white/10">
                    <div>
                      <div className="text-base font-semibold text-white/80">{team.goalsFor}</div>
                      <div className="text-xs text-white/40">GF</div>
                    </div>
                    <div>
                      <div className="text-base font-semibold text-white/80">{team.goalsAgainst}</div>
                      <div className="text-xs text-white/40">GC</div>
                    </div>
                    <div>
                      <div className={`text-base font-semibold ${
                        team.goalDifference.startsWith('+') ? 'text-green-500' :
                        team.goalDifference.startsWith('-') ? 'text-red-500' : 'text-white/60'
                      }`}>
                        {team.goalDifference}
                      </div>
                      <div className="text-xs text-white/40">Dif</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
