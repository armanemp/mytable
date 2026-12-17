import { Settings, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { MobileFloatingActionsProps } from './MobileFloatingActions.types'
import { IconButton } from '../../ui/IconButton/IconButton'

export function MobileFloatingActions({ onOpenSettings, onOpenPresets }: MobileFloatingActionsProps): ReactNode {
  const { t } = useTranslation()
  return (
    <>
      <div className="fixed bottom-4 z-20 md:hidden" style={{ insetInlineStart: '1rem' }}>
        <IconButton
          aria-label={t('aria.openSettings')}
          className="rounded-full border border-border bg-white shadow-sm"
          icon={<Settings size={18} aria-hidden="true" />}
          onClick={onOpenSettings}
        />
      </div>
      <div className="fixed bottom-4 z-20 md:hidden" style={{ insetInlineEnd: '1rem' }}>
        <IconButton
          aria-label={t('aria.openPresets')}
          className="rounded-full border border-border bg-white shadow-sm"
          icon={<Sparkles size={18} aria-hidden="true" />}
          onClick={onOpenPresets}
        />
      </div>
    </>
  )
}
