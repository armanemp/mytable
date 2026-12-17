export function tryParseNumber(value: string): number | null {
  const trimmed = value.trim()
  if (!trimmed) return null

  // Normalize both Persian (۰-۹) and Arabic-Indic (٠-٩) digits.
  const normalizedDigits = trimmed
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))

  // Persian/Arabic thousands and decimal separators, percent and currency marks.
  const normalized = normalizedDigits
    .replace(/[٬,،\s]/g, '')
    .replace(/[٫]/g, '.')
    .replace(/[−﹣－]/g, '-')
    .replace(/[$%٪€£¥﷼]/g, '')

  const num = Number(normalized)
  return Number.isNaN(num) ? null : num
}
