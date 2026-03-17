import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KUMI KIDS",
    short_name: "KUMI",
    description:
      "Gamified English learning platform for kids with lessons, tests, and games.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#FFD93D",
    icons: [
      {
        src: "/kumi-kids-logo.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
  };
}
