import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AlertCircle, Scale, Shield, Info } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Aviso Legal',
  description:
    'Información legal y descargo de responsabilidad del sitio. Web comunitaria no oficial sin afiliación con Rōnin FC, Ibai Llanos o KOI.',
  alternates: { canonical: '/legal' },
  robots: { index: true, follow: true },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://roninfc.digital/' },
    { '@type': 'ListItem', position: 2, name: 'Aviso Legal', item: 'https://roninfc.digital/legal' },
  ],
};

export default function LegalPage() {
  return (
    <div className="min-h-screen">
      <Script
        id="ld-breadcrumb-legal"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <div className="container max-w-4xl mx-auto px-4 py-24">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <h1 className="font-display text-7xl md:text-8xl text-white mb-4 tracking-[0.04em] leading-none">
            Aviso Legal
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-6" />
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Información legal y descargo de responsabilidad
          </p>
        </div>

        {/* Disclaimer destacado */}
        <div className="bg-neutral-950 border-2 border-white/20 p-6 mb-12">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-white mb-3">Página Web No Oficial</h2>
              <p className="text-white/80 leading-relaxed">
                Este sitio web es un <span className="text-white font-semibold">proyecto comunitario independiente</span> creado
                por un desarrollador particular sin ningún tipo de afiliación, asociación, autorización, respaldo o conexión oficial
                con Rōnin FC, Ibai Llanos, KOI o cualquier otra entidad relacionada.
              </p>
            </div>
          </div>
        </div>

        {/* Secciones legales */}
        <div className="space-y-8">
          {/* Naturaleza del proyecto */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Naturaleza del Proyecto</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Esta página web ha sido desarrollada de forma <span className="text-white font-semibold">completamente independiente</span> por
                un aficionado y desarrollador web como proyecto personal y educativo, con el único objetivo de proporcionar información
                sobre Rōnin FC de manera centralizada para la comunidad de fans.
              </p>
              <p>
                El sitio web <span className="text-white font-semibold">no tiene fines comerciales</span> y no genera ingresos de ningún tipo.
                Su propósito es exclusivamente informativo y de entretenimiento para los seguidores del equipo.
              </p>
            </div>
          </div>

          {/* Propiedad intelectual */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Propiedad Intelectual y Derechos de Autor</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Todos los derechos de marca, logotipos, nombres, imágenes y contenidos relacionados con <span className="text-white font-semibold">Rōnin FC</span>,
                sus jugadores, staff técnico y cualquier material oficial pertenecen a sus respectivos propietarios legítimos.
              </p>
              <p>
                El uso de estos elementos en este sitio web se realiza únicamente con fines informativos bajo el principio de
                uso legítimo (<em>fair use</em>) y sin intención de infringir derechos de autor o marcas registradas.
              </p>
              <p>
                Si eres el propietario legítimo de cualquier contenido mostrado en este sitio y consideras que su uso no es apropiado,
                por favor contacta con el administrador del sitio para su inmediata revisión y, si procede, retirada.
              </p>
            </div>
          </div>

          {/* Fuentes de información */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Fuentes de Información</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Toda la información mostrada en este sitio web proviene de fuentes públicas y oficiales, incluyendo:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Redes sociales oficiales de Rōnin FC</li>
                <li>APIs públicas de datos deportivos</li>
                <li>Medios de comunicación y portales de noticias deportivas</li>
                <li>Plataformas de streaming y contenido público</li>
              </ul>
              <p>
                Este sitio web <span className="text-white font-semibold">no recopila, almacena ni procesa datos personales</span> de los usuarios.
                No utilizamos cookies de seguimiento ni sistemas de analítica que comprometan la privacidad.
              </p>
            </div>
          </div>

          {/* Exactitud de la información */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Exactitud de la Información</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Aunque nos esforzamos por mantener la información actualizada y precisa, <span className="text-white font-semibold">no podemos
                garantizar al 100% la exactitud, completitud o actualidad</span> de todos los datos mostrados.
              </p>
              <p>
                Para información oficial y verificada, por favor consulta los canales oficiales de Rōnin FC y sus redes sociales.
              </p>
            </div>
          </div>

          {/* Enlaces externos */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Enlaces Externos</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Este sitio web puede contener enlaces a sitios web de terceros (redes sociales, plataformas de streaming, medios de comunicación, etc.).
                No tenemos control sobre el contenido de estos sitios externos y <span className="text-white font-semibold">no nos hacemos responsables</span> de
                su contenido, políticas de privacidad o prácticas.
              </p>
            </div>
          </div>

          {/* Modificaciones */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Modificaciones y Actualizaciones</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Nos reservamos el derecho de modificar, actualizar o eliminar cualquier contenido de este sitio web en cualquier momento
                sin previo aviso. Este aviso legal puede ser actualizado periódicamente para reflejar cambios en el proyecto o en la legislación aplicable.
              </p>
            </div>
          </div>

          {/* Contacto y retirada */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-white" />
              <h2 className="text-2xl font-bold text-white">Solicitud de Retirada de Contenido</h2>
            </div>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Si eres el titular de derechos de cualquier contenido presente en este sitio web y consideras que su uso infringe tus derechos,
                contacta inmediatamente con el administrador del sitio. Nos comprometemos a revisar y, en su caso, retirar el contenido en cuestión
                en el menor tiempo posible.
              </p>
              <p className="text-white font-semibold">
                Correo de contacto: <a href="mailto:contact@derkyu.com" className="hover:text-white/80 transition-colors">contact@derkyu.com</a>
              </p>
              <p className="text-white/40 text-sm italic">
                Este proyecto se desarrolla con el máximo respeto hacia Rōnin FC, sus jugadores, staff y todas las partes involucradas.
                En caso de que cualquier representante oficial del club considere que este sitio no es apropiado, se procederá a su
                inmediato cierre sin objeción alguna.
              </p>
            </div>
          </div>
        </div>

        {/* Última actualización */}
        <div className="mt-12 text-center">
          <p className="text-white/40 text-sm">
            Última actualización: Octubre 2025
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
