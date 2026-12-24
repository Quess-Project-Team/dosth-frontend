// import { Info } from 'lucide-react'

// import SettingsCard from '../../../components/settings/SettingsCard'
// import SystemInformation from '../../../components/settings/SystemInformation'

// const AboutSettings = () => {
//   return (
//     <SettingsCard
//       title="About MyDOSTH"
//       description="Application information and system details."
//       icon={<Info size={22} className="text-[var(--primary-color)]" />}
//     >
//       <div className="space-y-5">
//         <div>
//           <h3 className="text-lg font-bold text-slate-900 dark:text-white">MyDOSTH Admin Panel</h3>

//           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             Together for a Better Community
//           </p>
//         </div>

//         <SystemInformation />
//       </div>
//     </SettingsCard>
//   )
// }

// export default AboutSettings

import { Info, ShieldCheck } from 'lucide-react'

import SettingsCard from '../../../components/settings/SettingsCard'
import SystemInformation from '../../../components/settings/SystemInformation'

const AboutSettings = () => {
  return (
    <SettingsCard
      title="About MyDOSTH"
      description="Application information and system details."
      icon={<Info size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        {/* Application Information */}
        <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#F1F6FF] via-white to-[#EAF2FF] p-6 shadow-sm dark:border-slate-700 dark:from-[#24344D] dark:via-[#202D43] dark:to-[#1B2940]">
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-blue-200/30 blur-2xl dark:bg-blue-400/10" />
          <div className="pointer-events-none absolute -bottom-16 right-24 h-32 w-32 rounded-full bg-blue-100/40 blur-2xl dark:bg-blue-500/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Application Icon */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm dark:border-slate-600 dark:bg-slate-800">
              <ShieldCheck size={32} style={{ color: 'var(--primary-color)' }} />
            </div>

            {/* Application Details */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  MyDOSTH Admin Panel
                </h3>

                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                  Admin Portal
                </span>
              </div>

              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Together for a Better Community
              </p>

              <p className="mt-3 max-w-xl text-xs leading-5 text-slate-500 dark:text-slate-400">
                MyDOSTH provides a centralized administration platform to manage users, helpers,
                bookings, payments, and other platform activities.
              </p>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-[#202D43]">
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              System Information
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Technical details and application configuration.
            </p>
          </div>

          <SystemInformation />
        </div>
      </div>
    </SettingsCard>
  )
}

export default AboutSettings
