"use client";

import { useRef } from "react";
import { useImageUpload } from "@/hooks/useImageUpload";

export function ImageUploadControl({ label, onUploaded }: { label: string; onUploaded: (dataUrl: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { processImage, error } = useImageUpload();
  return (
    <div className="upload-control">
      <button className="small-button" type="button" onClick={() => inputRef.current?.click()}>{label}</button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="visually-hidden"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          const dataUrl = await processImage(file);
          if (dataUrl) onUploaded(dataUrl);
          event.target.value = "";
        }}
      />
      <span className="upload-note">Image file · max 5 MB source</span>
      {error && <span className="field-error upload-error" role="alert">{error}</span>}
    </div>
  );
}
