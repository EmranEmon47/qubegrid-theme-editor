import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cloneDefaultTheme } from "@/data/defaultTheme";
import { clearSavedTheme, loadTheme, saveTheme, saveThemeWhenReady } from "@/utils/storage";

const KEY = "qubegrid-theme-editor";

function createStorage() {
  const values = new Map<string, string>();
  return {
    values,
    getItem: vi.fn((key: string) => values.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => { values.set(key, value); }),
    removeItem: vi.fn((key: string) => { values.delete(key); }),
  };
}

describe("theme storage", () => {
  let storage: ReturnType<typeof createStorage>;

  beforeEach(() => {
    storage = createStorage();
    vi.stubGlobal("window", { localStorage: storage });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("loads a valid versioned theme", () => {
    const theme = cloneDefaultTheme();
    theme.general.storeName = "Saved Coffee";
    storage.values.set(KEY, JSON.stringify({ version: 1, theme }));
    expect(loadTheme()).toEqual({ theme, issue: null });
  });

  it("returns defaults when storage is empty", () => {
    expect(loadTheme()).toEqual({ theme: cloneDefaultTheme(), issue: null });
  });

  it("recovers from malformed JSON and invalid structures", () => {
    storage.values.set(KEY, "{");
    expect(loadTheme().theme).toEqual(cloneDefaultTheme());
    expect(loadTheme().issue).toMatch(/default theme/i);
    storage.values.set(KEY, JSON.stringify({ version: 1, theme: { general: {} } }));
    expect(loadTheme().theme).toEqual(cloneDefaultTheme());
    storage.values.set(KEY, JSON.stringify({ version: 99, theme: cloneDefaultTheme() }));
    expect(loadTheme().theme).toEqual(cloneDefaultTheme());
  });

  it("does not save defaults before storage hydration completes", () => {
    const theme = cloneDefaultTheme();
    expect(saveThemeWhenReady(false, theme)).toBe(false);
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(saveThemeWhenReady(true, theme)).toBe(true);
    expect(storage.setItem).toHaveBeenCalledOnce();
  });

  it("persists processed image data URLs and rejects temporary blob URLs", () => {
    const theme = cloneDefaultTheme();
    theme.hero.backgroundImageDataUrl = "data:image/jpeg;base64,SGVsbG8=";
    saveTheme(theme);
    expect(loadTheme().theme.hero.backgroundImageDataUrl).toBe("data:image/jpeg;base64,SGVsbG8=");
    theme.hero.backgroundImageDataUrl = "blob:https://localhost/temporary";
    expect(() => saveTheme(theme)).toThrow(/temporary image URLs/i);
  });

  it("handles storage read, write, and clear exceptions safely", () => {
    storage.getItem.mockImplementation(() => { throw new Error("blocked"); });
    expect(loadTheme()).toMatchObject({ theme: cloneDefaultTheme(), issue: expect.any(String) });
    storage.setItem.mockImplementation(() => { throw new Error("quota"); });
    expect(() => saveTheme(cloneDefaultTheme())).toThrow("quota");
    storage.removeItem.mockImplementation(() => { throw new Error("blocked"); });
    expect(() => clearSavedTheme()).toThrow("blocked");
  });
});
