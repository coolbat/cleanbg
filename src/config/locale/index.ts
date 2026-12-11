// Locale display names for the language switcher UI.
// Locales themselves are defined in project.inlang/settings.json and
// exposed at runtime via @/paraglide/runtime.js (locales, baseLocale).
export const localeNames: Record<string, string> = {
  en: 'English',
  zh: '中文',
  es: 'Español',
  pt: 'Português (Brasil)',
  de: 'Deutsch',
  fr: 'Français',
  ja: '日本語',
  id: 'Bahasa Indonesia',
};

/** BCP 47 tags for Intl date formatting. */
export const localeIntlTags: Record<string, string> = {
  en: 'en-US',
  zh: 'zh-CN',
  es: 'es-419',
  pt: 'pt-BR',
  de: 'de-DE',
  fr: 'fr-FR',
  ja: 'ja-JP',
  id: 'id-ID',
};
