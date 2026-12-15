export const STORE_FONTS = ["Work Sans", "Fraunces", "DM Sans", "Lora"] as const;

export type StoreFont = (typeof STORE_FONTS)[number];
