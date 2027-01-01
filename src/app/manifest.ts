import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Midhula Farm Hut",
    short_name: "Midhula Farm",
    description:
      "Ornamental fish farm in Nooluvally, Thrissur, Kerala. Farm-bred guppies, platies, dwarf shrimp, crayfish, and ornamental cichlids.",
    start_url: "/",
    display: "standalone",
    background_color: "#041814",
    theme_color: "#041814",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
