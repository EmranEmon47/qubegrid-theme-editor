import type { Product } from "@/types/product";
import { StoreLink } from "@/components/storefront/StoreLink";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <StoreLink className="product-image-link" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="quick-add" aria-hidden="true">＋</span>
      </StoreLink>
      <div className="product-details"><div><h3>{product.name}</h3><p>{product.category}</p></div><span className="product-price">${product.price}</span></div>
    </article>
  );
}
