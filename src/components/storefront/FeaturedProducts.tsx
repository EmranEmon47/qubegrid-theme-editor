import { products } from "@/data/products";
import type { ThemeConfig } from "@/types/theme";
import { ProductCard } from "@/components/storefront/ProductCard";
import { StoreLink } from "@/components/storefront/StoreLink";
import { getVisibleProducts } from "@/utils/productSelection";

export function FeaturedProducts({ theme }: { theme: ThemeConfig }) {
  const selected = getVisibleProducts(theme, products);

  return (
    <section className="store-products">
      <div className="products-heading-row">
        <div><span className="eyebrow">The good stuff</span><h2>{theme.featuredProducts.heading}</h2></div>
        <StoreLink className="view-all-link" href="/collections/coffee">Shop all coffee <span aria-hidden="true">↗</span></StoreLink>
      </div>
      {selected.length ? <div className="product-grid">{selected.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <p className="empty-products">Select products in the editor to show them here.</p>}
    </section>
  );
}
