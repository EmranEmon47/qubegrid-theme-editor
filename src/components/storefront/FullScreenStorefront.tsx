"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnnouncementBar } from "@/components/storefront/AnnouncementBar";
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts";
import { HeroSection } from "@/components/storefront/HeroSection";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreHeader } from "@/components/storefront/StoreHeader";
import { STORAGE_KEY, loadTheme } from "@/utils/storage";
import { getThemeStyle } from "@/utils/themeVariables";
import type { ThemeConfig } from "@/types/theme";

export function FullScreenStorefront() {
  const [theme, setTheme] = useState<ThemeConfig | null>(null);

  useEffect(() => {
    const syncTheme = () => setTheme(loadTheme().theme);
    syncTheme();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) syncTheme();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  if (!theme) return <main className="fullscreen-preview-loading" aria-live="polite">Loading storefront preview…</main>;

  return (
    <main className="fullscreen-preview-page">
      <Link className="fullscreen-preview-exit" href="/">← Back to editor</Link>
      <div className="storefront full-storefront" style={{ ...getThemeStyle(theme), width: "100%" }}>
        {theme.header.announcementEnabled && <AnnouncementBar text={theme.header.announcementText} />}
        <StoreHeader theme={theme} />
        {theme.hero.enabled && <HeroSection theme={theme} />}
        {theme.featuredProducts.enabled && <FeaturedProducts theme={theme} />}
        {theme.footer.enabled && <StoreFooter theme={theme} />}
        <div className="store-credit"><span>◈</span> Thoughtfully sourced. Slowly roasted. Always shared.</div>
      </div>
    </main>
  );
}
