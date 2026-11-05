'use client';

import { useEffect, useState } from 'react';

/**
 * Hook de preview: si la URL incluye `?devLive=1`, devuelve un "kickoff
 * sintético" 30 minutos en el pasado para forzar el modo en vivo en banner,
 * countdown y match cards. Útil para ver la página con un partido en directo
 * sin esperar a que llegue uno real.
 *
 * Devuelve un timestamp fijo por sesión (no se recalcula cada render), así
 * el minuto del partido cuenta hacia arriba de forma natural.
 */
export function useDevLiveKickoff(): number | null {
  const [kickoff, setKickoff] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('devLive') === '1') {
      setKickoff(Date.now() - 30 * 60_000);
    }
  }, []);

  return kickoff;
}
