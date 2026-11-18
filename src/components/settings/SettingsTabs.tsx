import { Settings, Bell, ShieldCheck, Palette, FileText } from 'lucide-react'

import type { SettingsTab } from '../../types/settings.types'

interface Props {
  activeTab: SettingsTab
  onChange: (tab: SettingsTab) => void
}

const tabs = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'system-logs', label: 'System Logs', icon: FileText },
] as const

const SettingsTabs = ({ activeTab, onChange }: Props) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const active = activeTab === tab.id

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex min-w-fit items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
              active
                ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50'
            }`}
          >
            <Icon size={18} />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

export default SettingsTabs
