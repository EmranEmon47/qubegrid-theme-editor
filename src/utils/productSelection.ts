import type { Product } from "@/types/product";
import type { ThemeConfig } from "@/types/theme";

export function getVisibleProducts(theme: ThemeConfig, catalog: Product[]): Product[] {
  return theme.featuredProducts.selectedProductIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is Product => product !== undefined)
    .slice(0, theme.featuredProducts.productLimit);
}
