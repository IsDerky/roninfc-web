import { Navbar } from '@/components/layout/navbar';
import { CalendarDays, Clock, Trophy } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Partidos
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Calendario completo de la temporada
          </p>
        </div>

        {/* Hero next match skeleton */}
        <div className="relative max-w-4xl mx-auto border border-white/15 bg-black/40 overflow-hidden mb-14">
          <div className="p-5 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-[0.25em] text-[10px] sm:text-xs">
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Próximo partido</span>
              </div>
              <div className="skeleton h-3 w-24 rounded" />
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] gap-3 sm:gap-6 items-center mb-8">
              <div className="flex flex-col items-center gap-3">
                <div className="skeleton w-14 h-14 sm:w-20 sm:h-20 rounded" />
                <div className="skeleton h-3 w-24 rounded" />
              </div>
              <div className="text-xl sm:text-3xl font-bold text-white/30 tracking-wider">VS</div>
              <div className="flex flex-col items-center gap-3">
                <div className="skeleton w-14 h-14 sm:w-20 sm:h-20 rounded" />
                <div className="skeleton h-3 w-24 rounded" />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
              {['Días', 'Horas', 'Min', 'Seg'].map((label) => (
                <div
                  key={label}
                  className="border border-white/10 bg-white/5 px-2 py-3 sm:py-4"
                >
                  <div className="skeleton h-7 sm:h-9 w-12 mx-auto rounded" />
                  <div className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-wider mt-2 text-center">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="skeleton h-3 w-48 rounded" />
              <div className="skeleton h-3 w-32 rounded" />
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {/* Resultados Section Skeleton */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 sm:w-7 sm:h-7" />
              Resultados
            </h2>
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <MatchCardSkeleton key={`result-${i}`} />
              ))}
            </div>
          </section>

          {/* Próximos Partidos Section Skeleton */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Clock className="w-6 h-6 sm:w-7 sm:h-7" />
              Próximos Partidos
            </h2>
            <div className="space-y-10">
              {[1, 2].map((monthIndex) => (
                <div key={`month-${monthIndex}`}>
                  <div className="skeleton h-6 w-32 rounded mb-4" />
                  <div className="grid gap-4">
                    {[1, 2, 3].map((i) => (
                      <MatchCardSkeleton key={`upcoming-${monthIndex}-${i}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function MatchCardSkeleton() {
  return (
    <div className="relative bg-card border border-border p-4 sm:p-6">
      <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-6 items-center">
        <div className="flex items-center justify-end gap-4">
          <div className="skeleton h-5 w-32 rounded" />
          <div className="skeleton w-12 h-12 rounded" />
        </div>
        <div className="text-center px-4 space-y-2">
          <div className="skeleton h-3 w-20 rounded mx-auto" />
          <div className="skeleton h-7 w-16 rounded mx-auto" />
          <div className="skeleton h-3 w-16 rounded mx-auto" />
        </div>
        <div className="flex items-center gap-4">
          <div className="skeleton w-12 h-12 rounded" />
          <div className="skeleton h-5 w-32 rounded" />
        </div>
      </div>
      {/* Mobile */}
      <div className="md:hidden space-y-3">
        <div className="flex items-center gap-3">
          <div className="skeleton w-10 h-10 rounded" />
          <div className="skeleton h-4 flex-1 rounded" />
          <div className="skeleton h-6 w-6 rounded" />
        </div>
        <div className="border-t border-white/10" />
        <div className="flex items-center gap-3">
          <div className="skeleton h-6 w-6 rounded" />
          <div className="skeleton h-4 flex-1 rounded" />
          <div className="skeleton w-10 h-10 rounded" />
        </div>
        <div className="flex justify-between pt-3 border-t border-white/10">
          <div className="skeleton h-3 w-24 rounded" />
          <div className="skeleton h-5 w-20 rounded" />
        </div>
      </div>
    </div>
  );
}
