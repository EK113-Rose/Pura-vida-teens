// GitHub Pages serves our site from /Pura-vida-teens, so every file path
// (images, CSS backgrounds) must start with that basePath or it breaks.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function background(name: "beach" | "forest"): string {
  return asset(`/backgrounds/${name}.webp`);
}
