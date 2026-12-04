import type { ReactNode } from "react";
import { background } from "@/lib/asset";
import type { BackgroundName } from "@/lib/content";

// A full-width section with one of our photos behind it.
// "dark" puts a deep jungle shade over the photo (white text on top).
// "light" puts a soft shell-white shade over it (dark text on top).
export default function PhotoPanel({
  photo,
  tone = "dark",
  children,
  className = "",
}: {
  photo: BackgroundName;
  tone?: "dark" | "light";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`photo-panel photo-panel--${tone} photo-panel--${photo} ${className}`}
      style={{ backgroundImage: `url(${background(photo)})` }}
    >
      <div className="photo-panel__inner">{children}</div>
    </section>
  );
}
