import { Navbar } from '@/components/layout/navbar';

const ROWS = Array.from({ length: 14 }, (_, i) => i);

export default function Loading() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Clasificación
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Tercera Catalana — Temporada 2026/27
          </p>
        </div>

        {/* Desktop: table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/20">
                {['Pos', 'Equipo', 'Pts', 'PJ', 'G', 'E', 'P', 'GF', 'GC', 'Dif'].map((h, idx) => (
                  <th
                    key={h}
                    className={`py-4 ${idx === 1 ? 'text-left px-4' : 'text-center px-2'} text-white/60 text-sm font-semibold`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((i) => (
                <tr key={i} className="border-b border-white/10">
                  <td className="py-4 px-2">
                    <div className="skeleton h-5 w-6 rounded mx-auto" />
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="skeleton w-8 h-8 rounded" />
                      <div className="skeleton h-4 w-44 rounded" />
                    </div>
                  </td>
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} className="text-center py-4 px-2">
                      <div className="skeleton h-4 w-8 rounded mx-auto" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Móvil/tablet: cards */}
        <div className="lg:hidden space-y-3">
          {ROWS.slice(0, 10).map((i) => (
            <div key={i} className="border border-border bg-card p-4">
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/10">
                <div className="skeleton h-7 w-8 rounded" />
                <div className="skeleton w-10 h-10 rounded flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-32 rounded" />
                  <div className="skeleton h-3 w-20 rounded" />
                </div>
                <div className="skeleton h-7 w-10 rounded" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[0, 1, 2].map((c) => (
                  <div key={c} className="space-y-2">
                    <div className="skeleton h-6 w-8 rounded mx-auto" />
                    <div className="skeleton h-2 w-12 rounded mx-auto" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
