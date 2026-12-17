import type { FormatUtilStrategy } from '../formatUtilStrategy.types'
import { getCurrentIntlLocale } from '@/utils/locale/localeUtils'

export const autoNumberStrategy: FormatUtilStrategy = (value, rowIndex) => {
  if (value !== '') return value
  return new Intl.NumberFormat(getCurrentIntlLocale(), { maximumFractionDigits: 0 }).format((rowIndex ?? 0) + 1)
}
