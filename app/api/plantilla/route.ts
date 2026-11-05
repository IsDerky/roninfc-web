import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

export const runtime = 'nodejs';

interface Player {
  number: string;
  name: string;
  position: string;
  photo?: string;
  nationality?: string;
  url?: string;
}

async function scrapePlantilla(): Promise<Player[]> {
  let browser;

  try {
    console.log('🚀 Iniciando Puppeteer para plantilla...');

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

    console.log('🌐 Navegando a BeSoccer plantilla...');
    await page.goto('https://es.besoccer.com/equipo/plantilla/ronin-fc', {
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
    const players: Player[] = [];

    // Buscar todas las filas de jugadores
    $('tr.row-body').each((index, element) => {
      const $row = $(element);

      // Extraer datos del JSON-LD si existe
      const jsonLd = $row.find('script[type="application/ld+json"]').html();
      let playerName = '';
      let playerPosition = '';
      let playerPhoto = '';
      let playerUrl = '';

      if (jsonLd) {
        try {
          const data = JSON.parse(jsonLd);
          playerName = data.name || '';
          playerPosition = data.jobTitle || '';
          playerPhoto = data.image || '';
          playerUrl = data.url || '';
        } catch (e) {
          console.error('Error parsing JSON-LD:', e);
        }
      }

      // Si no hay JSON-LD, extraer del HTML
      if (!playerName) {
        playerName = $row.find('td.name a').text().trim();
      }

      // Número de camiseta
      const number = $row.find('td.number-box div').text().trim();

      // Foto del jugador
      if (!playerPhoto) {
        playerPhoto = $row.find('td.player-img img').attr('src') || '';
      }

      // URL del jugador
      if (!playerUrl) {
        playerUrl = $row.find('td.name a').attr('href') || '';
      }

      // Nacionalidad (bandera)
      const nationality = $row.find('td img[src*="flags"]').attr('alt') || '';

      console.log(`Jugador ${index}: #${number} ${playerName} (${playerPosition})`);

      // Solo agregar si tiene nombre
      if (playerName) {
        players.push({
          number,
          name: playerName,
          position: playerPosition,
          photo: playerPhoto || undefined,
          nationality: nationality || undefined,
          url: playerUrl || undefined
        });
      }
    });

    console.log(`✅ Total de jugadores: ${players.length}`);
    return players;

  } catch (error) {
    console.error('❌ Error:', error);
    if (browser) await browser.close();
    throw error;
  }
}

// Cache de 24 horas. La plantilla apenas cambia durante la temporada.
export const getCachedPlayers = unstable_cache(
  () => scrapePlantilla(),
  ['plantilla-players'],
  { revalidate: 86400, tags: ['plantilla'] }
);

export async function GET() {
  try {
    const players = await getCachedPlayers();

    return NextResponse.json({
      success: true,
      data: players,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error en API de plantilla:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Error al obtener la plantilla',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
