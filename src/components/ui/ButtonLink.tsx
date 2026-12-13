import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "light";

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

export function ButtonLink({ href, variant = "primary", children, className }: ButtonLinkProps) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      className={["btn", `btn--${variant}`, className].filter(Boolean).join(" ")}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? <span className="visually-hidden"> (abre em nova aba)</span> : null}
    </a>
  );
}
