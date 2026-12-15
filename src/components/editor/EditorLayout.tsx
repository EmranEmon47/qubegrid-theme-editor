"use client";

import { useEffect, useRef, useState } from "react";
import { CustomizationPanel } from "@/components/editor/CustomizationPanel";
import { StorefrontPreview, type PreviewMode } from "@/components/editor/StorefrontPreview";
import { useThemeEditor } from "@/hooks/useThemeEditor";

function ResetDialog({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    cancelRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => { window.removeEventListener("keydown", handleKeyDown); previousFocus?.focus(); };
  }, [onCancel]);
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
      <section ref={dialogRef} className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="reset-title" aria-describedby="reset-description" tabIndex={-1}>
        <div className="dialog-icon">↺</div>
        <h2 id="reset-title">Reset your storefront?</h2>
        <p id="reset-description">This restores all theme settings and sections to the Ember &amp; Oak defaults. Your current changes will be replaced.</p>
        <div className="dialog-actions"><button ref={cancelRef} className="toolbar-button" type="button" onClick={onCancel}>Keep editing</button><button className="reset-confirm-button" type="button" onClick={onConfirm}>Reset theme</button></div>
      </section>
    </div>
  );
}

export function EditorLayout() {
  const { loaded, storageError, canUndo, canRedo, undo, redo, reset } = useThemeEditor();
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [confirmReset, setConfirmReset] = useState(false);

  if (!loaded) return <main className="editor-loading"><span className="loading-mark">◈</span><p>Opening your storefront…</p></main>;

  return (
    <main className="editor-shell">
      <header className="editor-toolbar">
        <div className="toolbar-brand"><span className="toolbar-logo">Q</span><div><strong>QubeGrid</strong><span>Theme editor</span></div></div>
        <div className="toolbar-divider" />
        <div className="toolbar-project"><span className="store-status-mark">◈</span><div><strong>Ember &amp; Oak Coffee</strong><span>Online store · Draft theme</span></div></div>
        <div className="toolbar-spacer" />
        <div className="history-actions" aria-label="Editing history">
          <button className="toolbar-icon-button" type="button" aria-label="Undo" title="Undo" disabled={!canUndo} onClick={undo}>↶</button>
          <button className="toolbar-icon-button" type="button" aria-label="Redo" title="Redo" disabled={!canRedo} onClick={redo}>↷</button>
        </div>
        <div className="toolbar-divider" />
        <span className={`save-status ${storageError?.startsWith("Could not save") ? "save-status-error" : ""}`}><span />{storageError?.startsWith("Could not save") ? "Save issue" : "Saved locally"}</span>
        <button className="toolbar-button reset-button" type="button" onClick={() => setConfirmReset(true)}>Reset</button>
        <button className="toolbar-button preview-open-button" type="button" onClick={() => document.querySelector(".preview-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Preview <span>↗</span></button>
        <a className="toolbar-button full-preview-button" href="/preview" target="_blank" rel="noopener noreferrer" aria-label="View full screen">View full screen <span aria-hidden="true">⛶</span></a>
      </header>

      <div className="editor-workspace">
        <CustomizationPanel />
        <section className="preview-workspace" aria-label="Storefront preview">
          <div className="preview-toolbar">
            <div className="preview-breadcrumb"><span>Online store</span><b>/</b><strong>Home page</strong></div>
            <div className="preview-mode-switch" role="group" aria-label="Preview size">
              <button type="button" className={previewMode === "desktop" ? "selected" : ""} aria-pressed={previewMode === "desktop"} onClick={() => setPreviewMode("desktop")}><span aria-hidden="true">▱</span> Desktop</button>
              <button type="button" className={previewMode === "mobile" ? "selected" : ""} aria-pressed={previewMode === "mobile"} onClick={() => setPreviewMode("mobile")}><span aria-hidden="true">▯</span> Mobile</button>
            </div>
          </div>
          {storageError && <div className="storage-alert" role="status">{storageError}</div>}
          <StorefrontPreview mode={previewMode} />
          <div className="preview-bottom-note"><span>●</span> Previewing the home page <i>·</i> {previewMode === "desktop" ? "Desktop" : "Mobile"} layout</div>
        </section>
      </div>
      {confirmReset && <ResetDialog onCancel={() => setConfirmReset(false)} onConfirm={() => { reset(); setConfirmReset(false); }} />}
    </main>
  );
}
