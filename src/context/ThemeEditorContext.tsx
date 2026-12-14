"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import { cloneDefaultTheme } from "@/data/defaultTheme";
import { clearSavedTheme, loadTheme, saveThemeWhenReady } from "@/utils/storage";
import type { FooterSettings, GeneralSettings, HeaderSettings, HeroSettings, FeaturedProductsSettings, StoreSection, ThemeConfig } from "@/types/theme";

type EditorState = { theme: ThemeConfig; past: ThemeConfig[]; future: ThemeConfig[]; groupKey: string | null; loaded: boolean; storageError: string | null };
type Action =
  | { type: "hydrate"; theme: ThemeConfig; issue: string | null }
  | { type: "storage_error"; issue: string | null }
  | { type: "general"; patch: Partial<GeneralSettings>; groupKey?: string }
  | { type: "header"; patch: Partial<HeaderSettings>; groupKey?: string }
  | { type: "navigation"; id: string; patch: { label?: string; url?: string } }
  | { type: "add_navigation" }
  | { type: "remove_navigation"; id: string }
  | { type: "hero"; patch: Partial<HeroSettings>; groupKey?: string }
  | { type: "featured"; patch: Partial<FeaturedProductsSettings>; groupKey?: string }
  | { type: "footer"; patch: Partial<FooterSettings>; groupKey?: string }
  | { type: "toggle_product"; id: string }
  | { type: "set_product_limit"; limit: number }
  | { type: "toggle_section"; section: StoreSection; enabled: boolean }
  | { type: "reorder_sections"; active: StoreSection; over: StoreSection }
  | { type: "reset" }
  | { type: "end_group" }
  | { type: "undo" }
  | { type: "redo" };

const HISTORY_LIMIT = 30;

export function createInitialEditorState(theme: ThemeConfig = cloneDefaultTheme()): EditorState {
  return { theme, past: [], future: [], groupKey: null, loaded: false, storageError: null };
}

function recordTheme(state: EditorState, theme: ThemeConfig, groupKey?: string): EditorState {
  if (JSON.stringify(state.theme) === JSON.stringify(theme)) return state;
  const sameGroup = Boolean(groupKey && state.groupKey === groupKey);
  const past = sameGroup ? state.past : [...state.past, state.theme].slice(-HISTORY_LIMIT);
  return { ...state, theme, past, future: [], groupKey: groupKey ?? null };
}

export function themeReducer(state: EditorState, action: Action): EditorState {
  switch (action.type) {
    case "hydrate": return { ...createInitialEditorState(action.theme), loaded: true, storageError: action.issue };
    case "storage_error": return { ...state, storageError: action.issue };
    case "general": return recordTheme(state, { ...state.theme, general: { ...state.theme.general, ...action.patch } }, action.groupKey);
    case "header": return recordTheme(state, { ...state.theme, header: { ...state.theme.header, ...action.patch } }, action.groupKey);
    case "navigation": return recordTheme(state, { ...state.theme, header: { ...state.theme.header, navigation: state.theme.header.navigation.map((item) => item.id === action.id ? { ...item, ...action.patch } : item) } });
    case "add_navigation": {
      const id = `nav-${globalThis.crypto?.randomUUID?.() ?? Date.now()}`;
      return recordTheme(state, { ...state.theme, header: { ...state.theme.header, navigation: [...state.theme.header.navigation, { id, label: "New link", url: "/" }] } });
    }
    case "remove_navigation": return recordTheme(state, { ...state.theme, header: { ...state.theme.header, navigation: state.theme.header.navigation.filter((item) => item.id !== action.id) } });
    case "hero": return recordTheme(state, { ...state.theme, hero: { ...state.theme.hero, ...action.patch } }, action.groupKey);
    case "featured": return recordTheme(state, { ...state.theme, featuredProducts: { ...state.theme.featuredProducts, ...action.patch } }, action.groupKey);
    case "footer": return recordTheme(state, { ...state.theme, footer: { ...state.theme.footer, ...action.patch } }, action.groupKey);
    case "toggle_product": {
      const selected = state.theme.featuredProducts.selectedProductIds;
      const selectedProductIds = selected.includes(action.id) ? selected.filter((id) => id !== action.id) : [...selected, action.id];
      return recordTheme(state, { ...state.theme, featuredProducts: { ...state.theme.featuredProducts, selectedProductIds } });
    }
    case "set_product_limit": {
      const productLimit = Number.isFinite(action.limit) ? Math.max(1, Math.min(8, Math.round(action.limit))) : 1;
      return recordTheme(state, { ...state.theme, featuredProducts: { ...state.theme.featuredProducts, productLimit } });
    }
    case "toggle_section": {
      const field = action.section === "hero" ? "hero" : action.section === "featuredProducts" ? "featuredProducts" : "footer";
      return recordTheme(state, { ...state.theme, [field]: { ...state.theme[field], enabled: action.enabled } });
    }
    case "reorder_sections": {
      const order = [...state.theme.sectionOrder];
      const from = order.indexOf(action.active);
      const to = order.indexOf(action.over);
      if (from < 0 || to < 0 || from === to) return state;
      order.splice(from, 1);
      order.splice(to, 0, action.active);
      return recordTheme(state, { ...state.theme, sectionOrder: order });
    }
    case "reset": return recordTheme(state, cloneDefaultTheme());
    case "end_group": return state.groupKey ? { ...state, groupKey: null } : state;
    case "undo": {
      if (!state.past.length) return state;
      const theme = state.past[state.past.length - 1];
      return { ...state, theme, past: state.past.slice(0, -1), future: [state.theme, ...state.future].slice(0, HISTORY_LIMIT), groupKey: null };
    }
    case "redo": {
      if (!state.future.length) return state;
      const [theme, ...future] = state.future;
      return { ...state, theme, past: [...state.past, state.theme].slice(-HISTORY_LIMIT), future, groupKey: null };
    }
  }
}

