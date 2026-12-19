// import { Settings, Bell, ShieldCheck, Palette, FileText } from 'lucide-react'

// import type { SettingsTab } from '../../types/settings.types'

// interface Props {
//   activeTab: SettingsTab
//   onChange: (tab: SettingsTab) => void
// }

// const tabs = [
//   { id: 'general', label: 'General', icon: Settings },
//   { id: 'notifications', label: 'Notifications', icon: Bell },
//   { id: 'security', label: 'Security', icon: ShieldCheck },
//   { id: 'appearance', label: 'Appearance', icon: Palette },
//   { id: 'system-logs', label: 'System Logs', icon: FileText },
// ] as const

// const SettingsTabs = ({ activeTab, onChange }: Props) => {
//   return (
//     <div className="flex gap-2 overflow-x-auto pb-2">
//       {tabs.map((tab) => {
//         const Icon = tab.icon
//         const active = activeTab === tab.id

//         return (
//           <button
//             key={tab.id}
//             type="button"
//             onClick={() => onChange(tab.id)}
//             className={`flex min-w-fit items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors duration-200 ${
//               active
//                 ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white shadow-sm'
//                 : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--primary-color)] hover:bg-[var(--primary-color-soft)] hover:text-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
//             }`}
//           >
//             <Icon size={18} />
//             {tab.label}
//           </button>
//         )
//       })}
//     </div>
//   )
// }

// export default SettingsTabs

import { Settings, Bell, ShieldCheck, Palette, Activity, Info, Headphones } from 'lucide-react'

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
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'about', label: 'About', icon: Info },
  { id: 'help', label: 'Help', icon: Headphones },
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
            type="button"
            onClick={() => onChange(tab.id)}
            className={`flex min-w-fit items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors duration-200 ${
              active
                ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--primary-color)] hover:bg-[var(--primary-color-soft)] hover:text-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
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
