import type { AnchorHTMLAttributes, ReactNode } from "react";
import { validateLinkUrl } from "@/utils/validation";

export function StoreLink({ href, className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  const safeHref = validateLinkUrl(href) ?? "#";
  return <a {...props} className={className} href={safeHref || "#"} onClick={(event) => { event.preventDefault(); props.onClick?.(event); }}>{children}</a>;
}
