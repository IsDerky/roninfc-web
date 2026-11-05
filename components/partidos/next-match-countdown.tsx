'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, History, MapPin, Radio } from 'lucide-react';
import { useDevLiveKickoff } from '@/lib/use-dev-live';

interface Match {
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
}

interface NextMatchCountdownProps {
  match: Match;
  /** 'compact' (home hero) | 'full' (/partidos hero con más contexto) */
  variant?: 'compact' | 'full';
  /** Último enfrentamiento contra el mismo rival, ya finalizado. */
  previousMeeting?: Match;
}

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  live: boolean;
  finished: boolean;
}

function diff(target: number): Remaining {
  const now = Date.now();
  const ms = target - now;

  if (ms <= -2 * 60 * 60 * 1000) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, live: false, finished: true };
  }
  if (ms <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, live: true, finished: false };
  }

  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const seconds = Math.floor((ms / 1000) % 60);

  return { days, hours, minutes, seconds, live: false, finished: false };
}

export function NextMatchCountdown({
  match,
  variant = 'compact',
  previousMeeting,
}: NextMatchCountdownProps) {
  const devKickoff = useDevLiveKickoff();
  const target =
    devKickoff !== null
      ? devKickoff
      : match.startTime
      ? new Date(match.startTime).getTime()
      : null;
  const hasValidTarget = target !== null && !Number.isNaN(target);
  const isFull = variant === 'full';

  const [remaining, setRemaining] = useState<Remaining | null>(
    hasValidTarget ? diff(target!) : null
  );

  useEffect(() => {
    if (!hasValidTarget) return;
    setRemaining(diff(target!));
    const id = setInterval(() => setRemaining(diff(target!)), 1000);
    return () => clearInterval(id);
  }, [target, hasValidTarget]);

  const isRoninHome = match.homeTeam.includes('Rōnin') || match.homeTeam.includes('Ronin');

  return (
    <div
      className={`relative ${
        isFull ? 'max-w-5xl' : 'max-w-4xl'
      } mx-auto border border-white/20 bg-black/40 backdrop-blur-sm overflow-hidden`}
    >
      {/* Kanji watermark */}
      <span
        aria-hidden="true"
        lang="ja"
        className="pointer-events-none select-none absolute -right-4 -bottom-12 text-[12rem] sm:text-[16rem] leading-none text-white/[0.04] font-bold"
        style={{ fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif' }}
      >
        試合
      </span>

      <div className="relative z-10 p-5 sm:p-8">
        {/* Etiqueta superior */}
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <div className="flex items-center gap-2 text-white/50 uppercase tracking-[0.25em] text-[10px] sm:text-xs">
            {remaining?.live ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>
                <span className="text-red-500 font-semibold">En juego</span>
              </>
            ) : (
              <>
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Próximo partido</span>
              </>
            )}
          </div>
          <div className="text-white/40 text-[10px] sm:text-xs uppercase tracking-wider">
            {match.competition}
          </div>
        </div>

        {/* Equipos */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-3 sm:gap-6 items-center mb-6 sm:mb-8">
          {/* Local */}
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3">
            {match.homeLogo && (
              <img
                src={match.homeLogo}
                alt={match.homeTeam}
                loading="lazy"
                decoding="async"
                className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
              />
            )}
            <span
              className={`text-xs sm:text-base font-semibold leading-tight ${
                isRoninHome ? 'text-white' : 'text-white/70'
              }`}
            >
              {match.homeTeam}
            </span>
          </div>

          {/* VS / hora */}
          <div className="flex flex-col items-center px-1 sm:px-4">
            <div className="text-xl sm:text-3xl font-bold text-white/40 tracking-wider">VS</div>
            {match.time && (
              <div className="text-xs sm:text-sm text-white/60 mt-1 tabular-nums">{match.time}</div>
            )}
          </div>

          {/* Visitante */}
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3">
            {match.awayLogo && (
              <img
                src={match.awayLogo}
                alt={match.awayTeam}
                loading="lazy"
                decoding="async"
                className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
              />
            )}
            <span
              className={`text-xs sm:text-base font-semibold leading-tight ${
                !isRoninHome ? 'text-white' : 'text-white/70'
              }`}
            >
              {match.awayTeam}
            </span>
          </div>
        </div>

        {/* Countdown o info */}
        {remaining && !remaining.live && !remaining.finished ? (
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
            {[
              { v: remaining.days, label: 'Días' },
              { v: remaining.hours, label: 'Horas' },
              { v: remaining.minutes, label: 'Min' },
              { v: remaining.seconds, label: 'Seg' }
            ].map((unit) => (
              <div
                key={unit.label}
                className="border border-white/15 bg-neutral-950 px-2 py-3 sm:py-4 text-center"
              >
                <div className="text-2xl sm:text-4xl font-bold text-white tabular-nums leading-none">
                  {String(unit.v).padStart(2, '0')}
                </div>
                <div className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-wider mt-1 sm:mt-2">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mb-6 border border-white/15 bg-neutral-950 py-4 text-center">
            <div className="text-sm sm:text-base text-white/80">
              {remaining?.live
                ? 'El partido está en juego'
                : match.date
                ? `${match.date}${match.time ? ` · ${match.time}` : ''}`
                : 'Fecha por confirmar'}
            </div>
          </div>
        )}

        {/* Pie con ubicación + CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/50 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {isRoninHome ? 'Campo Municipal 25 de Septiembre · Rubí' : 'A domicilio'}
            </span>
          </div>
          {isFull ? (
            <Link
              href="/club/directo"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 border border-red-500/40 text-red-400 text-xs font-semibold hover:bg-red-500/10 transition-colors"
            >
              <Radio className="w-3.5 h-3.5" />
              Ver en directo
            </Link>
          ) : (
            <Link
              href="/partidos"
              className="group inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold tracking-wide hover:gap-2.5 transition-all"
            >
              Ver todos los partidos
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        {/* Último enfrentamiento (solo en variant full y si existe) */}
        {isFull && previousMeeting && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 text-white/40 uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4">
              <History className="w-3.5 h-3.5" />
              <span>Último enfrentamiento</span>
            </div>
            <div className="flex items-center justify-between gap-4 border border-white/10 bg-black/40 px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                {previousMeeting.homeLogo && (
                  <img
                    src={previousMeeting.homeLogo}
                    alt={previousMeeting.homeTeam}
                    loading="lazy"
                    decoding="async"
                    className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 object-contain"
                  />
                )}
                <span className="text-white/70 text-xs sm:text-sm truncate">
                  {previousMeeting.homeTeam}
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <span className="text-lg sm:text-2xl font-bold text-white tabular-nums">
                  {previousMeeting.homeScore} - {previousMeeting.awayScore}
                </span>
                <span className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">
                  {previousMeeting.date}
                </span>
              </div>
              <div className="flex items-center gap-3 justify-end min-w-0">
                <span className="text-white/70 text-xs sm:text-sm truncate text-right">
                  {previousMeeting.awayTeam}
                </span>
                {previousMeeting.awayLogo && (
                  <img
                    src={previousMeeting.awayLogo}
                    alt={previousMeeting.awayTeam}
                    loading="lazy"
                    decoding="async"
                    className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
