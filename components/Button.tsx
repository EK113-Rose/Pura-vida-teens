import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "on-photo";

// One button style for the whole site. Use href for links, or type for forms.
export default function Button({
  href,
  variant = "primary",
  children,
  type = "button",
  disabled,
}: {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const className = `btn btn--${variant}`;
  if (href) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <button className={className} type={type} disabled={disabled}>
      {children}
    </button>
  );
}
