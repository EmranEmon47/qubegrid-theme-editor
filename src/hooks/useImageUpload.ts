"use client";

import { useState } from "react";

const MAX_SOURCE_BYTES = 5 * 1024 * 1024;
const MAX_OUTPUT_BYTES = 1024 * 1024;
const MAX_DIMENSION = 1600;

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("The image could not be encoded.")), "image/jpeg", quality));
}

export function useImageUpload() {
  const [error, setError] = useState<string | null>(null);

  async function processImage(file: File): Promise<string | null> {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file such as JPEG, PNG, or WebP.");
      return null;
    }
    if (file.size > MAX_SOURCE_BYTES) {
      setError("That image is larger than 5 MB. Choose a smaller file.");
      return null;
    }

    let bitmap: ImageBitmap | null = null;
    try {
      bitmap = await createImageBitmap(file);
      let scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
      for (let attempt = 0; attempt < 8; attempt++) {
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error("This browser could not process the image.");
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        for (const quality of [0.9, 0.82, 0.74, 0.66, 0.58]) {
          const blob = await canvasToJpeg(canvas, quality);
          if (blob.size <= MAX_OUTPUT_BYTES) {
            const dataUrl = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("The image could not be read."));
              reader.onerror = () => reject(new Error("The image could not be read."));
              reader.readAsDataURL(blob);
            });
            return dataUrl;
          }
        }
        scale *= 0.8;
      }
      throw new Error("This image could not be compressed below 1 MB. Choose a smaller image.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "The image could not be processed. Choose another file.");
      return null;
    } finally {
      bitmap?.close();
    }
  }

  return { processImage, error, clearError: () => setError(null) };
}
