'use client';

import { useEffect, useRef, useState } from 'react';

const MAX_VISIBLE = 3;

export function TikTokFeed() {
  const [isVisible, setIsVisible] = useState(false);
  const [ids, setIds] = useState<string[] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Lazy-mount al entrar en viewport para no cargar los iframes de TikTok
  // antes de tiempo (pesan mucho y hacen scroll-jank en el hero).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Cuando la sección se hace visible, pedimos los IDs a la API (que hace
  // scrape con cache 6h + fallback interno). Así el componente sigue siendo
  // client-only sin necesidad de pasar props desde el server.
  useEffect(() => {
    if (!isVisible || ids !== null) return;
    let cancelled = false;
    fetch('/api/tiktoks')
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        const list: string[] = Array.isArray(json?.data) ? json.data : [];
        setIds(list.slice(0, MAX_VISIBLE));
      })
      .catch(() => {
        if (!cancelled) setIds([]);
      });
    return () => {
      cancelled = true;
    };
  }, [isVisible, ids]);

  const showSkeleton = !isVisible || ids === null;

  return (
    <div ref={sectionRef}>
      {showSkeleton ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-neutral-950 border border-white/10 overflow-hidden rounded-none h-[600px] relative"
            >
              <div className="absolute inset-0 animate-pulse">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10" />
                  <div className="flex-1">
                    <div className="h-3 bg-white/10 rounded w-24 mb-2" />
                    <div className="h-2 bg-white/10 rounded w-16" />
                  </div>
                </div>
                <div className="mx-4 h-[440px] bg-white/10 rounded" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-white/10 rounded w-3/4" />
                  <div className="flex gap-4">
                    <div className="h-3 bg-white/10 rounded w-12" />
                    <div className="h-3 bg-white/10 rounded w-12" />
                    <div className="h-3 bg-white/10 rounded w-12" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : ids.length === 0 ? (
        <div className="text-center text-white/50 py-16 bg-neutral-950 border border-white/10">
          No se pudieron cargar los últimos vídeos de TikTok.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ids.map((videoId, index) => (
            <div
              key={videoId}
              className="bg-neutral-950 border border-white/10 overflow-hidden rounded-none"
            >
              <iframe
                width="100%"
                height="600"
                src={`https://www.tiktok.com/player/v1/${videoId}?autoplay=0`}
                title={`TikTok video ${index + 1}`}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-[600px]"
                style={{ border: 'none' }}
              />
            </div>
          ))}
        </div>
      )}

      {isVisible && ids && ids.length > 0 && (
        <div className="text-center mt-12">
          <a
            href="https://www.tiktok.com/@roninfutbolclub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-transparent text-white font-semibold rounded-none hover:bg-white hover:text-black transition-all duration-300 border-2 border-white"
          >
            Ver cuenta de TikTok
          </a>
        </div>
      )}
    </div>
  );
}
