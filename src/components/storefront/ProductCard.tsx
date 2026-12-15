import type { Product } from "@/types/product";
import { StoreLink } from "@/components/storefront/StoreLink";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <StoreLink className="product-image-link group relative block aspect-[0.93] overflow-hidden bg-[#ece9df]" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
        <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.045]" src={product.imageUrl} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="quick-add" aria-hidden="true">＋</span>
      </StoreLink>
      <div className="product-details flex items-start justify-between gap-2 px-px py-3"><div><h3>{product.name}</h3><p>{product.category}</p></div><span className="product-price">${product.price}</span></div>
    </article>
  );
}
