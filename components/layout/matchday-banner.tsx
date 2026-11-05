'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Radio } from 'lucide-react';
import { useDevLiveKickoff } from '@/lib/use-dev-live';

// useLayoutEffect en SSR emite warning; caemos a useEffect en el servidor.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  startTime?: string;
  status: string;
  competition: string;
}

const WINDOW_BEFORE_MS = 24 * 60 * 60 * 1000; // 24 horas
const WINDOW_LIVE_MS = 120 * 60 * 1000; // 2 horas tras kickoff

function formatCountdown(ms: number): string {
  if (ms < 60_000) {
    const s = Math.floor(ms / 1000);
    return `${s}s`;
  }
  const totalMinutes = Math.floor(ms / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
}

export function MatchdayBanner({ match }: { match: Match }) {
  const devKickoff = useDevLiveKickoff();

  const target = useMemo(() => {
    if (devKickoff !== null) return devKickoff;
    return match.startTime ? new Date(match.startTime).getTime() : null;
  }, [match.startTime, devKickoff]);

  const [now, setNow] = useState<number | null>(null);

  // Tick: solo se inicia si hay target válido.
  useEffect(() => {
    if (target === null || Number.isNaN(target)) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const { visible, isLive, remaining, minute } = useMemo(() => {
    if (target === null || now === null) {
      return { visible: false, isLive: false, remaining: 0, minute: null as number | null };
    }
    const diff = target - now;
    const liveByHint = /en\s*juego|en\s*vivo|live|directo/i.test(match.status);
    const live = liveByHint || (now >= target && now <= target + WINDOW_LIVE_MS);
    const upcoming = diff > 0 && diff <= WINDOW_BEFORE_MS;
    const min = live ? Math.min(120, Math.max(1, Math.floor((now - target) / 60_000) + 1)) : null;
    return { visible: live || upcoming, isLive: live, remaining: diff, minute: min };
  }, [target, now, match.status]);

  // Comunica al navbar (via CSS var) la altura real del banner para que se
  // empuje sin recuadres si cambiamos padding/typografía en el futuro.
  const bannerRef = useRef<HTMLDivElement | null>(null);
  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty('--banner-h');
      return;
    }
    const el = bannerRef.current;
    if (!el) return;
    const apply = () => {
      root.style.setProperty('--banner-h', `${el.offsetHeight}px`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--banner-h');
    };
  }, [visible]);

  if (!visible) return null;

  const isRoninHome = /Rōnin|Ronin/.test(match.homeTeam);
  const opponent = isRoninHome ? match.awayTeam : match.homeTeam;
  const prefix = isRoninHome ? 'vs' : '@';

  return (
    <div
      ref={bannerRef}
      role="status"
      aria-live="polite"
      className={`fixed top-0 inset-x-0 z-[60] h-9 flex items-center justify-center text-[11px] sm:text-xs font-semibold tracking-wide overflow-hidden ${
        isLive
          ? 'bg-red-600 text-white'
          : 'bg-white text-black'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between gap-3">
        {/* Izquierda: estado */}
        <div className="flex items-center gap-2 min-w-0">
          {isLive ? (
            <>
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="uppercase tracking-[0.2em] hidden sm:inline">En vivo</span>
              <span className="uppercase tracking-[0.2em] sm:hidden">Live</span>
              {minute !== null && (
                <span className="tabular-nums opacity-90">· {minute}&apos;</span>
              )}
              <span className="opacity-70 hidden sm:inline">·</span>
              <span className="truncate">
                {prefix} {opponent}
              </span>
            </>
          ) : (
            <>
              <span className="uppercase tracking-[0.2em] hidden sm:inline">Matchday</span>
              <span className="opacity-60 hidden sm:inline">·</span>
              <span>
                Faltan <span className="tabular-nums">{formatCountdown(remaining)}</span>
              </span>
              <span className="opacity-60 hidden sm:inline">·</span>
              <span className="truncate hidden sm:inline">
                {prefix} {opponent}
              </span>
            </>
          )}
        </div>

        {/* Derecha: CTA */}
        <Link
          href={isLive ? '/club/directo' : '/partidos'}
          className="group inline-flex items-center gap-1.5 whitespace-nowrap font-semibold hover:gap-2 transition-all"
        >
          {isLive ? (
            <>
              <Radio className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ver en directo</span>
              <span className="sm:hidden">Directo</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Ver partido</span>
              <span className="sm:hidden">Detalles</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Link>
      </div>
    </div>
  );
}
