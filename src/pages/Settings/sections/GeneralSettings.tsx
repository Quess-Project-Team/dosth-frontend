import { Settings as SettingsIcon } from 'lucide-react'

import type {
  AdminProfile,
  GeneralSettings as GeneralSettingsType,
} from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsInput from '../../../components/settings/SettingsInput'
import ProfileCard from '../../../components/settings/ProfileCard'
import QuickActions from '../../../components/settings/QuickActions'

interface Props {
  profile: AdminProfile
  general: GeneralSettingsType
  onEditProfile: () => void
  onUpdateGeneral: (field: keyof GeneralSettingsType, value: string) => void
  onPassword: () => void
  onActivity: () => void
  onSystem: () => void
}

const GeneralSettings = ({
  profile,
  general,
  onEditProfile,
  onUpdateGeneral,
  onPassword,
  onActivity,
  onSystem,
}: Props) => {
  return (
    <div className="grid items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_250px]">
      {/* Left: Admin Profile */}
      <div>
        <ProfileCard profile={profile} onEdit={onEditProfile} />
      </div>

      {/* Middle: General Settings */}
      <div>
        <SettingsCard
          title="General Settings"
          description="Configure basic application settings"
          icon={<SettingsIcon size={22} className="text-[var(--primary-color)]" />}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <SettingsInput
              label="Application Name"
              value={general.applicationName}
              onChange={(value) => onUpdateGeneral('applicationName', value)}
            />

            <SettingsInput
              label="Tagline"
              value={general.tagline}
              onChange={(value) => onUpdateGeneral('tagline', value)}
            />

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Default Language
              </label>

              <select
                value={general.language}
                onChange={(e) => onUpdateGeneral('language', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Odia</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Time Zone
              </label>

              <select
                value={general.timezone}
                onChange={(e) => onUpdateGeneral('timezone', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option>IST (UTC +05:30)</option>
                <option>UTC</option>
              </select>
            </div>
          </div>
        </SettingsCard>
      </div>

      {/* Right: Quick Actions */}
      <div>
        <QuickActions onPassword={onPassword} onLogs={onActivity} onSystem={onSystem} />
      </div>
    </div>
  )
}

export default GeneralSettings
