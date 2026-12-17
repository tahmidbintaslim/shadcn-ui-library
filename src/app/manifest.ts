import type { MetadataRoute } from "next";

// Install metadata. Icons are the brand mark (src/app/icon.svg) exported at 192 and 512.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tapas UI",
    short_name: "Tapas UI",
    description: "Launch pages that actually work.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0b08",
    theme_color: "#1c1813",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
