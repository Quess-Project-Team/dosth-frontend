// import {
//   Settings,
//   Bell,
//   ShieldCheck,
//   Palette,
//   Activity,
//   Info,
//   Headphones,
// } from 'lucide-react'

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
//   { id: 'activity', label: 'Activity', icon: Activity },
//   { id: 'about', label: 'About', icon: Info },
//   { id: 'help', label: 'Help', icon: Headphones },
// ] as const

// const SettingsTabs = ({ activeTab, onChange }: Props) => {
//   return (
//     <div
//       className="
//         flex gap-2 overflow-x-auto rounded-2xl
//         border border-[#E9E5F2] bg-white/90
//         p-2 shadow-sm
//         dark:border-[#39354F] dark:bg-[#211F32]
//       "
//     >
//       {tabs.map((tab) => {
//         const Icon = tab.icon
//         const active = activeTab === tab.id

//         return (
//           <button
//             key={tab.id}
//             type="button"
//             onClick={() => onChange(tab.id)}
//             aria-current={active ? 'page' : undefined}
//             className={`
//               flex min-w-fit items-center justify-center gap-2
//               rounded-xl border px-5 py-3
//               text-sm font-semibold
//               transition-all duration-200
//               focus:outline-none focus-visible:ring-2
//               focus-visible:ring-[var(--primary-color)]
//               focus-visible:ring-offset-2
//               dark:focus-visible:ring-offset-[#211F32]
//               ${
//                 active
//                   ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white shadow-md'
//                   : 'border-transparent bg-transparent text-[#77748D] hover:border-[var(--primary-color)] hover:bg-[var(--primary-color-soft)] hover:text-[var(--primary-color)] dark:text-[#AAA5C0] dark:hover:border-[var(--primary-color)] dark:hover:bg-[var(--primary-color-soft)] dark:hover:text-[var(--primary-color)]'
//               }
//             `}
//           >
//             <Icon size={18} strokeWidth={1.8} />
//             {tab.label}
//           </button>
//         )
//       })}
//     </div>
//   )
// }

// export default SettingsTabs

// import {
//   Settings,
//   Bell,
//   ShieldCheck,
//   Palette,
//   Activity,
//   Info,
//   Headphones,
// } from 'lucide-react'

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
//   { id: 'activity', label: 'Activity', icon: Activity },
//   { id: 'about', label: 'About', icon: Info },
//   { id: 'help', label: 'Help', icon: Headphones },
// ] as const

// const SettingsTabs = ({ activeTab, onChange }: Props) => {
//   return (
//     <nav
//       aria-label="Settings navigation"
//       className="
//         w-full overflow-x-auto rounded-2xl
//         border border-slate-200 bg-white p-2
//         shadow-sm transition-colors duration-200
//         dark:border-slate-800 dark:bg-slate-900
//       "
//     >
//       <div className="flex min-w-max items-center gap-1.5">
//         {tabs.map((tab) => {
//           const Icon = tab.icon
//           const active = activeTab === tab.id

//           return (
//             <button
//               key={tab.id}
//               type="button"
//               onClick={() => onChange(tab.id)}
//               aria-current={active ? 'page' : undefined}
//               aria-pressed={active}
//               className={`
//                 relative flex min-w-fit items-center justify-center
//                 gap-2 rounded-xl border px-4 py-3
//                 text-sm font-semibold whitespace-nowrap
//                 transition-all duration-200
//                 focus-visible:outline-none
//                 focus-visible:ring-2
//                 focus-visible:ring-[var(--primary-color)]
//                 focus-visible:ring-offset-2
//                 dark:focus-visible:ring-offset-slate-900
//                 ${
//                   active
//                     ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white shadow-sm'
//                     : `
//                       border-transparent bg-transparent
//                       text-slate-600
//                       hover:border-slate-200 hover:bg-slate-50
//                       hover:text-slate-900
//                       dark:text-slate-400
//                       dark:hover:border-slate-700
//                       dark:hover:bg-slate-800
//                       dark:hover:text-slate-100
//                     `
//                 }
//               `}
//             >
//               <Icon
//                 size={17}
//                 strokeWidth={active ? 2.2 : 1.8}
//                 className="shrink-0"
//               />

//               <span>{tab.label}</span>
//             </button>
//           )
//         })}
//       </div>
//     </nav>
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
    <nav
      aria-label="Settings navigation"
      className="
        w-full overflow-x-auto
        rounded-2xl
        bg-white p-2
        dark:bg-slate-900
      "
    >
      <div className="flex min-w-max items-center gap-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`
                flex min-w-fit items-center justify-center
                gap-2 rounded-xl px-5 py-3
                text-sm font-semibold whitespace-nowrap
                transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--primary-color)]
                focus-visible:ring-offset-2
                dark:focus-visible:ring-offset-slate-900
                ${
                  active
                    ? 'bg-[var(--primary-color)] text-white shadow-sm'
                    : `
                      text-slate-600
                      hover:bg-slate-100 hover:text-slate-900
                      dark:text-slate-400
                      dark:hover:bg-slate-800
                      dark:hover:text-slate-100
                    `
                }
              `}
            >
              <Icon size={18} strokeWidth={1.9} />
              {tab.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default SettingsTabs
