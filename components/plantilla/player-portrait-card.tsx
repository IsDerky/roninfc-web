import { upgradePlayerPhoto } from '@/lib/utils';

export interface PlayerCardData {
  number: string;
  name: string;
  position: string;
  photo?: string;
  nationality?: string;
  url?: string;
}

interface PlayerPortraitCardProps {
  player: PlayerCardData;
}

export function PlayerPortraitCard({ player }: PlayerPortraitCardProps) {
  const photo = upgradePlayerPhoto(player.photo, 400);

  return (
    <div
      className="group relative bg-card border border-border hover:border-white/40 transition-all duration-300 h-32 sm:h-36 flex items-stretch overflow-hidden text-left w-full"
    >
      {/* Foto: lateral izquierdo, sin marco redondo. Mask gradient para que
          los bordes (y el fondo blanco de BeSoccer) se fundan con la card,
          y drop-shadow para dar profundidad. */}
      <div className="relative w-28 sm:w-36 flex-shrink-0 overflow-hidden">
        {photo ? (
          <img
            src={photo}
            alt={player.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top
                       transition-transform duration-500 group-hover:scale-105"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 100% at 35% 40%, black 50%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 80% 100% at 35% 40%, black 50%, transparent 100%)',
              filter:
                'drop-shadow(0 6px 12px rgba(0,0,0,0.6)) drop-shadow(0 0 1px rgba(0,0,0,0.4))',
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/15 text-4xl font-bold">?</span>
          </div>
        )}
      </div>

      {/* Dorsal — tipografía display, gran tamaño, con guía vertical */}
      <div className="relative flex items-center justify-center px-3 sm:px-5 flex-shrink-0">
        {/* Línea guía vertical izquierda */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/4 bottom-1/4 w-px bg-white/10 group-hover:bg-white/25 transition-colors"
        />
        <div className="flex flex-col items-center leading-none">
          <span className="text-[8px] sm:text-[9px] text-white/30 uppercase tracking-[0.25em] mb-1">
            N°
          </span>
          <span
            className="text-5xl sm:text-6xl font-bold tabular-nums tracking-tighter
                       text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40
                       group-hover:from-white group-hover:to-white/70 transition-all"
          >
            {player.number || '–'}
          </span>
        </div>
        {/* Línea guía vertical derecha */}
        <span
          aria-hidden="true"
          className="absolute right-0 top-1/4 bottom-1/4 w-px bg-white/10 group-hover:bg-white/25 transition-colors"
        />
      </div>

      {/* Info derecha */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-5 py-4 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.25em] truncate">
            {player.position || '—'}
          </span>
          {player.nationality && (
            <img
              src={`https://cdn.resfu.com/media/img/flags/st3/large/${player.nationality}.png?size=30x`}
              alt={player.nationality}
              loading="lazy"
              decoding="async"
              className="w-4 h-3 object-cover ring-1 ring-white/15 flex-shrink-0"
            />
          )}
        </div>
        <h3 className="text-base sm:text-lg font-semibold text-white leading-tight tracking-tight truncate">
          {player.name}
        </h3>
        <div className="mt-2 h-px w-8 bg-white/15 group-hover:w-12 group-hover:bg-white/40 transition-all duration-300" />
      </div>
    </div>
  );
}
