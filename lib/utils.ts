import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Convierte un escudo JPG de cdn.resfu.com (ruta /img_data/escudos/medium/{id}.jpg)
// a su variante PNG transparente publicada en /img_data/equipos/{id}.png,
// evitando el fondo blanco que se ve al renderizar sobre fondos oscuros.
export function toTransparentLogo(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (!url.includes('cdn.resfu.com')) return url;
  return url
    .replace(/\/img_data\/escudos\/[^/]+\//i, '/img_data/equipos/')
    .replace(/\.jpg(\?|$)/i, '.png$1');
}

// Sube la resolución de una foto de jugador alojada en cdn.resfu.com.
// BeSoccer suele devolver thumbnails (size=120x, /medium/). El CDN acepta el
// parámetro `size=NNNNx` para redimensionar al vuelo, así que reescribimos la
// URL para pedir una versión más grande sin lossy.
export function upgradePlayerPhoto(
  url?: string | null,
  width: number = 500
): string | undefined {
  if (!url) return undefined;
  if (!url.includes('cdn.resfu.com')) return url;

  let next = url;

  // Quita compresión lossy.
  next = next.replace(/[?&]lossy=1/i, '');

  // Sustituye size=NNNxNNN o size=NNNx por el ancho pedido.
  if (/[?&]size=/i.test(next)) {
    next = next.replace(/([?&]size=)\d+x(\d*)/i, `$1${width}x`);
  } else {
    next += (next.includes('?') ? '&' : '?') + `size=${width}x`;
  }

  return next;
}
