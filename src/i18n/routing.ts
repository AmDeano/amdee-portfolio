import { defineRouting } from "next-intl/routing";

// Add "de" / "ar" here (and a messages/<locale>.json) to ship a new language.
export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];

// Right-to-left locales; used for <html dir>. Ready for Arabic.
const rtlLocales: readonly string[] = ["ar"];
export const dirOf = (locale: string) => (rtlLocales.includes(locale) ? "rtl" : "ltr");
