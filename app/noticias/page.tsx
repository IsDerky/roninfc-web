import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { NoticiasClient } from '@/components/noticias/noticias-client';
import { Newspaper } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Noticias',
  description:
    'Últimas noticias del Rōnin FC: fichajes, resultados, ascensos y todo lo que rodea al equipo de Ibai Llanos.',
  alternates: { canonical: '/noticias' },
  openGraph: {
    title: 'Noticias · Rōnin FC',
    description: 'Últimas noticias del Rōnin FC.',
    url: '/noticias',
  },
};

interface Noticia {
  id: string;
  titulo: string;
  resumen: string;
  imagen?: string;
  fecha: string;
  url: string;
  fuente: string;
  contenido?: string;
}

// Importar la función de scraping directamente
async function getNoticias(): Promise<Noticia[]> {
  try {
    // Importar dinámicamente la ruta API
    const noticiasModule = await import('@/app/api/noticias/route');
    const response = await noticiasModule.GET();
    const data = await response.json();
    
    console.log('✅ Noticias obtenidas:', data.data?.length || 0);
    return data.data || [];
  } catch (error) {
    console.error('❌ Error obteniendo noticias:', error);
    // Fallback local
    return [
      {
        id: 'fallback-1',
        titulo: 'Rōnin FC: El ambicioso proyecto de fútbol de Ibai Llanos',
        resumen: 'El streamer más grande de España lanza su equipo de fútbol en Cuarta Catalana.',
        imagen: '/ronin-logo.png',
        fecha: 'Agosto 2025',
        url: 'https://www.marca.com',
        fuente: 'Marca'
      },
      {
        id: 'fallback-2',
        titulo: 'La filosofía samurái llega al fútbol catalán',
        resumen: 'Rōnin FC se inspira en los guerreros japoneses sin maestro.',
        imagen: '/ronin-logo.png',
        fecha: 'Agosto 2025',
        url: 'https://www.marca.com',
        fuente: 'Marca'
      },
      {
        id: 'fallback-3',
        titulo: 'El Campo Municipal 25 de Septiembre acoge al nuevo proyecto',
        resumen: 'Las instalaciones de Rubí se convierten en el hogar del equipo.',
        imagen: '/ronin-logo.png',
        fecha: 'Agosto 2025',
        url: 'https://www.marca.com',
        fuente: 'Marca'
      }
    ];
  }
}

export const revalidate = 86400; // Revalidate every 24 hours

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Noticias', item: 'https://roninfc.digital/noticias' },
  ],
};

export default async function NoticiasPage() {
  const noticias = await getNoticias();

  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-noticias"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Noticias
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Últimas noticias sobre el Rōnin FC
          </p>
        </div>

        {noticias.length === 0 ? (
          <div className="bg-card border border-border p-12 text-center">
            <Newspaper className="w-12 h-12 mx-auto mb-4 text-white/40" />
            <p className="text-white/60">
              No se encontraron noticias disponibles en este momento.
            </p>
          </div>
        ) : (
          <NoticiasClient noticias={noticias} />
        )}
      </div>

      <Footer />
    </div>
  );
}