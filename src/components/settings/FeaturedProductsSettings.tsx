"use client";

import { products } from "@/data/products";
import { PanelHeading, TextInput, Toggle } from "@/components/ui/SettingField";
import { useThemeEditor } from "@/hooks/useThemeEditor";

export function FeaturedProductsSettings() {
  const { theme, updateFeatured, setProductLimit, toggleProduct } = useThemeEditor();
  return (
    <div className="settings-content">
      <PanelHeading title="Featured products" description="Choose the products shown in your storefront preview." />
      <div className="setting-stack">
        <Toggle label="Show featured products" checked={theme.featuredProducts.enabled} onChange={(enabled) => updateFeatured({ enabled })} />
        <TextInput label="Section heading" value={theme.featuredProducts.heading} onChange={(heading) => updateFeatured({ heading }, "featured.heading")} />
        <TextInput label="Product limit" type="number" min={1} max={8} step={1} value={theme.featuredProducts.productLimit} onChange={(value) => setProductLimit(Number(value))} onBlur={() => setProductLimit(theme.featuredProducts.productLimit)} />
        <p className="field-hint">Choose up to 8. Reducing the limit hides extra selected items without removing them.</p>
        <div className="subsection-heading"><h3>Product selection</h3><span>{theme.featuredProducts.selectedProductIds.length} selected</span></div>
        <div className="product-selection-list">
          {products.map((product) => {
            const selected = theme.featuredProducts.selectedProductIds.includes(product.id);
            return (
              <label className="product-selection" key={product.id}>
                <input type="checkbox" checked={selected} onChange={() => toggleProduct(product.id)} />
                <img src={product.imageUrl} alt="" />
                <span><strong>{product.name}</strong><small>{product.category}</small></span>
                <b>${product.price}</b>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
