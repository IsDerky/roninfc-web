import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

export const dynamic = 'force-dynamic';
export const revalidate = 86400; // Cache de 24 horas
export const runtime = 'nodejs';

// Cache en memoria para artículos scrapeados
const articleCache = new Map<string, { contenido: string; timestamp: number }>();
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 horas en milisegundos

async function scrapeArticle(url: string): Promise<string> {
  let browser;

  try {
    console.log('🚀 Iniciando scraping de artículo:', url);

    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-blink-features=AutomationControlled'
      ]
    });

    const page = await browser.newPage();

    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');

    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => false });
    });

    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 60000
    });

    await new Promise(resolve => setTimeout(resolve, 2000));

    const html = await page.content();
    await browser.close();

    const $ = cheerio.load(html);

    // Extraer el contenido del artículo
    // Marca usa diferentes estructuras, intentamos varios selectores
    let contenido = '';

    // Selectores comunes para artículos de Marca
    const articleSelectors = [
      'article .ue-l-article__body',
      'article .article-body',
      '.ue-c-article__body',
      '.article-main',
      'article'
    ];

    for (const selector of articleSelectors) {
      const $article = $(selector).first();
      if ($article.length > 0) {
        // Eliminar elementos no deseados
        $article.find('script, style, iframe, .ad, .advertisement, .related, .social-share, .ue-c-article__tags, .ue-c-cover__footer, nav, aside, .comments, .breadcrumb').remove();

        // Extraer párrafos y títulos
        const paragraphs: string[] = [];

        $article.find('h1, h2, h3, h4, p').each((_, element) => {
          const $el = $(element);
          const tagName = element.tagName?.toLowerCase();
          const text = $el.text().trim();

          // Filtrar textos de navegación, compartir, etc.
          const ignorePatterns = [
            /compartir/i,
            /facebook/i,
            /twitter/i,
            /telegram/i,
            /whatsapp/i,
            /calendario/i,
            /clasificación/i,
            /resultados/i,
            /^todos los equipos/i,
            /^ibai llanos,/i,
            /covid-19/i,
            /virus/i,
            /todoterreno/i,
            /se asienta como/i,
            /copa del rey/i,
            /motogp/i,
            /champions/i,
            /^19:09/,
            /^16:51/,
            /^11:20/,
            /^17:20/,
            /^20:54/,
            /worlds 2025/i,
            /mario galaxy/i,
            /gta 6/i,
            /queens league/i
          ];

          const shouldIgnore = ignorePatterns.some(pattern => pattern.test(text));

          if (text && text.length > 20 && !shouldIgnore) {
            if (tagName === 'h1') {
              paragraphs.push(`<h1 class="text-3xl font-bold mb-4">${text}</h1>`);
            } else if (tagName === 'h2') {
              paragraphs.push(`<h2 class="text-2xl font-bold mt-6 mb-3">${text}</h2>`);
            } else if (tagName === 'h3') {
              paragraphs.push(`<h3 class="text-xl font-semibold mt-4 mb-2">${text}</h3>`);
            } else if (tagName === 'p') {
              paragraphs.push(`<p class="mb-4 leading-relaxed">${text}</p>`);
            }
          }
        });

        if (paragraphs.length > 0) {
          contenido = `<div class="article-content">${paragraphs.join('\n')}</div>`;
          break;
        }
      }
    }

    if (!contenido) {
      contenido = '<div class="article-content"><p>No se pudo extraer el contenido del artículo. Por favor, visita el enlace original.</p></div>';
    }

    console.log(`✅ Contenido extraído: ${contenido.length} caracteres`);
    return contenido;

  } catch (error) {
    console.error('❌ Error scrapeando artículo:', error);
    if (browser) await browser.close();
    throw error;
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
      return NextResponse.json(
        { success: false, error: 'URL no proporcionada' },
        { status: 400 }
      );
    }

    // Verificar cache
    const cached = articleCache.get(url);
    if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
      console.log('✅ Contenido desde cache:', url);
      return NextResponse.json({
        success: true,
        contenido: cached.contenido,
        fromCache: true,
        timestamp: new Date(cached.timestamp).toISOString()
      });
    }

    // Scrapear nuevo contenido
    const contenido = await scrapeArticle(url);

    // Guardar en cache
    articleCache.set(url, {
      contenido,
      timestamp: Date.now()
    });

    return NextResponse.json({
      success: true,
      contenido,
      fromCache: false,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error en API de artículo:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Error al obtener el artículo',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
