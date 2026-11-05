'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

interface MatchesCalendarViewProps {
  matches: Match[];
}

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function ymd(d: Date) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** Construye un grid de 6 filas x 7 columnas (lunes-domingo) para el mes dado. */
function monthGrid(year: number, month: number): Date[] {
  const first = new Date(year, month, 1);
  // 0=Dom; convertimos a lunes=0.
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  const days: Date[] = [];
  for (let i = 0; i < 42; i++) {
    days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  }
  return days;
}

function statusColor(m: Match): string {
  if (m.status === 'Finalizado') return 'bg-white/60';
  // Heurística "en juego": si hay startTime y now ∈ [start, start+2h]
  if (m.startTime) {
    const t = new Date(m.startTime).getTime();
    const now = Date.now();
    if (now >= t && now <= t + 120 * 60_000) return 'bg-red-500';
  }
  return 'bg-emerald-500';
}

export function MatchesCalendarView({ matches }: MatchesCalendarViewProps) {
  // Mapa día → partidos
  const byDay = useMemo(() => {
    const m = new Map<string, Match[]>();
    for (const match of matches) {
      if (!match.startTime) continue;
      const d = new Date(match.startTime);
      if (Number.isNaN(d.getTime())) continue;
      const key = ymd(d);
      if (!m.has(key)) m.set(key, []);
      m.get(key)!.push(match);
    }
    return m;
  }, [matches]);

  // Mes inicial: el del próximo partido, o el actual.
  const initialMonth = useMemo(() => {
    const upcoming = matches
      .filter((x) => x.status !== 'Finalizado' && x.startTime)
      .map((x) => new Date(x.startTime!))
      .filter((d) => !Number.isNaN(d.getTime()))
      .sort((a, b) => a.getTime() - b.getTime());
    return startOfMonth(upcoming[0] ?? new Date());
  }, [matches]);

  const [cursor, setCursor] = useState(initialMonth);
  const [selected, setSelected] = useState<Date | null>(null);

  const grid = useMemo(
    () => monthGrid(cursor.getFullYear(), cursor.getMonth()),
    [cursor]
  );

  const today = new Date();
  const selectedMatches = selected ? byDay.get(ymd(selected)) ?? [] : [];

  return (
    <div>
      <div className="max-w-md mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border border-white/10 bg-card px-3 py-2">
        <button
          onClick={() => setCursor((c) => addMonths(c, -1))}
          className="p-1 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Mes anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="font-display text-lg sm:text-xl text-white tracking-[0.05em]">
          {MONTH_NAMES[cursor.getMonth()]}{' '}
          <span className="text-white/40">{cursor.getFullYear()}</span>
        </div>
        <button
          onClick={() => setCursor((c) => addMonths(c, 1))}
          className="p-1 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Mes siguiente"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 gap-0.5">
        {WEEKDAYS.map((w) => (
          <div
            key={w}
            className="text-center text-[9px] text-white/40 uppercase tracking-[0.15em] py-0.5"
          >
            {w}
          </div>
        ))}
      </div>

      {/* Grid de días */}
      <div className="grid grid-cols-7 gap-0.5">
        {grid.map((day) => {
          const dayMatches = byDay.get(ymd(day)) ?? [];
          const outsideMonth = day.getMonth() !== cursor.getMonth();
          const isToday = sameDay(day, today);
          const isSelected = selected && sameDay(day, selected);
          const hasMatch = dayMatches.length > 0;

          return (
            <button
              key={day.toISOString()}
              onClick={() => setSelected(hasMatch ? day : null)}
              disabled={!hasMatch}
              className={`relative h-9 sm:h-10 border text-center transition-all duration-200 ${
                outsideMonth ? 'border-white/5 text-white/20' : 'border-white/10 text-white/70'
              } ${
                hasMatch
                  ? 'hover:border-white/40 cursor-pointer bg-white/[0.03]'
                  : 'cursor-default'
              } ${isSelected ? 'border-white/60 bg-white/10' : ''} ${
                isToday ? 'ring-1 ring-inset ring-white/40' : ''
              }`}
            >
              <div className="text-[11px] font-semibold tabular-nums leading-none pt-1.5">
                {day.getDate()}
              </div>
              {hasMatch && (
                <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-0.5">
                  {dayMatches.slice(0, 3).map((m) => (
                    <span
                      key={m.id}
                      className={`block w-1 h-1 rounded-full ${statusColor(m)}`}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Leyenda */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-white/50">
        <div className="flex items-center gap-1.5">
          <span className="block w-1.5 h-1.5 rounded-full bg-emerald-500" /> Próximo
        </div>
        <div className="flex items-center gap-1.5">
          <span className="block w-1.5 h-1.5 rounded-full bg-red-500" /> En juego
        </div>
        <div className="flex items-center gap-1.5">
          <span className="block w-1.5 h-1.5 rounded-full bg-white/60" /> Finalizado
        </div>
      </div>
      </div>

      {/* Panel del día seleccionado (fuera del max-w-md para mantener ancho) */}
      {selected && selectedMatches.length > 0 && (
        <div className="border border-white/15 bg-card p-4 sm:p-6 mt-6">
          <div className="text-white/40 text-xs uppercase tracking-[0.25em] mb-3">
            {selected.toLocaleDateString('es-ES', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </div>
          <div className="space-y-3">
            {selectedMatches.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 border border-white/10 px-3 py-2.5"
              >
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  {m.homeLogo && (
                    <img
                      src={m.homeLogo}
                      alt={m.homeTeam}
                      loading="lazy"
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain flex-shrink-0"
                    />
                  )}
                  <span className="text-white text-sm truncate">{m.homeTeam}</span>
                </div>
                <div className="text-center px-2 flex-shrink-0">
                  {m.status === 'Finalizado' ? (
                    <span className="text-white font-bold tabular-nums">
                      {m.homeScore} - {m.awayScore}
                    </span>
                  ) : (
                    <span className="text-white/60 text-xs tabular-nums">
                      {m.time || 'Por confirmar'}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 justify-end">
                  <span className="text-white text-sm truncate text-right">
                    {m.awayTeam}
                  </span>
                  {m.awayLogo && (
                    <img
                      src={m.awayLogo}
                      alt={m.awayTeam}
                      loading="lazy"
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain flex-shrink-0"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
