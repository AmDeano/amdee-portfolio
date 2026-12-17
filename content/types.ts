// Typed content (no CMS). Every user-facing string exists in each shipped locale.
export type Localized = { en: string; fr: string };
export type Locale = keyof Localized;

export const pick = (value: Localized, locale: string): string => value[locale as Locale] ?? value.en;
