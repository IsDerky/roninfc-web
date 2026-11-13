import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';

export const runtime = 'nodejs';

const USUARIO = 'roninfutbolclub';

// Respaldo si TikTok no responde o cambia el formato del embed.
const TIKTOK_IDS_RESPALDO = [
  '7706514795364683030',
  '7706276858903530774',
  '7704714339239955734',
  '7703661826621459734',
  '7702419443200068886',
  '7701046017344556310',
  '7700179016036224278',
  '7698442336807816471',
  '7695870380564614423',
];

interface VideoEmbed {
  id: string;
  privateItem?: boolean;
  authorUniqueId?: string;
}

// La página del embed de perfil (la que usa el widget oficial de TikTok) trae
// los últimos vídeos en el JSON de __FRONTITY_CONNECT_STATE__. No pasa por el
// antibots del perfil normal, así que basta un fetch sin navegador.
async function leerEmbed(): Promise<string[]> {
  const res = await fetch(`https://www.tiktok.com/embed/@${USUARIO}`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'es-ES,es;q=0.9',
    },
    signal: AbortSignal.timeout(10000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`embed de TikTok: HTTP ${res.status}`);

  const html = await res.text();
  const m = html.match(/<script id="__FRONTITY_CONNECT_STATE__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error('embed de TikTok: sin __FRONTITY_CONNECT_STATE__');

  const estado = JSON.parse(m[1]);
  const lista: VideoEmbed[] = estado?.source?.data?.[`/embed/@${USUARIO}`]?.videoList ?? [];

  const ids = lista
    .filter((v) => /^\d+$/.test(v.id) && !v.privateItem && v.authorUniqueId === USUARIO)
    .map((v) => v.id)
    // El ID lleva la fecha de publicación en los bits altos: mayor = más reciente.
    .sort((a, b) => (BigInt(b) > BigInt(a) ? 1 : -1));

  if (ids.length === 0) throw new Error('embed de TikTok: lista vacía');
  return ids;
}

// Solo se cachea si sale bien; si falla, la siguiente petición lo reintenta.
const getCachedTiktoks = unstable_cache(leerEmbed, ['tiktoks-embed'], {
  revalidate: 6 * 60 * 60,
  tags: ['tiktoks'],
});

export async function GET() {
  try {
    const ids = await getCachedTiktoks();
    return NextResponse.json({
      success: true,
      data: ids,
      source: 'tiktok',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error leyendo los TikToks:', error);
    return NextResponse.json({
      success: true,
      data: TIKTOK_IDS_RESPALDO,
      source: 'static',
      timestamp: new Date().toISOString(),
    });
  }
}
