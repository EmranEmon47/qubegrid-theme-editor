import type { CSSProperties } from "react";
import type { StoreFont } from "@/constants/fonts";
import type { ThemeConfig } from "@/types/theme";

const fontVariables: Record<StoreFont, string> = {
  "Work Sans": "var(--font-work-sans)",
  Fraunces: "var(--font-fraunces)",
  "DM Sans": "var(--font-dm-sans)",
  Lora: "var(--font-lora)",
};

export function getThemeStyle(theme: ThemeConfig): CSSProperties {
  return {
    "--store-primary": theme.general.primaryColor,
    "--store-secondary": theme.general.secondaryColor,
    "--store-background": theme.general.backgroundColor,
    "--store-body-font": fontVariables[theme.general.bodyFont],
    "--store-heading-font": "var(--font-fraunces)",
  } as CSSProperties;
}
