# Ronin FC - web no oficial

Web no oficial del Ronin FC, equipo de fútbol de la Liga Rosaleda de Málaga. En producción en [roninfc.digital](https://roninfc.digital).

## Qué tiene

- **Clasificación** de la liga, actualizada.
- **Partidos**: calendario con resultados, próximos encuentros y cuenta atrás al siguiente.
- **Plantilla** con la ficha de cada jugador.
- **Noticias** del club.
- **Historia** y mapa del campo (Leaflet).
- **TikTok** del club integrado.

Los datos de liga, partidos, plantilla y noticias se sacan por scraping (Puppeteer + Cheerio) en las rutas de `app/api/`, con caché para no repetir peticiones.

## Stack

- Next.js 15 (App Router) y TypeScript
- Tailwind CSS 4, shadcn/ui, Lucide y Font Awesome
- Leaflet + React Leaflet
- Puppeteer + Cheerio

## Desarrollo

Requisitos: Node.js 20+ y pnpm.

```bash
pnpm install          # baja también Chrome para Puppeteer a .cache/puppeteer
cp .env.example .env.local
pnpm dev              # http://localhost:3000
pnpm build && pnpm start
```

## Deploy

Como necesita Chrome para el scraping, corre en un servidor propio con Node (no en Vercel). El CI compila en cada push y pull request.

## Estructura

```
app/
├── api/            rutas de scraping (clasificación, partidos, plantilla, noticias, tiktoks)
├── clasificacion/  partidos/  plantilla/  noticias/
├── club/           historia y directo
└── legal/
components/         layout, mapa, noticias, partidos, plantilla, redes
lib/                utilidades
```

## Licencia

El código es mío y está publicado para consulta. El nombre, el escudo y el contenido del club pertenecen al Ronin FC.
