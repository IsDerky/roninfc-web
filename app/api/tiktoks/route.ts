import { NextResponse } from 'next/server';

// Lista manual de vídeos destacados de @roninfutbolclub, ordenados del más
// reciente al más antiguo. Actualizar aquí cuando se publique contenido nuevo:
// el ID es la parte numérica final de la URL del vídeo en TikTok.
const TIKTOK_IDS = [
  '7675459468645141793',
  '7673567638437612832',
  '7654634586043059458',
  '7608210387971968278',
  '7606335326197533974',
  '7605960054612774166',
  '7605329399986048278',
  '7604986314357935362',
  '7552512654212975894',
];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: TIKTOK_IDS,
    source: 'static',
    timestamp: new Date().toISOString(),
  });
}
