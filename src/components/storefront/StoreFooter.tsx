import type { ThemeConfig } from "@/types/theme";
import { StoreLink } from "@/components/storefront/StoreLink";

export function StoreFooter({ theme }: { theme: ThemeConfig }) {
  return (
    <footer className="store-footer">
      <div className="footer-top">
        <div className="footer-brand-column">
          <div className="footer-brand">{theme.general.storeName}<span>◈</span></div>
          <p>{theme.footer.description}</p>
        </div>
        <div className="footer-links-column"><span className="footer-label">Stay connected</span><div>{theme.footer.socialLinks.map((link) => <StoreLink key={link.id} href={link.url}>{link.label}<span aria-hidden="true">↗</span></StoreLink>)}</div></div>
        <div className="footer-newsletter"><span className="footer-label">A little note from us</span><p>Good coffee news, a few times a month.</p><div className="newsletter-input"><span>Your email address</span><span>→</span></div></div>
      </div>
      <div className="footer-bottom"><span>{theme.footer.copyrightText}</span><span>Made slowly, with care <b>◈</b></span></div>
    </footer>
  );
}
