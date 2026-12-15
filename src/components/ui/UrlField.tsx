"use client";

import { useState } from "react";
import { controlInputClass, SettingField } from "@/components/ui/SettingField";
import { validateExternalImageUrl, validateImageUrl, validateLinkUrl } from "@/utils/validation";

export function UrlField({ label, value, onChange, image = false, placeholder }: {
  label: string; value: string; onChange: (value: string) => void; image?: boolean; placeholder?: string;
}) {
  const [local, setLocal] = useState<{ source: string; draft: string; error: string | null; touched: boolean }>({ source: value, draft: value, error: null, touched: false });
  const draft = local.source === value ? local.draft : value;
  const error = local.source === value ? local.error : null;

  return (
    <SettingField label={label}>
      <input
        className={`${controlInputClass} ${error ? "control-invalid" : ""}`}
        type="url"
        value={draft}
        placeholder={placeholder ?? (image ? "https://example.com/image.jpg" : "/collections/coffee")}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          const next = event.target.value;
          const validated = image ? validateExternalImageUrl(next) : validateLinkUrl(next);
          if (validated !== null) {
            setLocal({ source: validated, draft: next, error: null, touched: local.touched });
            onChange(validated);
          } else {
            setLocal({ source: value, draft: next, error: local.touched ? (image ? "Enter an HTTP or HTTPS image URL." : "Use an HTTP(S), /path, or #fragment URL.") : null, touched: local.touched });
          }
        }}
        onBlur={() => {
          const isExistingUpload = image && draft === value && validateImageUrl(draft)?.startsWith("data:");
          const validated = isExistingUpload ? draft : image ? validateExternalImageUrl(draft) : validateLinkUrl(draft);
          if (validated === null) {
            setLocal({ source: value, draft, error: image ? "Enter an HTTP or HTTPS image URL." : "Use an HTTP(S), /path, or #fragment URL.", touched: true });
            return;
          }
          setLocal({ source: validated, draft, error: null, touched: true });
          onChange(validated);
        }}
      />
      {error && <span className="field-error">{error}</span>}
    </SettingField>
  );
}
