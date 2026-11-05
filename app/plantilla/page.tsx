import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Users } from 'lucide-react';
import { PlayerPortraitCard } from '@/components/plantilla/player-portrait-card';

export const metadata: Metadata = {
  title: 'Plantilla',
  description:
    'Plantilla oficial del Rōnin FC: porteros, defensas, centrocampistas y delanteros con dorsal, nacionalidad y foto de cada jugador.',
  alternates: { canonical: '/plantilla' },
  openGraph: {
    title: 'Plantilla · Rōnin FC',
    description: 'Los jugadores del Rōnin FC.',
    url: '/plantilla',
  },
};

export const revalidate = 86400; // Cache de 24 horas (ISR)

interface Player {
  number: string;
  name: string;
  position: string;
  photo?: string;
  nationality?: string;
  url?: string;
}

async function getPlayers(): Promise<Player[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/plantilla`, {
      next: { revalidate: 86400 } // Cache de 24 horas
    });

    if (!response.ok) {
      throw new Error('Error al obtener plantilla');
    }

    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching players:', error);
    return [];
  }
}

// Agrupar jugadores por posición
function groupByPosition(players: Player[]) {
  const positions: Record<string, Player[]> = {
    'Portero': [],
    'Defensa': [],
    'Centrocampista': [],
    'Delantero': [],
    'Otros': []
  };

  players.forEach(player => {
    const pos = player.position;
    if (pos.includes('Portero')) {
      positions['Portero'].push(player);
    } else if (pos.includes('Defensa')) {
      positions['Defensa'].push(player);
    } else if (pos.includes('Centrocampista') || pos.includes('Medio')) {
      positions['Centrocampista'].push(player);
    } else if (pos.includes('Delantero') || pos.includes('Atacante')) {
      positions['Delantero'].push(player);
    } else {
      positions['Otros'].push(player);
    }
  });

  // Eliminar posiciones vacías
  return Object.entries(positions).filter(([, players]) => players.length > 0);
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Plantilla', item: 'https://roninfc.digital/plantilla' },
  ],
};

export default async function PlantillaPage() {
  const players = await getPlayers();
  const groupedPlayers = groupByPosition(players);

  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-plantilla"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Plantilla
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Conoce a los jugadores del Rōnin FC
          </p>
        </div>

        {players.length === 0 ? (
          <div className="bg-card border border-border p-12 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-white/40" />
            <p className="text-white/60">
              No se encontraron jugadores disponibles en este momento.
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {groupedPlayers.map(([position, positionPlayers]) => (
              <section key={position}>
                <div className="flex items-baseline gap-3 mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {position}
                  </h2>
                  <span className="text-sm text-white/40 font-normal tabular-nums">
                    {String(positionPlayers.length).padStart(2, '0')}
                  </span>
                  <div className="flex-1 h-px bg-white/10 ml-2" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {positionPlayers.map((player) => (
                    <PlayerPortraitCard
                      key={player.number + player.name}
                      player={player}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
