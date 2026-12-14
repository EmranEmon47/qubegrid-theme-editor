"use client";

import { useState } from "react";
import { SettingField } from "@/components/ui/SettingField";
import { validateImageUrl, validateLinkUrl } from "@/utils/validation";

export function UrlField({ label, value, onChange, image = false, placeholder }: {
  label: string; value: string; onChange: (value: string) => void; image?: boolean; placeholder?: string;
}) {
  const [local, setLocal] = useState<{ source: string; draft: string; error: string | null }>({ source: value, draft: value, error: null });
  const draft = local.source === value ? local.draft : value;
  const error = local.source === value ? local.error : null;

  return (
    <SettingField label={label}>
      <input
        className={`control-input ${error ? "control-invalid" : ""}`}
        type="url"
        value={draft}
        placeholder={placeholder ?? (image ? "https://example.com/image.jpg" : "/collections/coffee")}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          const next = event.target.value;
          const validated = image ? validateImageUrl(next) : validateLinkUrl(next);
          if (validated !== null) {
            setLocal({ source: validated, draft: next, error: null });
            onChange(validated);
          } else {
            setLocal({ source: value, draft: next, error: image ? "Enter an HTTP or HTTPS image URL." : "Use an HTTP(S), /path, or #fragment URL." });
          }
        }}
        onBlur={() => { if (error) setLocal({ source: value, draft: value, error: null }); }}
      />
      {error && <span className="field-error">{error}</span>}
    </SettingField>
  );
}
