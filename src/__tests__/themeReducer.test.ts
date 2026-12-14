import { describe, expect, it } from "vitest";
import { cloneDefaultTheme } from "@/data/defaultTheme";
import { products } from "@/data/products";
import { createInitialEditorState, themeReducer } from "@/context/ThemeEditorContext";
import { getVisibleProducts } from "@/utils/productSelection";

describe("themeReducer", () => {
  it("updates the store name without changing other settings", () => {
    const before = createInitialEditorState();
    const next = themeReducer(before, { type: "general", patch: { storeName: "Juniper Coffee" } });
    expect(next.theme.general.storeName).toBe("Juniper Coffee");
    expect(next.theme.general.primaryColor).toBe(before.theme.general.primaryColor);
    expect(next.theme.header).toEqual(before.theme.header);
  });

  it("updates both theme colors while preserving storefront settings", () => {
    const before = createInitialEditorState();
    const next = themeReducer(before, { type: "general", patch: { primaryColor: "#123456", secondaryColor: "#AABBCC" } });
    expect(next.theme.general).toEqual({ ...before.theme.general, primaryColor: "#123456", secondaryColor: "#AABBCC" });
  });

  it("toggles sections and preserves their content", () => {
    const before = createInitialEditorState();
    const next = themeReducer(before, { type: "toggle_section", section: "hero", enabled: false });
    expect(next.theme.hero.enabled).toBe(false);
    expect(next.theme.hero.heading).toBe(before.theme.hero.heading);
  });

  it("updates navigation labels and URLs", () => {
    const before = createInitialEditorState();
    const id = before.theme.header.navigation[0].id;
    const next = themeReducer(before, { type: "navigation", id, patch: { label: "Coffee", url: "/coffee" } });
    expect(next.theme.header.navigation[0]).toMatchObject({ id, label: "Coffee", url: "/coffee" });
    expect(next.theme.header.navigation).toHaveLength(3);
  });

  it("preserves selected products when the limit changes and reveals them again", () => {
    const before = createInitialEditorState();
    const originalIds = before.theme.featuredProducts.selectedProductIds;
    const reduced = themeReducer(before, { type: "set_product_limit", limit: 1 });
    expect(reduced.theme.featuredProducts.selectedProductIds).toEqual(originalIds);
    expect(getVisibleProducts(reduced.theme, products).map((product) => product.id)).toEqual([originalIds[0]]);
    const increased = themeReducer(reduced, { type: "set_product_limit", limit: 4 });
    expect(getVisibleProducts(increased.theme, products).map((product) => product.id)).toEqual(originalIds);
  });

  it("toggles product selection and clamps product limits", () => {
    const before = createInitialEditorState();
    const withoutFirst = themeReducer(before, { type: "toggle_product", id: "house-espresso" });
    expect(withoutFirst.theme.featuredProducts.selectedProductIds).not.toContain("house-espresso");
    expect(themeReducer(before, { type: "set_product_limit", limit: 99 }).theme.featuredProducts.productLimit).toBe(8);
    expect(themeReducer(before, { type: "set_product_limit", limit: 0 }).theme.featuredProducts.productLimit).toBe(1);
  });

  it("resets all theme fields and section order to defaults", () => {
    let state = createInitialEditorState();
    state = themeReducer(state, { type: "general", patch: { storeName: "Changed" } });
    state = themeReducer(state, { type: "reorder_sections", active: "footer", over: "hero" });
    const reset = themeReducer(state, { type: "reset" });
    expect(reset.theme).toEqual(cloneDefaultTheme());
  });

  it("groups successive edits into one undo step and supports redo", () => {
    let state = createInitialEditorState();
    state = themeReducer(state, { type: "general", patch: { storeName: "Ember" }, groupKey: "general.storeName" });
    state = themeReducer(state, { type: "general", patch: { storeName: "Ember &" }, groupKey: "general.storeName" });
    state = themeReducer(state, { type: "general", patch: { storeName: "Ember & Oak" }, groupKey: "general.storeName" });
    expect(state.past).toHaveLength(1);
    state = themeReducer(state, { type: "end_group" });
    state = themeReducer(state, { type: "undo" });
    expect(state.theme.general.storeName).toBe("Ember & Oak Coffee");
    state = themeReducer(state, { type: "redo" });
    expect(state.theme.general.storeName).toBe("Ember & Oak");
  });

  it("clears redo history after a new edit and caps history at 30 snapshots", () => {
    let state = createInitialEditorState();
    for (let index = 0; index < 35; index++) state = themeReducer(state, { type: "general", patch: { storeName: `Shop ${index}` } });
    expect(state.past).toHaveLength(30);
    state = themeReducer(state, { type: "undo" });
    expect(state.future).toHaveLength(1);
    state = themeReducer(state, { type: "general", patch: { storeName: "Fresh edit" } });
    expect(state.future).toHaveLength(0);
  });

  it("reorders sections without changing settings and ignores invalid or identical moves", () => {
    const before = createInitialEditorState();
    const moved = themeReducer(before, { type: "reorder_sections", active: "footer", over: "hero" });
    expect(moved.theme.sectionOrder).toEqual(["footer", "hero", "featuredProducts"]);
    expect(moved.theme.hero).toEqual(before.theme.hero);
    expect(themeReducer(before, { type: "reorder_sections", active: "invalid" as never, over: "footer" }).theme).toEqual(before.theme);
    expect(themeReducer(before, { type: "reorder_sections", active: "hero", over: "hero" })).toBe(before);
    expect(themeReducer(moved, { type: "undo" }).theme.sectionOrder).toEqual(before.theme.sectionOrder);
    expect(themeReducer(moved, { type: "undo" }).future[0].hero).toEqual(before.theme.hero);
    expect(themeReducer(themeReducer(moved, { type: "undo" }), { type: "redo" }).theme.sectionOrder).toEqual(moved.theme.sectionOrder);
  });
});
