import { Navbar } from '@/components/layout/navbar';

const SKELETON_GROUPS = [
  { label: 'Porteros', count: 2 },
  { label: 'Defensas', count: 6 },
  { label: 'Centrocampistas', count: 5 },
  { label: 'Delanteros', count: 4 },
];

export default function Loading() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container max-w-6xl mx-auto px-4 py-20 sm:py-24">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-white mb-3 sm:mb-4 tracking-[0.04em] leading-none">
            Plantilla
          </h1>
          <div className="h-1 w-20 bg-white mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-white/60">
            Conoce a los jugadores del Rōnin FC
          </p>
        </div>

        <div className="space-y-14">
          {SKELETON_GROUPS.map((group) => (
            <section key={group.label}>
              <div className="flex items-baseline gap-3 mb-6">
                <div className="skeleton h-7 w-44 rounded" />
                <div className="skeleton h-4 w-6 rounded" />
                <div className="flex-1 h-px bg-white/10 ml-2" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {Array.from({ length: group.count }).map((_, i) => (
                  <div
                    key={`${group.label}-${i}`}
                    className="relative bg-card border border-border h-32 sm:h-36 flex items-stretch overflow-hidden"
                  >
                    {/* Foto */}
                    <div className="skeleton w-28 sm:w-36 flex-shrink-0" />

                    {/* Dorsal */}
                    <div className="relative flex flex-col items-center justify-center px-3 sm:px-5 flex-shrink-0 gap-2">
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-px bg-white/10" />
                      <div className="skeleton h-2 w-5 rounded" />
                      <div className="skeleton h-10 sm:h-12 w-10 sm:w-12 rounded" />
                      <span className="absolute right-0 top-1/4 bottom-1/4 w-px bg-white/10" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-center px-4 sm:px-5 py-4 gap-2">
                      <div className="flex items-center gap-2">
                        <div className="skeleton h-2 w-20 rounded" />
                        <div className="skeleton h-3 w-4 rounded" />
                      </div>
                      <div className="skeleton h-5 w-40 rounded" />
                      <div className="h-px w-8 bg-white/10 mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
