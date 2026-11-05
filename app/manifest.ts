import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rōnin FC — Web Comunitaria",
    short_name: "Rōnin FC",
    description:
      "Web comunitaria no oficial del Rōnin FC. Partidos, plantilla, clasificación y noticias.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    orientation: "portrait",
    lang: "es-ES",
    categories: ["sports", "news"],
    icons: [
      {
        src: "/ronin-logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/ronin-logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
