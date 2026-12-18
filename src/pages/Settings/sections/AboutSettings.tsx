import { Info } from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'
import SystemInformation from '../../../components/settings/SystemInformation'

const AboutSettings = () => {
  return (
    <SettingsCard
      title="About DOSTH"
      description="Application information and system details."
      icon={<Info size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">DOSTH Admin Panel</h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Together for a Better Community
          </p>
        </div>

        <SystemInformation />
      </div>
    </SettingsCard>
  )
}

export default AboutSettings
