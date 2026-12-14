"use client";

import { useThemeEditor } from "@/hooks/useThemeEditor";
import { ColorField, PanelHeading, SelectInput, TextInput } from "@/components/ui/SettingField";

export function GeneralSettings() {
  const { theme, updateGeneral } = useThemeEditor();
  return (
    <div className="settings-content">
      <PanelHeading title="General" description="Set the store identity and visual foundation." />
      <div className="setting-stack">
        <TextInput label="Store name" value={theme.general.storeName} onChange={(storeName) => updateGeneral({ storeName }, "general.storeName")} />
        <div className="setting-grid two-columns">
          <ColorField label="Primary color" value={theme.general.primaryColor} onChange={(primaryColor) => updateGeneral({ primaryColor })} />
          <ColorField label="Secondary color" value={theme.general.secondaryColor} onChange={(secondaryColor) => updateGeneral({ secondaryColor })} />
        </div>
        <SelectInput label="Storefront font" value={theme.general.bodyFont} options={["Work Sans", "Fraunces", "DM Sans", "Lora"]} onChange={(font) => updateGeneral({ bodyFont: font as typeof theme.general.bodyFont })} />
        <p className="helper-callout">Fraunces remains the heading face. This selection changes storefront body text and controls.</p>
      </div>
    </div>
  );
}
