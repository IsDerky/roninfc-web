'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faTiktok, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';

export function Footer() {
  return (
    <footer className="relative bg-neutral-950 border-t border-white/10 overflow-hidden">
      {/* Wordmark kanji 浪人 (rōnin) — marca de agua a la izquierda */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 left-0 flex items-center"
      >
        <span
          lang="ja"
          className="text-white/[0.04] font-bold leading-none tracking-tighter
                     text-[12rem] sm:text-[16rem] md:text-[22rem] lg:text-[28rem]
                     -ml-4 sm:-ml-8 md:-ml-12"
          style={{ fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif' }}
        >
          浪人
        </span>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          {/* Info - Izquierda */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/ronin-logo.png"
                alt="Rōnin FC"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <span className="font-display text-2xl text-white tracking-[0.05em]">RŌNIN FC</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Campeones Cuarta Catalana 2025/26
              <br />
              Tercera Catalana — Temporada 2026/2027
            </p>
          </div>

          {/* Navegación y Redes - Derecha */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            {/* Navegación */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold uppercase tracking-wider text-sm">Navegación</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                <Link href="/" className="text-white/60 hover:text-white text-sm transition-colors">
                  Inicio
                </Link>
                <Link href="/partidos" className="text-white/60 hover:text-white text-sm transition-colors">
                  Partidos
                </Link>
                <Link href="/clasificacion" className="text-white/60 hover:text-white text-sm transition-colors">
                  Clasificación
                </Link>
                <Link href="/plantilla" className="text-white/60 hover:text-white text-sm transition-colors">
                  Plantilla
                </Link>
                <Link href="/noticias" className="text-white/60 hover:text-white text-sm transition-colors">
                  Noticias
                </Link>
                <Link href="/club/historia" className="text-white/60 hover:text-white text-sm transition-colors">
                  Historia
                </Link>
              </div>
            </div>

            {/* Redes Sociales */}
            <div className="space-y-4">
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm">Redes Sociales</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/roninfutbolclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              >
                <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.tiktok.com/@roninfutbolclub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              >
                <FontAwesomeIcon icon={faTiktok} className="w-4 h-4" />
                <span>TikTok</span>
              </a>
              <a
                href="https://x.com/RoninFutbolClub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              >
                <FontAwesomeIcon icon={faXTwitter} className="w-4 h-4" />
                <span>Twitter / X</span>
              </a>
              <a
                href="https://www.youtube.com/@RoninFutbolClub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              >
                <FontAwesomeIcon icon={faYoutube} className="w-4 h-4" />
                <span>YouTube</span>
              </a>
            </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="bg-white/5 border border-white/10 px-4 py-2">
            <p className="text-white/60 text-xs text-center">
              <span className="text-white font-semibold">Página web comunitaria no oficial</span> — Sin afiliación con Rōnin FC. Creada por fans para fans.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-white/40 text-xs text-center md:text-right">
              Todos los derechos de marca y contenido pertenecen a sus respectivos propietarios.
            </p>
            <div className="flex items-center gap-3">
              <Link href="/legal" className="text-white/60 hover:text-white text-xs transition-colors underline">
                Aviso Legal
              </Link>
              <span className="text-white/20 text-xs">·</span>
              <a
                href="https://derkyu.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white text-xs transition-colors"
              >
                Made by <span className="font-semibold">Derkyu</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
