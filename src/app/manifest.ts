import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Electro Mounia, électroménager au Maroc",
    short_name: "Electro Mounia",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b5ebd2",
    lang: "fr-MA",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
