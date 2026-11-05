import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ExternalLink, Radio } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Directo en Twitch',
  description:
    'Sigue los partidos del Rōnin FC en directo desde el canal oficial de Twitch. Retransmisiones, previa y análisis con la comunidad.',
  alternates: { canonical: '/club/directo' },
  openGraph: {
    title: 'Directo · Rōnin FC',
    description: 'Partidos en vivo desde Twitch.',
    url: '/club/directo',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Club', item: 'https://roninfc.digital/club/historia' },
    { '@type': 'ListItem', position: 3, name: 'Directo', item: 'https://roninfc.digital/club/directo' },
  ],
};

export default function DirectoPage() {
  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-directo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-24">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Radio className="w-8 h-8 text-white animate-pulse" />
            <h1 className="font-display text-7xl md:text-8xl text-white tracking-[0.04em] leading-none">
              Directo
            </h1>
          </div>
          <div className="h-1 w-20 bg-white mx-auto mb-6" />
          <p className="text-lg text-white/60 max-w-3xl mx-auto">
            Sigue los partidos de Rōnin FC en vivo desde Twitch
          </p>
        </div>

        {/* Twitch Embed */}
        <div className="mb-8">
          <div className="bg-card border border-border overflow-hidden">
            <div className="aspect-video w-full">
              <iframe
                src="https://player.twitch.tv/?channel=roninfc&parent=roninfc.digital"
                height="100%"
                width="100%"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            href="https://www.twitch.tv/roninfc"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-white text-black font-semibold rounded-none
                     hover:bg-white/90 transition-all duration-300 flex items-center gap-2
                     border-2 border-white"
          >
            Ver en Twitch
            <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/partidos"
            className="group px-8 py-4 bg-transparent text-white font-semibold rounded-none
                     hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2
                     border-2 border-white"
          >
            Ver Calendario de Partidos
          </Link>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border p-8">
            <h2 className="text-2xl font-bold text-white mb-4">¿Cuándo hay directo?</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Los partidos de Rōnin FC se retransmiten en directo a través del canal oficial de Twitch.
              Consulta el calendario de partidos para saber cuándo será el próximo encuentro.
            </p>
            <p className="text-white/60 text-sm">
              Las retransmisiones suelen comenzar 30 minutos antes del inicio del partido con la previa y análisis.
            </p>
          </div>

          <div className="bg-card border border-border p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Interactúa con la comunidad</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Únete a miles de aficionados que siguen cada partido en directo.
              Comenta, celebra y vive la emoción del fútbol junto a toda la comunidad de Rōnin FC.
            </p>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Radio className="w-4 h-4" />
              <span>Comunidad masiva en redes sociales</span>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 bg-neutral-950 border border-white/10 p-6 text-center">
          <p className="text-white/60 text-sm">
            <span className="text-white font-semibold">Nota:</span> Si el embed no funciona correctamente,
            haz clic en el botón &quot;Ver en Twitch&quot; para abrir el directo en una nueva pestaña.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
