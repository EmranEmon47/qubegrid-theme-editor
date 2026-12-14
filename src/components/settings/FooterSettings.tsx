"use client";

import { PanelHeading, TextArea, TextInput, Toggle } from "@/components/ui/SettingField";
import { UrlField } from "@/components/ui/UrlField";
import { useThemeEditor } from "@/hooks/useThemeEditor";

export function FooterSettings() {
  const { theme, updateFooter } = useThemeEditor();
  const updateSocial = (id: string, patch: { label?: string; url?: string }) => updateFooter({ socialLinks: theme.footer.socialLinks.map((item) => item.id === id ? { ...item, ...patch } : item) });
  return (
    <div className="settings-content">
      <PanelHeading title="Footer" description="Add a short brand note and social destinations." />
      <div className="setting-stack">
        <Toggle label="Show footer" checked={theme.footer.enabled} onChange={(enabled) => updateFooter({ enabled })} />
        <TextArea label="Description" value={theme.footer.description} onChange={(description) => updateFooter({ description }, "footer.description")} />
        <div className="subsection-heading"><h3>Social links</h3><button className="text-button" type="button" onClick={() => updateFooter({ socialLinks: [...theme.footer.socialLinks, { id: `social-${Date.now()}`, label: "New social link", url: "https://example.com" }] })}>＋ Add</button></div>
        {theme.footer.socialLinks.map((item) => (
          <div className="social-editor-row" key={item.id}>
            <TextInput label="Label" value={item.label} onChange={(label) => updateSocial(item.id, { label })} />
            <UrlField label="URL" value={item.url} onChange={(url) => updateSocial(item.id, { url })} />
            <button className="text-button danger-text" type="button" onClick={() => updateFooter({ socialLinks: theme.footer.socialLinks.filter((link) => link.id !== item.id) })}>Remove</button>
          </div>
        ))}
        <TextInput label="Copyright text" value={theme.footer.copyrightText} onChange={(copyrightText) => updateFooter({ copyrightText }, "footer.copyrightText")} />
      </div>
    </div>
  );
}
