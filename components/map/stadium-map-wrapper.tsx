'use client';

import dynamic from 'next/dynamic';

// Importar el mapa solo en el cliente
const StadiumMap = dynamic(() => import('@/components/map/stadium-map').then(mod => mod.StadiumMap), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[160px] bg-neutral-950 border border-white/10 flex items-center justify-center">
      <p className="text-white/60">Cargando mapa...</p>
    </div>
  )
});

export function StadiumMapWrapper() {
  return <StadiumMap />;
}
