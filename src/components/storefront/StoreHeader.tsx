import type { ThemeConfig } from "@/types/theme";
import { validateImageUrl } from "@/utils/validation";
import { StoreLink } from "@/components/storefront/StoreLink";

export function StoreHeader({ theme }: { theme: ThemeConfig }) {
  const logoSrc = validateImageUrl(theme.header.logoUrl);
  return (
    <header className="store-header">
      <StoreLink className="store-brand" href="/">
        {logoSrc ? <img className="store-logo" src={logoSrc} alt={theme.general.storeName} /> : <span className="brand-mark" aria-hidden="true">E<span>✳</span>O</span>}
        <span className="brand-name">{theme.general.storeName}</span>
      </StoreLink>
      <nav className="store-nav" aria-label="Store navigation">
        {theme.header.navigation.map((item) => <StoreLink key={item.id} href={item.url}>{item.label}</StoreLink>)}
      </nav>
      <div className="store-header-actions">
        <StoreLink className="header-icon-link" href="/search" aria-label="Search">⌕</StoreLink>
        <StoreLink className="bag-link" href="/cart" aria-label="Shopping bag">Bag <span>0</span></StoreLink>
      </div>
    </header>
  );
}
