import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ArrowRight, MapPin, User, Award, CalendarDays } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { StadiumMapWrapper } from '@/components/map/stadium-map-wrapper';
import { TikTokFeed } from '@/components/social/tiktok-feed';
import { NextMatchCountdown } from '@/components/partidos/next-match-countdown';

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

async function getFeaturedMatch(): Promise<Match | undefined> {
  try {
    const partidosModule = await import('@/app/api/partidos/route');
    const response = await partidosModule.GET();
    const data = await response.json();
    if (!data.success) return undefined;
    const proximos: Match[] = data.data.filter(
      (m: Match) => m.status !== 'Finalizado'
    );
    proximos.sort((a, b) => {
      const ta = a.startTime ? new Date(a.startTime).getTime() : Number.POSITIVE_INFINITY;
      const tb = b.startTime ? new Date(b.startTime).getTime() : Number.POSITIVE_INFINITY;
      return ta - tb;
    });
    return proximos[0];
  } catch (error) {
    console.error('Error fetching featured match:', error);
    return undefined;
  }
}

export default async function Home() {
  const featuredMatch = await getFeaturedMatch();
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section — sin overlays opacos para que se vea el patrón global de página */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-20 pt-20 sm:pt-24">

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          {/* Main Title */}
          <div className="mb-8 sm:mb-12 animate-fade-in">
            <Image
              src="/ronin-logo.png"
              alt="Rōnin FC"
              width={256}
              height={256}
              priority
              className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 mx-auto mb-4 sm:mb-6 object-contain"
            />
            <h1 className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] text-white mb-4 sm:mb-6 tracking-[0.05em] px-4 leading-none">
              RŌNIN FC
            </h1>
            <div className="h-1 w-24 sm:w-32 bg-white mx-auto mb-6 sm:mb-8" />
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 max-w-2xl mx-auto font-light tracking-wide px-4">
              Más que un equipo, una filosofía de vida.
              <br />
              Disciplina, honor y pasión por el fútbol.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-16 px-4">
            <Link
              href="/partidos"
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-semibold rounded-none
                       hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2
                       border-2 border-white text-sm sm:text-base"
            >
              Ver Partidos
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/plantilla"
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-transparent text-white font-semibold rounded-none
                       hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2
                       border-2 border-white text-sm sm:text-base"
            >
              Conoce al Equipo
            </Link>
          </div>

          {/* Módulo en vivo: próximo partido */}
          {featuredMatch && (
            <div className="px-4 mb-8">
              <NextMatchCountdown match={featuredMatch} />
            </div>
          )}
        </div>
      </section>

      {/* About Section - Quiénes Somos */}
      <section className="py-12 sm:py-16 md:py-24 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-4 sm:mb-6 text-center tracking-[0.04em]">
              Quiénes Somos
            </h2>
            <div className="h-1 w-20 bg-white mx-auto mb-8 sm:mb-12" />

            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Nuestra Historia</h3>
                <p className="text-white/70 leading-relaxed">
                  Rōnin FC es el proyecto de fútbol creado por <span className="text-white font-semibold">Ibai Llanos</span>,
                  el streamer más grande de España y fundador de KOI. Presentado oficialmente el 5 de agosto de 2025,
                  el equipo se proclamó <span className="text-white font-semibold">campeón de Cuarta Catalana</span> en su
                  primera temporada y asciende a <span className="text-white font-semibold">Tercera Catalana</span> para 2026/27.
                </p>
                <p className="text-white/70 leading-relaxed">
                  El nombre <span className="text-white font-semibold">Rōnin</span> hace referencia a los guerreros
                  samurái sin maestro del Japón medieval, simbolizando libertad, autodisciplina y compromiso inquebrantable.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Nuestro Estadio</h3>
                <p className="text-white/70 leading-relaxed">
                  Jugamos como locales en el <span className="text-white font-semibold">Campo Municipal 25 de Septiembre</span> en
                  Rubí, Barcelona. Compartimos instalaciones con el histórico CF Juventud 25 de Septiembre,
                  fundado en 1968.
                </p>

                <div className="bg-neutral-950 border border-white/10 p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Información de ubicación */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>Ubicación</span>
                      </div>
                      <p className="text-white">Carrer del Penedès, 18</p>
                      <p className="text-white">08191 Rubí, Barcelona</p>
                      <p className="text-white/60 text-sm mt-4">Entrada gratuita a todos los partidos</p>
                    </div>

                    {/* Mapa del estadio */}
                    <div className="flex-1">
                      <StadiumMapWrapper />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-950 border border-white/10 p-8">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Nuestro Equipo</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <User className="w-6 h-6 text-white/60 mx-auto mb-3" />
                  <p className="text-white/60 text-sm mb-2">Entrenador</p>
                  <p className="text-white font-semibold">Narcís Barrera</p>
                  <p className="text-white/50 text-sm">37 años</p>
                </div>
                <div className="text-center">
                  <Award className="w-6 h-6 text-white/60 mx-auto mb-3" />
                  <p className="text-white/60 text-sm mb-2">Competición</p>
                  <p className="text-white font-semibold">Tercera Catalana</p>
                  <p className="text-white/50 text-sm">Tras el ascenso 25/26</p>
                </div>
                <div className="text-center">
                  <CalendarDays className="w-6 h-6 text-white/60 mx-auto mb-3" />
                  <p className="text-white/60 text-sm mb-2">Temporada</p>
                  <p className="text-white font-semibold">2026/2027</p>
                  <p className="text-white/50 text-sm">Segunda temporada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section - TikToks */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-5xl md:text-6xl text-white mb-6 text-center tracking-[0.04em]">
              Publicaciones
            </h2>
            <div className="h-1 w-20 bg-white mx-auto mb-12" />

            <TikTokFeed />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}