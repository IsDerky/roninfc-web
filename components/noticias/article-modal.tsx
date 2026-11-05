'use client';

import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  noticia: {
    titulo: string;
    imagen?: string;
    contenido?: string;
    fuente: string;
    fecha: string;
    url?: string;
  } | null;
}

export function ArticleModal({ isOpen, onClose, noticia }: ArticleModalProps) {
  const [contenido, setContenido] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    async function fetchArticleContent() {
      if (!noticia?.url || noticia.contenido) {
        setContenido(noticia?.contenido || '');
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`/api/noticia?url=${encodeURIComponent(noticia.url)}`);
        const data = await response.json();

        if (data.success) {
          setContenido(data.contenido);
        } else {
          setContenido('<p class="text-white/60">No se pudo cargar el contenido del artículo.</p>');
        }
      } catch (error) {
        console.error('Error cargando artículo:', error);
        setContenido('<p class="text-white/60">Error al cargar el contenido.</p>');
      } finally {
        setLoading(false);
      }
    }

    if (isOpen && noticia) {
      fetchArticleContent();
    }
  }, [isOpen, noticia]);

  if (!isOpen || !noticia) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-black border border-white/20 m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header del modal */}
        <div className="sticky top-0 z-10 bg-black border-b border-white/20 p-4 flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
              {noticia.fuente}
            </span>
            <span className="text-xs text-white/40 ml-3">
              {noticia.fecha}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Imagen destacada */}
        {noticia.imagen && (
          <div className="w-full h-64 md:h-96 bg-white/5 overflow-hidden">
            <img
              src={noticia.imagen}
              alt={noticia.titulo}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Contenido del artículo */}
        <div className="p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {noticia.titulo}
          </h1>

          {/* Separador */}
          <div className="w-16 h-1 bg-white mb-8" />

          {loading ? (
            <div className="space-y-6 animate-pulse">
              {/* Skeleton para párrafos */}
              <div className="space-y-4">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-5/6" />
              </div>

              <div className="space-y-4">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-4/5" />
              </div>

              {/* Skeleton para subtítulo */}
              <div className="h-7 bg-white/10 rounded w-3/4 mt-8" />

              <div className="space-y-4">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-3/4" />
              </div>

              <div className="space-y-4">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-2/3" />
              </div>

              {/* Skeleton para subtítulo */}
              <div className="h-7 bg-white/10 rounded w-2/3 mt-8" />

              <div className="space-y-4">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-5/6" />
              </div>
            </div>
          ) : contenido ? (
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: contenido }}
              style={{
                color: 'rgba(255, 255, 255, 0.8)'
              }}
            />
          ) : (
            <p className="text-white/60">
              Contenido no disponible. Por favor, visita el enlace original para leer el artículo completo.
            </p>
          )}
        </div>
      </div>

      <style jsx global>{`
        .prose h2 {
          color: white;
          font-size: 1.75rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .prose h3 {
          color: white;
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .prose p {
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.8;
          margin-bottom: 1rem;
        }
        .prose ul, .prose ol {
          color: rgba(255, 255, 255, 0.7);
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-bottom: 0.5rem;
        }
        .prose strong {
          color: white;
          font-weight: 600;
        }
        .article-content {
          color: rgba(255, 255, 255, 0.8);
        }
      `}</style>
    </div>
  );
}
