import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import Image from 'next/image';
import { Calendar, User, MapPin, Trophy, Users, Target, Ticket, Heart, Crown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Historia del Club',
  description:
    'Historia del Rōnin FC: fundación por Ibai Llanos, filosofía samurái, primer título de Cuarta Catalana y ascenso a Tercera Catalana.',
  alternates: { canonical: '/club/historia' },
  openGraph: {
    title: 'Historia del Club · Rōnin FC',
    description: 'Origen y evolución del proyecto Rōnin FC.',
    url: '/club/historia',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Club', item: 'https://roninfc.digital/club/historia' },
    { '@type': 'ListItem', position: 3, name: 'Historia', item: 'https://roninfc.digital/club/historia' },
  ],
};

export default function HistoriaPage() {
  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-historia"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-24">
        {/* Header */}
        <div className="mb-16 text-center space-y-4">
          <h1 className="font-display text-7xl md:text-8xl text-white mb-4 tracking-[0.04em] leading-none">
            Historia del Club
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-6" />
          <p className="text-lg text-white/60 max-w-3xl mx-auto">
            El origen y evolución de Rōnin FC, un proyecto que une el mundo digital con la pasión por el fútbol
          </p>
        </div>

        {/* Vitrina de Trofeos */}
        <section className="mb-16 relative overflow-hidden border border-white/15 bg-gradient-to-b from-white/[0.06] via-black to-black">
          {/* Kanji watermark */}
          <span
            aria-hidden="true"
            lang="ja"
            className="pointer-events-none select-none absolute right-4 bottom-2 text-[14rem] sm:text-[18rem] md:text-[22rem] leading-none text-white/[0.03] font-bold"
            style={{ fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif' }}
          >
            優勝
          </span>

          <div className="relative z-10 px-6 sm:px-10 md:px-14 py-12 md:py-16">
            <div className="flex items-center gap-2 text-white/50 uppercase tracking-[0.3em] text-xs mb-6">
              <Trophy className="w-4 h-4" />
              <span>Vitrina de trofeos</span>
            </div>

            <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
              {/* Escudo / trofeo */}
              <div className="relative mx-auto md:mx-0">
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                <Image
                  src="/ronin-logo.png"
                  alt="Rōnin FC"
                  width={240}
                  height={240}
                  className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 object-contain"
                />
              </div>

              {/* Info */}
              <div>
                <div className="text-white/40 text-sm uppercase tracking-widest mb-2">
                  Temporada 2025/26
                </div>
                <h2 className="font-display text-6xl sm:text-7xl md:text-8xl text-white tracking-[0.03em] leading-[0.9] mb-4">
                  Campeones de
                  <br />
                  Cuarta Catalana
                </h2>
                <p className="text-white/60 max-w-xl mb-8">
                  Grupo 25. Título matemático el 20 de abril de 2026, sellado en casa con un 5-1 ante el FC Casablanca B.
                  Ascenso a Tercera Catalana con cuatro jornadas todavía por disputar.
                </p>

                {/* Stats finales del ascenso — números congelados de 4ª Catalana 25/26
                    (no vienen de la API porque la clasificación en vivo ya refleja 3ª Catalana). */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-4">
                    <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums">28</div>
                    <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                      Victorias
                    </div>
                  </div>
                  <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-4">
                    <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums">0</div>
                    <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                      Derrotas
                    </div>
                  </div>
                  <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-4">
                    <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums">181</div>
                    <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                      Goles a favor
                    </div>
                  </div>
                  <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-4">
                    <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums">+171</div>
                    <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                      Diferencia
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm text-white/60">
                  <span>
                    <span className="text-white font-semibold">12</span> puntos de ventaja
                  </span>
                  <span className="text-white/30">•</span>
                  <span>
                    <span className="text-white font-semibold">4</span> jornadas de margen
                  </span>
                  <span className="text-white/30">•</span>
                  <span>Ascenso a Tercera Catalana</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Historia Principal */}
          <div className="md:col-span-2 space-y-8">
            <div className="bg-card border border-border p-8">
              <h2 className="text-3xl font-bold text-white mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  <span className="text-white font-semibold">Rōnin FC</span> nace en agosto de 2025 como el ambicioso proyecto futbolístico de Ibai Llanos, el streamer más grande de España y fundador de KOI. Desde su presentación arrastró una comunidad de cientos de miles de seguidores en redes sociales, convirtiéndose en un puente único entre el mundo del streaming y el fútbol tradicional.
                </p>
                <p>
                  El nombre <span className="text-white font-semibold">Rōnin</span> (浪人) proviene del japonés y significa &quot;samurái sin maestro&quot;. En el Japón feudal, los rōnin eran guerreros que habían perdido a su señor pero mantenían su código de honor y disciplina. Esta filosofía representa perfectamente los valores del club: independencia, autodisciplina, honor y compromiso inquebrantable.
                </p>
                <p>
                  En su primera temporada, el equipo debutó en la <span className="text-white font-semibold">Cuarta Catalana - Grupo 25</span> y se proclamó <span className="text-white font-semibold">campeón el 20 de abril de 2026</span> de forma matemática, sellando el ascenso a <span className="text-white font-semibold">Tercera Catalana</span> para la temporada 2026/27.
                </p>
                <p>
                  Jugamos como locales en el <span className="text-white font-semibold">Campo Municipal 25 de Septiembre</span> en Rubí, Barcelona, compartiendo instalaciones con el histórico CF Juventud 25 de Septiembre, fundado en 1968. Todos los partidos tienen entrada gratuita, fomentando la participación de la comunidad local y los aficionados del streaming.
                </p>
              </div>
            </div>

            {/* Filosofía y Valores */}
            <div className="bg-card border border-border p-8">
              <h2 className="text-3xl font-bold text-white mb-6">Filosofía y Valores</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white">
                    <Target className="w-5 h-5" />
                    <h3 className="font-semibold">Disciplina</h3>
                  </div>
                  <p className="text-white/60 text-sm">
                    Entrenamiento constante y mejora continua, tanto dentro como fuera del campo.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white">
                    <Trophy className="w-5 h-5" />
                    <h3 className="font-semibold">Honor</h3>
                  </div>
                  <p className="text-white/60 text-sm">
                    Juego limpio, respeto al rival y representación digna de nuestros colores.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white">
                    <Users className="w-5 h-5" />
                    <h3 className="font-semibold">Comunidad</h3>
                  </div>
                  <p className="text-white/60 text-sm">
                    Un equipo que pertenece tanto al barrio como a la comunidad digital.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white">
                    <Heart className="w-5 h-5" />
                    <h3 className="font-semibold">Pasión</h3>
                  </div>
                  <p className="text-white/60 text-sm">
                    Amor genuino por el fútbol y compromiso total con el proyecto.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Info Clave */}
          <div className="space-y-6">
            {/* Presidente */}
            <div className="bg-card border border-border p-6">
              <div className="flex items-center gap-2 text-white/60 mb-4">
                <Crown className="w-5 h-5" />
                <span className="text-sm uppercase tracking-wider">Presidente</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Ibai Llanos</h3>
              <p className="text-white/60 text-sm">
                Streamer, creador de contenido y fundador de KOI. Visionario detrás del proyecto Rōnin FC.
              </p>
            </div>

            {/* Entrenador */}
            <div className="bg-card border border-border p-6">
              <div className="flex items-center gap-2 text-white/60 mb-4">
                <User className="w-5 h-5" />
                <span className="text-sm uppercase tracking-wider">Entrenador</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Narcís Barrera</h3>
              <p className="text-white/60 text-sm mb-2">37 años</p>
              <p className="text-white/60 text-sm">
                Líder técnico del primer equipo, responsable de la estrategia y el desarrollo deportivo.
              </p>
            </div>

            {/* Ubicación */}
            <div className="bg-card border border-border p-6">
              <div className="flex items-center gap-2 text-white/60 mb-4">
                <MapPin className="w-5 h-5" />
                <span className="text-sm uppercase tracking-wider">Estadio</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Campo Municipal 25 de Septiembre</h3>
              <p className="text-white/60 text-sm mb-2">Carrer del Penedès, 18</p>
              <p className="text-white/60 text-sm mb-3">08191 Rubí, Barcelona</p>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Ticket className="w-4 h-4" />
                <span>Entrada gratuita</span>
              </div>
            </div>

            {/* Fundación */}
            <div className="bg-card border border-border p-6">
              <div className="flex items-center gap-2 text-white/60 mb-4">
                <Calendar className="w-5 h-5" />
                <span className="text-sm uppercase tracking-wider">Fundación</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Agosto 2025</h3>
              <p className="text-white/60 text-sm">
                Campeones de Cuarta Catalana 25/26 — Ascenso a Tercera Catalana
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-card border border-border p-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Línea Temporal</h2>
          <div className="space-y-8">
            {/* 2025 */}
            <div className="relative pl-8 border-l-2 border-white/20">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white rounded-full" />
              <div className="mb-2">
                <span className="text-2xl font-bold text-white">2025</span>
              </div>
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">Agosto - Fundación del Club</h3>
                    <Calendar className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm">
                    Ibai Llanos presenta oficialmente Rōnin FC el 5 de agosto. El proyecto se viraliza y arrastra una comunidad masiva en redes sociales desde el primer día.
                  </p>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">Agosto - Pretemporada</h3>
                    <Trophy className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm">
                    Comienzan los entrenamientos y partidos amistosos de preparación para la temporada oficial.
                  </p>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">Septiembre - Debut oficial</h3>
                    <Trophy className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm">
                    Arranca la competición oficial en la Cuarta Catalana - Grupo 25. Primera temporada en el fútbol federado.
                  </p>
                </div>
              </div>
            </div>

            {/* 2026 */}
            <div className="relative pl-8 border-l-2 border-white/20">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white rounded-full" />
              <div className="mb-2">
                <span className="text-2xl font-bold text-white">2026</span>
              </div>
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">20 de abril - Campeones y ascenso a Tercera Catalana</h3>
                    <Trophy className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm mb-3">
                    Rōnin FC hace historia: se proclama campeón matemático de la Cuarta Catalana — Grupo 25 en su primera temporada,
                    asegurando el ascenso a Tercera Catalana con cuatro jornadas todavía por disputar. El título se sella en casa
                    tras vencer al FC Casablanca B por <span className="text-white font-semibold">5-1</span>, ante una grada entregada y
                    con cobertura en directo desde Twitch.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div className="bg-black/40 border border-white/10 p-3 text-center">
                      <div className="text-2xl font-bold text-white">28</div>
                      <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Victorias</div>
                    </div>
                    <div className="bg-black/40 border border-white/10 p-3 text-center">
                      <div className="text-2xl font-bold text-white">0</div>
                      <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Derrotas</div>
                    </div>
                    <div className="bg-black/40 border border-white/10 p-3 text-center">
                      <div className="text-2xl font-bold text-white">181</div>
                      <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Goles a favor</div>
                    </div>
                    <div className="bg-black/40 border border-white/10 p-3 text-center">
                      <div className="text-2xl font-bold text-white">10</div>
                      <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Goles en contra</div>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm">
                    Una diferencia de <span className="text-white font-semibold">+171</span> goles y doce puntos de ventaja sobre el
                    segundo clasificado, el Juventud 25 de Septiembre, equipo con el que comparten estadio. Un dominio aplastante que
                    convierte al club en uno de los proyectos amateur más mediáticos del fútbol catalán.
                  </p>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">Verano - Preparación para Tercera Catalana</h3>
                    <Calendar className="w-4 h-4 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm">
                    Confirmado el ascenso, el club prepara su segunda temporada en una categoría más exigente y con acceso a la
                    Copa Catalunya, donde podría enfrentarse a equipos de hasta Primera Federación.
                  </p>
                </div>
              </div>
            </div>

            {/* Futuro */}
            <div className="relative pl-8 border-l-2 border-white/10">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white/20 rounded-full" />
              <div className="mb-2">
                <span className="text-2xl font-bold text-white/40">El Futuro</span>
              </div>
              <div className="bg-neutral-950 p-4 border border-white/10">
                <p className="text-white/40 text-sm">
                  El viaje sigue. Cada partido, cada victoria, cada ascenso será parte de una historia que escribiremos juntos. El objetivo es claro: crecer, competir y dejar huella en el fútbol catalán.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