interface ThemeEditorValue {
  theme: ThemeConfig;
  loaded: boolean;
  storageError: string | null;
  canUndo: boolean;
  canRedo: boolean;
  updateGeneral: (patch: Partial<GeneralSettings>, groupKey?: string) => void;
  updateHeader: (patch: Partial<HeaderSettings>, groupKey?: string) => void;
  updateNavigation: (id: string, patch: { label?: string; url?: string }) => void;
  addNavigation: () => void;
  removeNavigation: (id: string) => void;
  updateHero: (patch: Partial<HeroSettings>, groupKey?: string) => void;
  updateFeatured: (patch: Partial<FeaturedProductsSettings>, groupKey?: string) => void;
  updateFooter: (patch: Partial<FooterSettings>, groupKey?: string) => void;
  toggleProduct: (id: string) => void;
  setProductLimit: (limit: number) => void;
  toggleSection: (section: StoreSection, enabled: boolean) => void;
  reorderSections: (active: StoreSection, over: StoreSection) => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
}

const ThemeEditorContext = createContext<ThemeEditorValue | null>(null);

export function ThemeEditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => createInitialEditorState());
  const { loaded, storageError } = state;
  const groupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const result = loadTheme();
    dispatch({ type: "hydrate", theme: result.theme, issue: result.issue });
  }, []);

  useEffect(() => {
    try {
      if (!saveThemeWhenReady(loaded, state.theme)) return;
      if (state.storageError?.startsWith("Could not save")) dispatch({ type: "storage_error", issue: null });
    } catch {
      dispatch({ type: "storage_error", issue: "Could not save your theme. Check browser storage space and try again." });
    }
  }, [loaded, state.theme, state.storageError]);

  const grouped = useCallback((type: "general" | "header" | "hero" | "featured" | "footer", patch: object, groupKey?: string) => {
    if (groupTimer.current) clearTimeout(groupTimer.current);
    dispatch({ type, patch, groupKey } as Action);
    if (groupKey) groupTimer.current = setTimeout(() => dispatch({ type: "end_group" }), 650);
  }, []);

  const reset = useCallback(() => {
    try {
      clearSavedTheme();
      dispatch({ type: "storage_error", issue: null });
    } catch {
      dispatch({ type: "storage_error", issue: "Could not clear saved theme data. The defaults were restored in this session." });
    }
    dispatch({ type: "reset" });
  }, []);

  const value = useMemo<ThemeEditorValue>(() => ({
    theme: state.theme,
    loaded,
    storageError,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    updateGeneral: (patch, groupKey) => grouped("general", patch, groupKey),
    updateHeader: (patch, groupKey) => grouped("header", patch, groupKey),
    updateNavigation: (id, patch) => dispatch({ type: "navigation", id, patch }),
    addNavigation: () => dispatch({ type: "add_navigation" }),
    removeNavigation: (id) => dispatch({ type: "remove_navigation", id }),
    updateHero: (patch, groupKey) => grouped("hero", patch, groupKey),
    updateFeatured: (patch, groupKey) => grouped("featured", patch, groupKey),
    updateFooter: (patch, groupKey) => grouped("footer", patch, groupKey),
    toggleProduct: (id) => dispatch({ type: "toggle_product", id }),
    setProductLimit: (limit) => dispatch({ type: "set_product_limit", limit }),
    toggleSection: (section, enabled) => dispatch({ type: "toggle_section", section, enabled }),
    reorderSections: (active, over) => dispatch({ type: "reorder_sections", active, over }),
    reset,
    undo: () => dispatch({ type: "undo" }),
    redo: () => dispatch({ type: "redo" }),
  }), [state, loaded, storageError, grouped, reset]);

  return <ThemeEditorContext.Provider value={value}>{children}</ThemeEditorContext.Provider>;
}

export function useThemeEditorContext(): ThemeEditorValue {
  const value = useContext(ThemeEditorContext);
  if (!value) throw new Error("useThemeEditorContext must be used inside ThemeEditorProvider");
  return value;
}
