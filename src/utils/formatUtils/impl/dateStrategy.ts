import { locale } from '@/config/locale/localesConfig'
import { getCurrentIntlLocale } from '@/utils/locale/localeUtils'
import type { FormatUtilStrategy } from '../formatUtilStrategy.types'

export const dateStrategy: FormatUtilStrategy = (value) => {
  const trimmed = value.trim()
  if (!trimmed) return value
  const normalizedDigits = trimmed
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
  const timestamp = Date.parse(normalizedDigits)
  if (Number.isNaN(timestamp)) return value
  return new Intl.DateTimeFormat(getCurrentIntlLocale(), {
    month: locale.dateMonth,
    day: locale.dateDay,
    year: locale.dateYear,
  }).format(timestamp)
}
