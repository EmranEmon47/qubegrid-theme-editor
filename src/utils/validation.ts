const relativeUrlPattern = /^(?:\/(?!\/)[^\s]*|#[^\s]*|\?[^\s]*)$/;

export function validateLinkUrl(value: string): string | null {
  const input = value.trim();
  if (!input) return "";
  if (relativeUrlPattern.test(input)) return input;

  try {
    const parsed = new URL(input);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? input : null;
  } catch {
    return null;
  }
}

export function validateImageUrl(value: string): string | null {
  const input = value.trim();
  if (!input) return "";
  if (/^data:image\/jpeg;base64,[a-z\d+/]+=*$/i.test(input)) return input;

  try {
    const parsed = new URL(input);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? input : null;
  } catch {
    return null;
  }
}

export function validateExternalImageUrl(value: string): string | null {
  const valid = validateImageUrl(value);
  return valid?.startsWith("data:") ? null : valid;
}
