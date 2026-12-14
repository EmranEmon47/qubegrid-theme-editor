import { cloneDefaultTheme } from "@/data/defaultTheme";
import type { StoreFont, StoreSection, ThemeConfig } from "@/types/theme";

const STORAGE_KEY = "qubegrid-theme-editor";
const STORAGE_VERSION = 1;
const fonts: StoreFont[] = ["Work Sans", "Fraunces", "DM Sans", "Lora"];
const sections: StoreSection[] = ["hero", "featuredProducts", "footer"];

export type ThemeLoadResult = { theme: ThemeConfig; issue: string | null };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasNoBlobUrls(value: unknown): boolean {
  if (typeof value === "string") return !value.startsWith("blob:");
  if (Array.isArray(value)) return value.every(hasNoBlobUrls);
  if (isRecord(value)) return Object.values(value).every(hasNoBlobUrls);
  return true;
}

function isThemeConfig(value: unknown): value is ThemeConfig {
  if (!isRecord(value)) return false;
  const { general, header, hero, featuredProducts, footer, sectionOrder } = value;
  if (![general, header, hero, featuredProducts, footer].every(isRecord)) return false;
  if (!Array.isArray(sectionOrder) || sectionOrder.length !== sections.length) return false;
  if (!sectionOrder.every((section) => sections.includes(section as StoreSection)) || new Set(sectionOrder).size !== sections.length) return false;

  const g = general as Record<string, unknown>;
  const h = header as Record<string, unknown>;
  const he = hero as Record<string, unknown>;
  const fp = featuredProducts as Record<string, unknown>;
  const f = footer as Record<string, unknown>;
  if (![g.storeName, g.primaryColor, g.secondaryColor, g.backgroundColor].every((item) => typeof item === "string")) return false;
  if (![g.primaryColor, g.secondaryColor, g.backgroundColor].every((color) => /^#[0-9a-f]{6}$/i.test(color as string))) return false;
  if (!fonts.includes(g.bodyFont as StoreFont)) return false;
  if (typeof h.logoUrl !== "string" || typeof h.announcementEnabled !== "boolean" || typeof h.announcementText !== "string" || !Array.isArray(h.navigation)) return false;
  if (!h.navigation.every((item) => isRecord(item) && typeof item.id === "string" && typeof item.label === "string" && typeof item.url === "string")) return false;
  if (typeof he.enabled !== "boolean" || ![he.heading, he.subheading, he.backgroundImageUrl, he.backgroundImageDataUrl, he.buttonText, he.buttonUrl].every((item) => typeof item === "string")) return false;
  if (typeof fp.enabled !== "boolean" || typeof fp.heading !== "string" || !Number.isInteger(fp.productLimit) || Number(fp.productLimit) < 1 || Number(fp.productLimit) > 8 || !Array.isArray(fp.selectedProductIds) || !fp.selectedProductIds.every((id) => typeof id === "string")) return false;
  if (typeof f.enabled !== "boolean" || typeof f.description !== "string" || typeof f.copyrightText !== "string" || !Array.isArray(f.socialLinks)) return false;
  return f.socialLinks.every((item) => isRecord(item) && typeof item.id === "string" && typeof item.label === "string" && typeof item.url === "string");
}

export function loadTheme(): ThemeLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { theme: cloneDefaultTheme(), issue: null };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION || !isThemeConfig(parsed.theme) || !hasNoBlobUrls(parsed.theme)) {
      return { theme: cloneDefaultTheme(), issue: "Saved theme data was invalid, so the default theme was loaded." };
    }
    return { theme: parsed.theme, issue: null };
  } catch {
    return { theme: cloneDefaultTheme(), issue: "Saved theme data could not be read. The default theme was loaded." };
  }
}

export function saveTheme(theme: ThemeConfig): void {
  if (!hasNoBlobUrls(theme)) throw new Error("Temporary image URLs cannot be saved. Please upload the image again.");
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, theme }));
}

export function saveThemeWhenReady(loaded: boolean, theme: ThemeConfig): boolean {
  if (!loaded) return false;
  saveTheme(theme);
  return true;
}

export function clearSavedTheme(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
