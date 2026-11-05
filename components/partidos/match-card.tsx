'use client';

import { useEffect, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

interface MatchCardProps {
  match: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    homeScore: string;
    awayScore: string;
    date: string;
    time: string;
    competition: string;
    status: string;
    homeLogo?: string;
    awayLogo?: string;
    startTime?: string;
  };
  variant?: 'upcoming' | 'finished';
}

// Ventana en la que un partido se considera "en juego": desde el kickoff
// hasta 120 minutos después (incluye descanso y posible prórroga).
const LIVE_WINDOW_MS = 120 * 60 * 1000;

function useLiveMinute(startTime?: string, statusHint?: string): { isLive: boolean; minute: number | null } {
  const target = startTime ? new Date(startTime).getTime() : NaN;
  const computeIsLive = () => {
    if (statusHint && /en\s*juego|en\s*vivo|live|directo/i.test(statusHint)) {
      return true;
    }
    if (Number.isNaN(target)) return false;
    const now = Date.now();
    return now >= target && now <= target + LIVE_WINDOW_MS;
  };

  const computeMinute = () => {
    if (Number.isNaN(target)) return null;
    const ms = Date.now() - target;
    if (ms < 0) return null;
    return Math.min(120, Math.max(1, Math.floor(ms / 60_000) + 1));
  };

  const [isLive, setIsLive] = useState(false);
  const [minute, setMinute] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      setIsLive(computeIsLive());
      setMinute(computeMinute());
    };
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startTime, statusHint]);

  return { isLive, minute };
}

export function MatchCard({ match, variant = 'finished' }: MatchCardProps) {
  const { isLive, minute } = useLiveMinute(match.startTime, match.status);
  const isUpcoming = !isLive && variant === 'upcoming';

  // Detectar si Rōnin FC es local
  const isRoninHome = match.homeTeam.includes('Rōnin') || match.homeTeam.includes('Ronin');

  const wrapperClass = isLive
    ? 'group bg-card border-2 border-red-500/60 hover:border-red-500 shadow-[0_0_24px_rgba(239,68,68,0.15)] transition-all duration-300 p-4 sm:p-6 relative overflow-hidden'
    : 'group bg-card border border-border hover:border-white/40 transition-all duration-300 p-4 sm:p-6 relative overflow-hidden';

  return (
    <div className={wrapperClass}>
      {/* Gradiente para equipo local */}
      {isRoninHome && (
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />
      )}
      {!isRoninHome && (
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
      )}

      {/* Badge en vivo (esquina superior derecha en desktop) */}
      {isLive && (
        <div className="hidden md:flex absolute top-3 right-3 items-center gap-1.5 bg-red-500/15 border border-red-500/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-red-400 z-20">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
          En vivo {minute !== null && <span className="tabular-nums">· {minute}&apos;</span>}
        </div>
      )}

      <div className="flex flex-col gap-4 relative z-10">
        {/* Teams and Score - Diseño vertical en móvil */}
        <div className="flex-1">
          {/* Mobile Layout */}
          <div className="md:hidden">
            {/* Home Team */}
            <div className="flex items-center justify-between gap-3 pb-2">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {match.homeLogo && (
                  <img
                    src={match.homeLogo}
                    alt={match.homeTeam}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 flex-shrink-0 object-contain"
                  />
                )}
                <span className={`text-base font-semibold truncate ${isUpcoming ? 'text-white' : 'text-white/80'}`}>
                  {match.homeTeam}
                </span>
              </div>
              {!isUpcoming && (
                <span className="text-2xl font-bold text-white tabular-nums flex-shrink-0">
                  {match.homeScore}
                </span>
              )}
            </div>

            {/* VS o Separator */}
            {isUpcoming ? (
              <div className="text-center py-1">
                <div className="text-lg font-bold text-white/40">VS</div>
              </div>
            ) : (
              <div className="border-t border-white/10 my-2"></div>
            )}

            {/* Away Team */}
            <div className="flex items-center justify-between gap-3 pt-2">
              {!isUpcoming && (
                <span className="text-2xl font-bold text-white tabular-nums flex-shrink-0">
                  {match.awayScore}
                </span>
              )}
              <div className="flex items-center gap-3 flex-1 min-w-0 justify-end">
                <span className={`text-base font-semibold truncate ${isUpcoming ? 'text-white' : 'text-white/80'}`}>
                  {match.awayTeam}
                </span>
                {match.awayLogo && (
                  <img
                    src={match.awayLogo}
                    alt={match.awayTeam}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 flex-shrink-0 object-contain"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 items-center">
            {/* Home Team */}
            <div className="flex items-center justify-end gap-3 lg:gap-4 min-w-0">
              {match.homeLogo && (
                <img
                  src={match.homeLogo}
                  alt={match.homeTeam}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 lg:w-12 lg:h-12 flex-shrink-0 object-contain"
                />
              )}
              <span className={`text-base lg:text-lg font-semibold text-right truncate ${isUpcoming ? 'text-white' : 'text-white/80'}`}>
                {match.homeTeam}
              </span>
            </div>

            {/* Score/VS con info en el centro */}
            <div className="text-center px-4 lg:px-6 flex-shrink-0">
              <div className="flex flex-col items-center gap-1">
                <div className="text-sm font-bold text-white/60 uppercase tracking-wide">
                  {match.date}
                </div>
                {isLive ? (
                  <>
                    <div className="text-2xl lg:text-3xl font-bold text-white tabular-nums">
                      {match.homeScore} - {match.awayScore}
                    </div>
                    <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mt-0.5">
                      {minute !== null ? `Minuto ${minute}'` : 'En juego'}
                    </div>
                  </>
                ) : isUpcoming ? (
                  <>
                    <div className="text-2xl font-bold text-white">
                      {match.time || 'Por confirmar'}
                    </div>
                    <div className="text-xs font-semibold text-white/50 uppercase tracking-wider mt-0.5">
                      {match.status}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-2xl lg:text-3xl font-bold text-white tabular-nums">
                      {match.homeScore} - {match.awayScore}
                    </div>
                    <div className="text-xs font-semibold text-white/50 uppercase tracking-wider mt-0.5">
                      {match.time || 'Hora por definir'}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Away Team */}
            <div className="flex items-center gap-3 lg:gap-4 min-w-0">
              <span className={`text-base lg:text-lg font-semibold truncate ${isUpcoming ? 'text-white' : 'text-white/80'}`}>
                {match.awayTeam}
              </span>
              {match.awayLogo && (
                <img
                  src={match.awayLogo}
                  alt={match.awayTeam}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 lg:w-12 lg:h-12 flex-shrink-0 object-contain"
                />
              )}
            </div>
          </div>
        </div>

        {/* Match Info - Solo visible en móvil */}
        <div className="flex md:hidden flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">{match.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">
                {match.time ? match.time : 'Hora por definir'}
              </span>
            </div>
          </div>
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold whitespace-nowrap bg-red-500/15 border border-red-500/50 text-red-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
              </span>
              En vivo{minute !== null ? ` · ${minute}'` : ''}
            </span>
          ) : (
            <span
              className={`px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold whitespace-nowrap ${
                isUpcoming
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 border border-white/10'
              }`}
            >
              {match.status}
            </span>
          )}
        </div>

      </div>
    </div>
  );
}
