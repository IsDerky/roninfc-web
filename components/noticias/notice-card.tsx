'use client';

import { Calendar } from 'lucide-react';

interface NoticeCardProps {
  noticia: {
    id: string;
    titulo: string;
    resumen: string;
    imagen?: string;
    fecha: string;
    url: string;
    fuente: string;
    contenido?: string;
  };
  onClick: () => void;
}

export function NoticeCard({ noticia, onClick }: NoticeCardProps) {
  return (
    <button
      onClick={onClick}
      className="group bg-card border border-border hover:border-white/40 transition-all duration-300 overflow-hidden block text-left w-full"
    >
      {/* Imagen */}
      {noticia.imagen && (
        <div className="relative w-full h-48 bg-white/5 overflow-hidden">
          <img
            src={noticia.imagen}
            alt={noticia.titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Contenido */}
      <div className="p-6">
        {/* Fuente y Fecha */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
            {noticia.fuente}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <Calendar className="w-3.5 h-3.5" />
            <span>{noticia.fecha}</span>
          </div>
        </div>

        {/* Título */}
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white/90 transition-colors line-clamp-2">
          {noticia.titulo}
        </h3>

        {/* Resumen */}
        <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">
          {noticia.resumen}
        </p>

        {/* Leer más */}
        <div className="flex items-center gap-2 text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
          <span>Leer más</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </button>
  );
}