import type { NextConfig } from "next";

// The site lives at https://ek113-rose.github.io/Pura-vida-teens/
// so every page and file path starts with this basePath.
// It must match the GitHub repo name exactly (capital P).
export const basePath = "/Pura-vida-teens";

const nextConfig: NextConfig = {
  output: "export", // build plain files GitHub Pages can host
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
