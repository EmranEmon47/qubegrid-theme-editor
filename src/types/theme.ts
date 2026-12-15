import type { StoreFont } from "@/constants/fonts";

export type { StoreFont } from "@/constants/fonts";
export type StoreSection = "hero" | "featuredProducts" | "footer";

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  bodyFont: StoreFont;
}

export interface NavigationItem {
  id: string;
  label: string;
  url: string;
}

export interface HeaderSettings {
  logoUrl: string;
  navigation: NavigationItem[];
  announcementEnabled: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  backgroundImageDataUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productLimit: number;
  selectedProductIds: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface FooterSettings {
  enabled: boolean;
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
}
