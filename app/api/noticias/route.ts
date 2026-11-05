import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

export const runtime = 'nodejs';

interface Noticia {
  id: string;
  titulo: string;
  resumen: string;
  imagen?: string;
  fecha: string;
  url: string;
  fuente: string;
  contenido?: string;
}

async function scrapeNoticias(): Promise<Noticia[]> {
  let browser;

  try {
    console.log('🚀 Iniciando Puppeteer para noticias...');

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

    console.log('🌐 Navegando a página de Rōnin FC en Marca...');
    await page.goto('https://www.marca.com/streamers/ronin-fc.html', {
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
    const noticias: Noticia[] = [];

    // Buscar artículos en la página de Rōnin FC
    const articles = $('article');

    console.log(`✅ Encontrados ${articles.length} artículos`);

    articles.each((index, element) => {
      if (index >= 10) return; // Limitar a 10 noticias

      const $article = $(element);

      // Extraer título
      const titulo = $article.find('h2, h3, h4, .ue-c-cover-content__headline').first().text().trim();

      // Extraer URL
      const link = $article.find('a').first();
      let url = link.attr('href') || '';
      if (url && !url.startsWith('http')) {
        url = url.startsWith('/') ? `https://www.marca.com${url}` : `https://www.marca.com/${url}`;
      }

      // Extraer imagen
      const img = $article.find('img').first();
      let imagen = img.attr('src') || img.attr('data-src') || img.attr('data-original') || img.attr('data-lazy-src') || '';

      // Limpiar URL de imagen si es necesario
      if (imagen && imagen.includes('?')) {
        imagen = imagen.split('?')[0];
      }

      // Extraer resumen/descripción (puede no existir en la portada)
      let resumen = $article.find('p, .ue-c-cover-content__standfirst, .ue-c-cover-content__link-text').first().text().trim();

      // Si no hay resumen, generar uno simple
      if (!resumen) {
        resumen = 'Última noticia sobre Rōnin FC en Marca.com';
      }

      // Extraer fecha
      const fecha = $article.find('time').text().trim() ||
                    $article.find('.ue-c-cover-content__byline-time').text().trim() ||
                    $article.find('[datetime]').attr('datetime') ||
                    'Reciente';

      console.log(`Noticia ${index}: ${titulo.substring(0, 50)}... | URL: ${url ? 'OK' : 'NO'}`);

      // Solo agregar si tiene título Y URL válida
      if (titulo && url && url.startsWith('http')) {
        noticias.push({
          id: `noticia-${Date.now()}-${index}`,
          titulo,
          resumen,
          imagen: imagen || undefined,
          fecha,
          url,
          fuente: 'Marca'
        });
      }
    });

    // Si no encontramos noticias con scraping, devolver noticias de fallback
    if (noticias.length === 0) {
      console.log('⚠️ No se encontraron noticias con scraping, usando fallback');
      return getFallbackNoticias();
    }

    console.log(`✅ Total de noticias: ${noticias.length}`);
    return noticias;

  } catch (error) {
    console.error('❌ Error:', error);
    if (browser) await browser.close();

    // En caso de error, devolver noticias de fallback
    console.log('⚠️ Error en scraping, usando noticias de fallback');
    return getFallbackNoticias();
  }
}

// Noticias de fallback en caso de que falle el scraping
function getFallbackNoticias(): Noticia[] {
  return [
    {
      id: 'fallback-1',
      titulo: 'Rōnin FC: El ambicioso proyecto de fútbol de Ibai Llanos',
      resumen: 'El streamer más grande de España lanza su equipo de fútbol en Cuarta Catalana, combinando el mundo digital con el deporte tradicional.',
      imagen: '/ronin-logo.png',
      fecha: 'Agosto 2025',
      url: 'https://www.marca.com',
      fuente: 'Marca',
      contenido: `
        <div class="article-content">
          <h2>Rōnin FC: El ambicioso proyecto de fútbol de Ibai Llanos</h2>
          <p>El streamer más grande de España, Ibai Llanos, ha presentado oficialmente su equipo de fútbol, Rōnin FC, que competirá en la Cuarta Catalana, la categoría más baja del fútbol federado en Cataluña.</p>
          <p>El nombre Rōnin hace referencia a los guerreros samurái sin maestro del Japón medieval, simbolizando libertad, autodisciplina y compromiso inquebrantable.</p>
          <h3>Ubicación y estadio</h3>
          <p>El equipo jugará como local en el Campo Municipal 25 de Septiembre en Rubí, Barcelona, compartiendo instalaciones con el histórico CF Juventud 25 de Septiembre.</p>
          <h3>Objetivos del proyecto</h3>
          <p>Con más de 700,000 seguidores en redes sociales, Rōnin FC busca crear un puente entre el mundo del streaming y el fútbol tradicional, demostrando que ambos mundos pueden coexistir y enriquecerse mutuamente.</p>
        </div>
      `
    },
    {
      id: 'fallback-2',
      titulo: 'La filosofía samurái llega al fútbol catalán',
      resumen: 'Rōnin FC se inspira en los guerreros japoneses sin maestro para crear una identidad única en el fútbol base.',
      imagen: '/ronin-logo.png',
      fecha: 'Agosto 2025',
      url: 'https://www.marca.com',
      fuente: 'Marca',
      contenido: `
        <div class="article-content">
          <h2>La filosofía samurái llega al fútbol catalán</h2>
          <p>El concepto de Rōnin, que significa "samurái sin maestro" en japonés, ha sido elegido cuidadosamente para representar los valores del equipo: independencia, honor y determinación.</p>
          <h3>Significado del nombre</h3>
          <p>Los rōnin eran guerreros samurái que perdían a su maestro pero continuaban su camino con disciplina y compromiso. Esta filosofía se refleja en la identidad del equipo.</p>
          <h3>Valores del club</h3>
          <ul>
            <li>Disciplina y entrenamiento constante</li>
            <li>Honor dentro y fuera del campo</li>
            <li>Pasión por el deporte</li>
            <li>Compromiso con la comunidad</li>
          </ul>
        </div>
      `
    },
    {
      id: 'fallback-3',
      titulo: 'El Campo Municipal 25 de Septiembre acoge al nuevo proyecto',
      resumen: 'Las instalaciones de Rubí se convierten en el hogar del equipo creado por el fundador de KOI.',
      imagen: '/ronin-logo.png',
      fecha: 'Agosto 2025',
      url: 'https://www.marca.com',
      fuente: 'Marca',
      contenido: `
        <div class="article-content">
          <h2>El Campo Municipal 25 de Septiembre acoge al nuevo proyecto</h2>
          <p>El histórico campo de Rubí se convierte en la casa de Rōnin FC, un proyecto que promete revolucionar el fútbol base catalán.</p>
          <h3>Ubicación estratégica</h3>
          <p>Situado en la Carrer del Penedès, 18, en Rubí, Barcelona, el estadio cuenta con fácil acceso y una comunidad futbolística establecida.</p>
          <h3>Infraestructura</h3>
          <p>El campo comparte instalaciones con el CF Juventud 25 de Septiembre, fundado en 1968, lo que garantiza experiencia en la gestión deportiva.</p>
          <h3>Accesibilidad</h3>
          <p>Todos los partidos tienen entrada gratuita, fomentando la participación de la comunidad local y los aficionados del streaming.</p>
        </div>
      `
    }
  ];
}

// Cache de 24 horas. Las noticias del club no cambian más de una vez al día.
export const getCachedNoticias = unstable_cache(
  () => scrapeNoticias(),
  ['noticias-list'],
  { revalidate: 86400, tags: ['noticias'] }
);

export async function GET() {
  try {
    const noticias = await getCachedNoticias();

    return NextResponse.json({
      success: true,
      data: noticias,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error en API de noticias:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Error al obtener las noticias',
        message: error instanceof Error ? error.message : 'Unknown error',
        data: getFallbackNoticias() // Devolver fallback incluso en error
      },
      { status: 200 } // 200 para que el frontend pueda usar el fallback
    );
  }
}