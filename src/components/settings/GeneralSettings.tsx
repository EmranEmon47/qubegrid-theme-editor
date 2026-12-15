"use client";

import { useThemeEditor } from "@/hooks/useThemeEditor";
import { ColorField, PanelHeading, SelectInput, TextInput } from "@/components/ui/SettingField";
import { STORE_FONTS } from "@/constants/fonts";

export function GeneralSettings() {
  const { theme, updateGeneral } = useThemeEditor();
  return (
      <div className="settings-content px-6 py-[22px] max-[760px]:px-[18px] max-[760px]:py-[17px]">
      <PanelHeading title="General" description="Set the store identity and visual foundation." />
      <div className="setting-stack flex flex-col gap-[17px] max-[760px]:gap-[14px]">
        <TextInput label="Store name" value={theme.general.storeName} onChange={(storeName) => updateGeneral({ storeName }, "general.storeName")} />
        <div className="setting-grid two-columns">
          <ColorField label="Primary color" value={theme.general.primaryColor} onChange={(primaryColor) => updateGeneral({ primaryColor }, "general.primaryColor")} />
          <ColorField label="Secondary color" value={theme.general.secondaryColor} onChange={(secondaryColor) => updateGeneral({ secondaryColor }, "general.secondaryColor")} />
        </div>
        <SelectInput label="Storefront font" value={theme.general.bodyFont} options={[...STORE_FONTS]} onChange={(font) => updateGeneral({ bodyFont: font as typeof theme.general.bodyFont })} />
        <p className="helper-callout">Fraunces remains the heading face. This selection changes storefront body text and controls.</p>
      </div>
    </div>
  );
}
