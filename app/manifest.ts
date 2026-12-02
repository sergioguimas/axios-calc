import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Axios Calc · Oficina de custos 3D",
    short_name: "Axios Calc",
    description: "Custo real e preço de venda para impressão 3D em resina e filamento.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#080D10",
    theme_color: "#080D10",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/brand/axios-calc-icone-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
