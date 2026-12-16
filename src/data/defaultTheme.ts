import type { ThemeConfig } from "@/types/theme";

export const defaultTheme: ThemeConfig = {
  general: {
    storeName: "Ember & Oak Coffee",
    primaryColor: "#2F4A3A",
    secondaryColor: "#C8742F",
    backgroundColor: "#F7F3EA",
    bodyFont: "Work Sans",
  },
  header: {
    logoUrl: "",
    navigation: [
      { id: "nav-shop", label: "Shop", url: "/collections/coffee" },
      { id: "nav-story", label: "Our story", url: "/pages/our-story" },
      { id: "nav-journal", label: "Journal", url: "/blogs/journal" },
    ],
    announcementEnabled: true,
    announcementText: "Roasted in small batches · Free shipping over $50",
  },
  hero: {
    enabled: true,
    heading: "A slower kind of morning.",
    subheading:
      "Thoughtfully sourced coffee, roasted fresh and made for the moments that matter.",
    backgroundImageUrl: "",
    backgroundImageDataUrl: "",
    buttonText: "Explore our coffee",
    buttonUrl: "/collections/coffee",
  },
  featuredProducts: {
    enabled: true,
    heading: "Find your daily ritual",
    productLimit: 4,
    selectedProductIds: [
      "house-espresso",
      "morning-light",
      "cedar-decaf",
      "origin-box",
    ],
  },
  footer: {
    enabled: true,
    description:
      "Good coffee, made with care. Roasted weekly in the foothills of the Pacific Northwest.",
    socialLinks: [
      {
        id: "social-Linkedin",
        label: "Linkedin",
        url: "https://www.linkedin.com/in/abdullah-al-emran-emon/",
      },
      {
        id: "social-Github",
        label: "Github",
        url: "https://github.com/EmranEmon47",
      },
    ],
    copyrightText: "© 2026 Ember & Oak Coffee. All rights reserved.",
  },
};

export function cloneDefaultTheme(): ThemeConfig {
  return structuredClone(defaultTheme);
}
