import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';
import { toTransparentLogo } from '@/lib/utils';

export const runtime = 'nodejs';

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
  /** Fecha-hora ISO 8601 del kickoff (ej: 2026-02-15T18:00:00+01:00). Vacío si BeSoccer no expone hora. */
  startTime?: string;
}

async function scrapeRoninMatches(): Promise<Match[]> {
  let browser;

  try {
    console.log('🚀 Iniciando Puppeteer...');

    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-blink-features=AutomationControlled'
      ]
    });

    console.log('📄 Creando página...');
    const page = await browser.newPage();

    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');

    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => false });
    });

    console.log('🌐 Navegando a BeSoccer...');
    await page.goto('https://es.besoccer.com/equipo/partidos/ronin-fc', {
      waitUntil: 'networkidle2',
      timeout: 60000
    });

    console.log('⏳ Esperando contenido...');
    await new Promise(resolve => setTimeout(resolve, 3000));

    const html = await page.content();
    console.log(`📊 HTML descargado: ${html.length} caracteres`);

    await browser.close();

    const $ = cheerio.load(html);
    const matches: Match[] = [];

    const matchLinks = $('.match-link[id^="match-"]');
    console.log(`🔍 Encontrados ${matchLinks.length} partidos`);

    matchLinks.each((index, element) => {
      const $el = $(element);

      const matchId = $el.attr('id') || `match-${index}`;
      // BeSoccer usa `data-status-id`: 0=programado, 4=finalizado (comprobado).
      const dataStatus = $el.attr('data-status-id') || $el.attr('data-status');
      const startTime = $el.attr('starttime') || '';

      const allNames = $el.find('.team-name .name').map((i, el) => $(el).text().trim()).get();
      const teamHome = allNames[0] || '';
      const teamAway = allNames[1] || '';

      // Resultado
      const scoreElement = $el.find('.marker, .result, [class*="score"]');
      const scoreText = scoreElement.text().trim();
      let homeScore = '-';
      let awayScore = '-';

      if (scoreText && scoreText !== 'vs' && scoreText.includes('-')) {
        const scoreParts = scoreText.split('-');
        if (scoreParts.length === 2) {
          homeScore = scoreParts[0].trim();
          awayScore = scoreParts[1].trim();
        }
      }

      const dateElement = $el.find('.date').first().text().trim();
      const timeElement = $el.find('.match_hour, .time').first().text().trim();

      // Hora derivada del atributo ISO (fuente más fiable que el texto visible,
      // que BeSoccer a veces omite aunque sí tenga la hora en el atributo).
      let timeFromIso = '';
      if (startTime && startTime.includes('T')) {
        const tp = startTime.split('T')[1];
        if (tp && !tp.startsWith('00:00:00')) {
          timeFromIso = tp.substring(0, 5);
        }
      }

      // CORRECCIÓN: Determinar status basado en si tiene marcador válido
      let status = 'Programado';

      if (homeScore !== '-' && awayScore !== '-' &&
          !isNaN(parseInt(homeScore)) && !isNaN(parseInt(awayScore))) {
        status = 'Finalizado';
      } else if (dataStatus === '4' || dataStatus === '1') {
        // 4 = Finalizado (equipos/partidos), 1 = legacy
        status = 'Finalizado';
      } else if (timeElement || timeFromIso) {
        status = 'Próximo';
      }

      const images = $el.find('img');
      const homeLogo = toTransparentLogo(
        images.first().attr('data-original') || images.first().attr('src')
      );
      const awayLogo = toTransparentLogo(
        images.last().attr('data-original') || images.last().attr('src')
      );

      const competition = $el.find('.middle-info').text().trim() || 'Liga';

      // Priorizamos el ISO (más fiable). Si no hay ISO válido, caemos al texto.
      const finalTime = timeFromIso || timeElement;

      console.log(`Partido ${index}: ${teamHome} vs ${teamAway} (${homeScore}-${awayScore}) - ${status}`);

      // Solo guardamos startTime si tiene hora real (no medianoche placeholder).
      const isoStartTime = timeFromIso ? startTime : undefined;

      if (teamHome && teamAway) {
        matches.push({
          id: matchId,
          homeTeam: teamHome,
          awayTeam: teamAway,
          homeScore,
          awayScore,
          date: dateElement || startTime.split('T')[0] || 'Sin fecha',
          time: finalTime || '',
          competition,
          status,
          homeLogo: homeLogo || undefined,
          awayLogo: awayLogo || undefined,
          startTime: isoStartTime
        });
      }
    });

    console.log(`✅ Total de partidos: ${matches.length}`);
    return matches;

  } catch (error) {
    console.error('❌ Error:', error);
    if (browser) await browser.close();
    throw error;
  }
}

// Cache de 3 minutos. La función envuelta no se vuelve a ejecutar hasta que
// expire la TTL, sin importar si se llama vía HTTP (handler GET) o por import
// directo desde un Server Component.
export const getCachedMatches = unstable_cache(
  () => scrapeRoninMatches(),
  ['partidos-matches'],
  { revalidate: 180, tags: ['partidos'] }
);

export async function GET() {
  try {
    const matches = await getCachedMatches();

    return NextResponse.json({
      success: true,
      data: matches,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error en API de partidos:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Error al obtener los partidos',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}