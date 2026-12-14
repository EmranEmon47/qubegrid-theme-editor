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

export function isSafeExternalUrl(value: string): boolean {
  return validateLinkUrl(value) !== null;
}

export function isValidHexColor(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value);
}
