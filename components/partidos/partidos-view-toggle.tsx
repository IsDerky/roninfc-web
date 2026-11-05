'use client';

import { useMemo, useState } from 'react';
import { CalendarRange, List } from 'lucide-react';
import { MatchesListView } from './matches-list-view';
import { MatchesCalendarView } from './matches-calendar-view';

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

const MONTHS_ABBR: Record<string, number> = {
  ENE: 0, FEB: 1, MAR: 2, ABR: 3, MAY: 4, JUN: 5,
  JUL: 6, AGO: 7, SEP: 8, OCT: 9, NOV: 10, DIC: 11,
};

// Deriva la temporada "YYYY/YY" a la que pertenece un partido. Una temporada
// va de agosto (mes 7) al julio siguiente. Prioriza startTime ISO y cae al
// texto de `date` si no hay hora. Si nada encaja, usa la temporada actual.
function getMatchSeason(match: { startTime?: string; date?: string }): string {
  let year: number | null = null;
  let month: number | null = null;

  if (match.startTime) {
    const d = new Date(match.startTime);
    if (!Number.isNaN(d.getTime())) {
      year = d.getFullYear();
      month = d.getMonth();
    }
  }

  if (year === null || month === null) {
    const y = match.date?.match(/\b(20\d{2})\b/);
    const m = match.date?.match(/\b(ENE|FEB|MAR|ABR|MAY|JUN|JUL|AGO|SEP|OCT|NOV|DIC)\b/i);
    if (y) year = parseInt(y[0], 10);
    if (m) month = MONTHS_ABBR[m[0].toUpperCase()];
  }

  if (year === null || month === null) {
    const now = new Date();
    year = now.getFullYear();
    month = now.getMonth();
  }

  const start = month >= 7 ? year : year - 1;
  return `${start}/${String((start + 1) % 100).padStart(2, '0')}`;
}

function currentSeason(): string {
  return getMatchSeason({ startTime: new Date().toISOString() });
}

interface PartidosViewToggleProps {
  matches: Match[];
}

export function PartidosViewToggle({ matches }: PartidosViewToggleProps) {
  // Temporadas presentes en los datos, más reciente primero.
  const seasons = useMemo(() => {
    const set = new Set<string>();
    for (const m of matches) set.add(getMatchSeason(m));
    return Array.from(set).sort().reverse();
  }, [matches]);

  const defaultSeason = useMemo(() => {
    const cur = currentSeason();
    return seasons.includes(cur) ? cur : seasons[0] ?? cur;
  }, [seasons]);

  const [season, setSeason] = useState<string>(defaultSeason);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const filtered = useMemo(
    () => matches.filter((m) => getMatchSeason(m) === season),
    [matches, season]
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
        {seasons.length > 1 && (
          <div className="flex items-center gap-1 border border-white/10 bg-card p-1">
            {seasons.map((s) => (
              <button
                key={s}
                onClick={() => setSeason(s)}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider tabular-nums transition-colors ${
                  season === s
                    ? 'bg-white text-black'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1 border border-white/10 bg-card p-1">
          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors ${
              view === 'list'
                ? 'bg-white text-black'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <List className="w-4 h-4" />
            Lista
          </button>
          <button
            onClick={() => setView('calendar')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors ${
              view === 'calendar'
                ? 'bg-white text-black'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <CalendarRange className="w-4 h-4" />
            Calendario
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <MatchesListView matches={filtered} />
      ) : (
        <MatchesCalendarView matches={filtered} />
      )}
    </div>
  );
}
