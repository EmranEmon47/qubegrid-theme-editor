"use client";

import { ImageUploadControl } from "@/components/ui/ImageUploadControl";
import { PanelHeading, TextInput, Toggle } from "@/components/ui/SettingField";
import { UrlField } from "@/components/ui/UrlField";
import { useThemeEditor } from "@/hooks/useThemeEditor";

export function HeaderSettings() {
  const { theme, updateHeader, updateNavigation, addNavigation, removeNavigation } = useThemeEditor();
  return (
      <div className="settings-content px-6 py-[22px] max-[760px]:px-[18px] max-[760px]:py-[17px]">
      <PanelHeading title="Header" description="Update your logo, announcement, and store links." />
      <div className="setting-stack flex flex-col gap-[17px] max-[760px]:gap-[14px]">
        <UrlField label="Logo image URL" value={theme.header.logoUrl} image onChange={(logoUrl) => updateHeader({ logoUrl }, "header.logoUrl")} />
        <ImageUploadControl label="Upload logo" onUploaded={(logoUrl) => updateHeader({ logoUrl })} />
        <Toggle label="Show announcement bar" checked={theme.header.announcementEnabled} onChange={(announcementEnabled) => updateHeader({ announcementEnabled })} />
        {theme.header.announcementEnabled && <TextInput label="Announcement text" value={theme.header.announcementText} onChange={(announcementText) => updateHeader({ announcementText }, "header.announcementText")} />}
        <div className="subsection-heading"><h3>Navigation</h3><span>{theme.header.navigation.length} links</span></div>
        {theme.header.navigation.map((item, index) => (
          <div className="navigation-editor-row" key={item.id}>
            <div className="navigation-row-top"><span>Link {index + 1}</span><button className="icon-button danger" type="button" aria-label={`Remove ${item.label} link`} onClick={() => removeNavigation(item.id)}>×</button></div>
            <TextInput label="Label" value={item.label} onChange={(label) => updateNavigation(item.id, { label }, `navigation.${item.id}.label`)} />
            <UrlField label="Link URL" value={item.url} onChange={(url) => updateNavigation(item.id, { url }, `navigation.${item.id}.url`)} />
          </div>
        ))}
        <button className="add-button" type="button" onClick={addNavigation}>＋ Add navigation link</button>
      </div>
    </div>
  );
}
