import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarkari Govt Job",
    short_name: "SarkariJob",
    description: "India's fastest sarkari job tracker. SSC, UPSC, Banking, Railway jobs ek hi jagah.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A1628",
    theme_color: "#FF6B35",
    categories: ["jobs", "education", "news"],
    lang: "en-IN",
    orientation: "portrait",
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
