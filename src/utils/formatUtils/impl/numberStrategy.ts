import type { FormatUtilStrategy } from '../formatUtilStrategy.types'
import { getCurrentIntlLocale } from '@/utils/locale/localeUtils'
import { tryParseNumber } from '../utils'

export const numberStrategy: FormatUtilStrategy = (value) => {
  const num = tryParseNumber(value)
  if (num === null) return value
  return new Intl.NumberFormat(getCurrentIntlLocale(), {
    maximumFractionDigits: 6,
  }).format(num)
}
