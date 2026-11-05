import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';
import { toTransparentLogo } from '@/lib/utils';

export const runtime = 'nodejs';

interface TeamStanding {
  position: number;
  team: string;
  logo?: string;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: string;
  isRonin?: boolean;
}

async function scrapeClasificacion(): Promise<TeamStanding[]> {
  let browser;

  try {
    console.log('🚀 Iniciando Puppeteer para clasificación...');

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

    console.log('🌐 Navegando a BeSoccer clasificación...');
    await page.goto('https://es.besoccer.com/equipo/clasificacion/ronin-fc', {
      waitUntil: 'networkidle2',
      timeout: 60000
    });

    console.log('⏳ Esperando contenido...');
    await new Promise(resolve => setTimeout(resolve, 3000));

    const html = await page.content();
    console.log(`📊 HTML descargado: ${html.length} caracteres`);

    await browser.close();

    // Parsear con Cheerio
    const $ = cheerio.load(html);
    const standings: TeamStanding[] = [];

    // Buscar solo la tabla "Total" (primer tab-content o div con id que contenga tab_total)
    const totalTable = $('#tab_total0, [id^="tab_total"]').first();

    // Buscar todas las filas de la tabla SOLO dentro de la sección Total
    totalTable.find('tr.row-body').each((index, element) => {
      const $row = $(element);

      // Posición
      const position = parseInt($row.find('td.number-box div').text().trim()) || 0;

      // Nombre del equipo
      const teamName = $row.find('td.name .team-name').text().trim();

      // Logo (convertido a PNG transparente cuando viene de cdn.resfu.com)
      const rawLogo = $row.find('td.td-shield img').attr('src') || '';
      const logo = toTransparentLogo(rawLogo) || '';

      // Estadísticas (las columnas td después del nombre)
      const statsCells = $row.find('td').not('.number-box, .td-shield, .name');

      const points = parseInt(statsCells.eq(0).text().trim()) || 0;
      const played = parseInt(statsCells.eq(1).text().trim()) || 0;
      const won = parseInt(statsCells.eq(2).text().trim()) || 0;
      const drawn = parseInt(statsCells.eq(3).text().trim()) || 0;
      const lost = parseInt(statsCells.eq(4).text().trim()) || 0;
      const goalsFor = parseInt(statsCells.eq(5).text().trim()) || 0;
      const goalsAgainst = parseInt(statsCells.eq(6).text().trim()) || 0;
      const goalDifference = statsCells.eq(7).text().trim() || '0';

      // Detectar si es el Ronin FC
      const isRonin = $row.hasClass('marked') || teamName.includes('Rōnin') || teamName.includes('Ronin');

      console.log(`${position}. ${teamName} - ${points} pts`);

      if (teamName) {
        standings.push({
          position,
          team: teamName,
          logo: logo || undefined,
          points,
          played,
          won,
          drawn,
          lost,
          goalsFor,
          goalsAgainst,
          goalDifference,
          isRonin: isRonin || undefined
        });
      }
    });

    console.log(`✅ Total de equipos: ${standings.length}`);
    return standings;

  } catch (error) {
    console.error('❌ Error:', error);
    if (browser) await browser.close();
    throw error;
  }
}

// Cache de 24 horas. Mismo comportamiento que partidos pero con TTL más larga
// porque la clasificación cambia poco (una jornada por semana).
export const getCachedStandings = unstable_cache(
  () => scrapeClasificacion(),
  ['clasificacion-standings'],
  { revalidate: 86400, tags: ['clasificacion'] }
);

export async function GET() {
  try {
    const standings = await getCachedStandings();

    return NextResponse.json({
      success: true,
      data: standings,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error en API de clasificación:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Error al obtener la clasificación',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
