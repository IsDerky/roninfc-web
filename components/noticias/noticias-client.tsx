'use client';

import { NoticeCard } from '@/components/noticias/notice-card';
import { ArticleModal } from '@/components/noticias/article-modal';
import { useState } from 'react';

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

interface NoticiasClientProps {
  noticias: Noticia[];
}

export function NoticiasClient({ noticias }: NoticiasClientProps) {
  const [selectedNoticia, setSelectedNoticia] = useState<Noticia | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNoticiaClick = (noticia: Noticia) => {
    setSelectedNoticia(noticia);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedNoticia(null), 300);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {noticias.map((noticia) => (
          <NoticeCard
            key={noticia.id}
            noticia={noticia}
            onClick={() => handleNoticiaClick(noticia)}
          />
        ))}
      </div>

      <ArticleModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        noticia={selectedNoticia}
      />
    </>
  );
}
