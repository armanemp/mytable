import i18n from 'i18next'

export function getCurrentLanguage(): string {
  return (i18n.resolvedLanguage ?? i18n.language ?? 'en').split('-')[0] || 'en'
}

export function isRtlLanguage(): boolean {
  return ['ar', 'fa', 'he', 'ur'].includes(getCurrentLanguage())
}

export function getCurrentIntlLocale(): string {
  return getCurrentLanguage() === 'fa' ? 'fa-IR' : 'en-US'
}
