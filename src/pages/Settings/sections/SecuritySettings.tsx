import { ShieldCheck, LockKeyhole } from 'lucide-react'

import type { SecuritySettings as SecuritySettingsType } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsToggle from '../../../components/settings/SettingsToggle'

interface Props {
  security: SecuritySettingsType
  onUpdate: (field: keyof SecuritySettingsType, value: boolean) => void
  onPassword: () => void
}

const SecuritySettings = ({ security, onUpdate, onPassword }: Props) => {
  return (
    <SettingsCard
      title="Security Settings"
      description="Review and manage your account security preferences."
      icon={<ShieldCheck size={22} className="text-[var(--primary-color)]" />}
    >
      <SettingsToggle
        title="Two-Factor Authentication"
        description="Add another authentication step to your account."
        checked={security.twoFactorAuthentication}
        onChange={(value) => onUpdate('twoFactorAuthentication', value)}
      />

      <SettingsToggle
        title="Login Alerts"
        description="Receive alerts about account login activity."
        checked={security.loginAlerts}
        onChange={(value) => onUpdate('loginAlerts', value)}
      />

      <div className="mt-5 rounded-lg border border-slate-200 p-4 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <LockKeyhole size={23} className="text-[var(--primary-color)]" />

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">
              Password Management
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Password updates must be processed through the authenticated backend.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onPassword}
          className="mt-4 rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-90"
        >
          Change Password
        </button>
      </div>
    </SettingsCard>
  )
}

export default SecuritySettings
