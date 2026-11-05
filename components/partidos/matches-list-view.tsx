import { MatchCard } from '@/components/partidos/match-card';
import { Trophy, Clock } from 'lucide-react';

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

interface MatchesListViewProps {
  matches: Match[];
}

const MESES_NOMBRES: Record<string, string> = {
  ENE: 'Enero',
  FEB: 'Febrero',
  MAR: 'Marzo',
  ABR: 'Abril',
  MAY: 'Mayo',
  JUN: 'Junio',
  JUL: 'Julio',
  AGO: 'Agosto',
  SEP: 'Septiembre',
  OCT: 'Octubre',
  NOV: 'Noviembre',
  DIC: 'Diciembre',
};

const MESES_NUMEROS: Record<string, number> = {
  ENE: 1, FEB: 2, MAR: 3, ABR: 4, MAY: 5, JUN: 6,
  JUL: 7, AGO: 8, SEP: 9, OCT: 10, NOV: 11, DIC: 12,
};

export function MatchesListView({ matches }: MatchesListViewProps) {
  const finalizados = matches.filter((m) => m.status === 'Finalizado');
  const proximos = matches.filter((m) => m.status !== 'Finalizado');

  // Agrupar próximos por mes + año. Preferimos `startTime` (ISO fiable) y
  // caemos al parseo textual del campo `date` si el partido no tiene hora.
  const nowYear = new Date().getFullYear();
  const proximosPorMes = proximos.reduce((acc, match) => {
    let mes = 'SIN FECHA';
    let year = String(nowYear);

    if (match.startTime) {
      const d = new Date(match.startTime);
      if (!Number.isNaN(d.getTime())) {
        const monthIdx = d.getMonth(); // 0-11
        const abbr = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'][monthIdx];
        mes = abbr;
        year = String(d.getFullYear());
      }
    } else {
      const mesMatch = match.date.match(/\b(ENE|FEB|MAR|ABR|MAY|JUN|JUL|AGO|SEP|OCT|NOV|DIC)\b/i);
      const yearMatch = match.date.match(/\b(20\d{2})\b/);
      if (mesMatch) mes = mesMatch[0].toUpperCase();
      if (yearMatch) {
        year = yearMatch[0];
      } else {
        // Heurística de temporada agosto→julio: meses ene-jul pertenecen al año siguiente.
        const mesNum = MESES_NUMEROS[mes] || 0;
        const currentMonth = new Date().getMonth() + 1;
        if (mesNum >= 1 && mesNum <= 7 && currentMonth >= 8) {
          year = String(nowYear + 1);
        }
      }
    }

    const key = `${mes}-${year}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(match);
    return acc;
  }, {} as Record<string, Match[]>);

  const mesesOrdenados = Object.keys(proximosPorMes).sort((a, b) => {
    const [mesA, yearA] = a.split('-');
    const [mesB, yearB] = b.split('-');
    if (yearA !== yearB) return parseInt(yearA) - parseInt(yearB);
    return (MESES_NUMEROS[mesA] || 0) - (MESES_NUMEROS[mesB] || 0);
  });

  return (
    <div className="space-y-12">
      {finalizados.length > 0 && (
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Trophy className="w-6 h-6 sm:w-7 sm:h-7" />
            Resultados
          </h2>
          <div className="grid gap-4">
            {finalizados.map((match) => (
              <MatchCard key={match.id} match={match} variant="finished" />
            ))}
          </div>
        </section>
      )}

      {proximos.length > 0 && (
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Clock className="w-6 h-6 sm:w-7 sm:h-7" />
            Próximos Partidos
          </h2>
          <div className="space-y-10">
            {mesesOrdenados.map((mesKey) => {
              const [mes, year] = mesKey.split('-');
              const mesNombre = MESES_NOMBRES[mes] || mes;
              // Solo mostramos el año si difiere del actual, para reducir ruido.
              const titulo = year !== String(nowYear) ? `${mesNombre} ${year}` : mesNombre;
              return (
                <div key={mesKey}>
                  <h3 className="text-xl font-semibold text-white/80 mb-4 tracking-wider">
                    {titulo}
                  </h3>
                  <div className="grid gap-4">
                    {proximosPorMes[mesKey].map((match) => (
                      <MatchCard key={match.id} match={match} variant="upcoming" />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
