import type { MetadataRoute } from "next";
import { seo } from "@/data/profile";
import { FULL_NAME, SITE_DESCRIPTION } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${FULL_NAME} — Portfolio`,
    short_name: seo.username,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#07070a",
    theme_color: "#07070a",
    icons: [
      { src: "/icon.png", sizes: "96x96", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
