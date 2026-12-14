"use client";

import { useThemeEditorContext } from "@/context/ThemeEditorContext";

export function useThemeEditor() {
  return useThemeEditorContext();
}
