"use client";

import { ImageUploadControl } from "@/components/ui/ImageUploadControl";
import { PanelHeading, TextArea, TextInput, Toggle } from "@/components/ui/SettingField";
import { UrlField } from "@/components/ui/UrlField";
import { useThemeEditor } from "@/hooks/useThemeEditor";

export function HeroSettings() {
  const { theme, updateHero } = useThemeEditor();
  return (
    <div className="settings-content">
      <PanelHeading title="Hero section" description="Set the first message customers see." />
      <div className="setting-stack">
        <Toggle label="Show hero section" checked={theme.hero.enabled} onChange={(enabled) => updateHero({ enabled })} />
        <TextInput label="Heading" value={theme.hero.heading} onChange={(heading) => updateHero({ heading }, "hero.heading")} />
        <TextArea label="Subheading" value={theme.hero.subheading} onChange={(subheading) => updateHero({ subheading }, "hero.subheading")} />
        <UrlField label="Background image URL" value={theme.hero.backgroundImageUrl} image onChange={(backgroundImageUrl) => updateHero({ backgroundImageUrl, backgroundImageDataUrl: "" })} />
        <ImageUploadControl label="Upload hero image" onUploaded={(backgroundImageDataUrl) => updateHero({ backgroundImageDataUrl, backgroundImageUrl: "" })} />
        {(theme.hero.backgroundImageDataUrl || theme.hero.backgroundImageUrl) && <p className="helper-callout">A custom hero image is set. Uploading another image replaces it only after processing succeeds.</p>}
        <div className="setting-grid two-columns">
          <TextInput label="Button text" value={theme.hero.buttonText} onChange={(buttonText) => updateHero({ buttonText }, "hero.buttonText")} />
          <UrlField label="Button URL" value={theme.hero.buttonUrl} onChange={(buttonUrl) => updateHero({ buttonUrl })} />
        </div>
      </div>
    </div>
  );
}
