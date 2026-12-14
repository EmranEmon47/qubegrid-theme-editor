"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnnouncementBar } from "@/components/storefront/AnnouncementBar";
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts";
import { HeroSection } from "@/components/storefront/HeroSection";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreHeader } from "@/components/storefront/StoreHeader";
import { useThemeEditor } from "@/hooks/useThemeEditor";
import { getThemeStyle } from "@/utils/themeVariables";
import type { StoreSection } from "@/types/theme";

export type PreviewMode = "desktop" | "mobile";

export function StorefrontPreview({ mode }: { mode: PreviewMode }) {
  const { theme } = useThemeEditor();
  const width = mode === "desktop" ? 1280 : 390;
  const frameExtra = mode === "mobile" ? 10 : 0;
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(width);
  const [contentHeight, setContentHeight] = useState(900);
  const scale = Math.min(1, availableWidth / (width + frameExtra));

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => setAvailableWidth(entry.contentRect.width));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(([entry]) => setContentHeight(entry.contentRect.height));
    observer.observe(content);
    return () => observer.disconnect();
  }, [mode]);

  const sectionContent = useMemo<Record<StoreSection, React.ReactNode>>(() => ({
    hero: theme.hero.enabled ? <HeroSection theme={theme} /> : null,
    featuredProducts: theme.featuredProducts.enabled ? <FeaturedProducts theme={theme} /> : null,
    footer: theme.footer.enabled ? <StoreFooter theme={theme} /> : null,
  }), [theme]);

  return (
    <div className="preview-column">
      <div className="preview-meta"><div><span className="preview-live-dot" />Live preview</div><span>{width}px viewport</span></div>
      <div className={`preview-stage ${mode === "mobile" ? "preview-stage-mobile" : ""}`} ref={stageRef}>
        <div className={`preview-frame ${mode === "mobile" ? "preview-frame-mobile" : ""}`} style={{ width: (width + frameExtra) * scale, height: (contentHeight + frameExtra) * scale, "--preview-scale": scale } as React.CSSProperties}>
          <div className="preview-scaled-content" ref={contentRef} style={{ width, transform: `scale(${scale})` }}>
            <div className="storefront" data-preview-mode={mode} style={{ ...getThemeStyle(theme), width }}>
              {theme.header.announcementEnabled && <AnnouncementBar text={theme.header.announcementText} />}
              <StoreHeader theme={theme} />
              {theme.sectionOrder.map((section) => <div key={section}>{sectionContent[section]}</div>)}
              <div className="store-credit"><span>✳</span> Thoughtfully sourced. Slowly roasted. Always shared.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
