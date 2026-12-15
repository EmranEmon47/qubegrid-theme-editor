import type { ThemeConfig } from "@/types/theme";
import { validateImageUrl } from "@/utils/validation";
import { StoreLink } from "@/components/storefront/StoreLink";

export function HeroSection({ theme }: { theme: ThemeConfig }) {
  const heroImage = theme.hero.backgroundImageDataUrl || validateImageUrl(theme.hero.backgroundImageUrl);
  return (
    <section className={`store-hero ${heroImage ? "hero-has-image" : ""}`}>
      {heroImage && <img className="hero-image" src={heroImage} alt="" />}
      <div className="hero-copy">
        <span className="eyebrow"><span>◈</span> Coffee for the in-between moments</span>
        <h1>{theme.hero.heading}</h1>
        <p>{theme.hero.subheading}</p>
        <StoreLink className="store-button primary-button bg-[var(--store-primary)]" href={theme.hero.buttonUrl}>{theme.hero.buttonText}<span aria-hidden="true">↗</span></StoreLink>
      </div>
      <div className="hero-stamp" aria-hidden="true"><span>ROASTED</span><strong>with<br />intention</strong><span>EST. 2018 · PNW</span></div>
      <div className="hero-caption"><span>01 / 03</span><span>Small batch, big heart</span><span>↓</span></div>
    </section>
  );
}
