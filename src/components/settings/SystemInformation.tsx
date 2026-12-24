// import { Info, CheckCircle2 } from 'lucide-react'
// import SettingsCard from './SettingsCard'

// const details = [
//   { label: 'App Version', value: 'v1.0.0' },
//   { label: 'Frontend Version', value: 'React 18.0.0' },
//   { label: 'Backend Version', value: 'Spring Boot 3.3.5' },
//   { label: 'Database', value: 'PostgreSQL 16' },
// ]

// const SystemInformation = () => {
//   return (
//     <SettingsCard
//       title="System Information"
//       description="Application and system details"
//       icon={<Info size={22} className="text-[#5145A5] dark:text-[#A99BF5]" />}
//     >
//       <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
//         <div className="divide-y divide-[#E9E5F2] dark:divide-[#39354F]">
//           {details.map((item) => (
//             <div
//               key={item.label}
//               className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
//             >
//               <span className="text-[#77748D] dark:text-[#AAA5C0]">
//                 {item.label}
//               </span>

//               <span className="font-semibold text-[#25243A] dark:text-[#F2F0FA]">
//                 {item.value}
//               </span>
//             </div>
//           ))}
//         </div>

//         <div
//           className="
//             flex min-w-28 flex-col items-center justify-center
//             rounded-2xl border border-[#DCD5F5]
//             bg-[#F0EDFA] p-5 text-[#5145A5]
//             dark:border-[#514D65] dark:bg-[#302B49]
//             dark:text-[#A99BF5]
//           "
//         >
//           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm dark:bg-[#211F32]">
//             <CheckCircle2 size={28} />
//           </div>

//           <span className="mt-3 text-sm font-bold">System</span>
//           <span className="mt-1 text-xs font-medium opacity-80">
//             Status: Demo
//           </span>
//         </div>
//       </div>
//     </SettingsCard>
//   )
// }

// export default SystemInformation

import { Info, CheckCircle2, Server } from 'lucide-react'
import SettingsCard from './SettingsCard'

const details = [
  { label: 'App Version', value: 'v1.0.0' },
  { label: 'Frontend Version', value: 'React 18.0.0' },
  { label: 'Backend Version', value: 'Spring Boot 3.3.5' },
  { label: 'Database', value: 'PostgreSQL 16' },
]

const SystemInformation = () => {
  return (
    <SettingsCard
      title="System Information"
      description="Application and system details"
      icon={<Info size={21} />}
    >
      <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_180px]">
        {/* System Details */}
        <div className="min-w-0 divide-y divide-slate-100 dark:divide-slate-800">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0 last:pb-0"
            >
              <span className="text-sm text-slate-500 dark:text-slate-400">{item.label}</span>

              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* System Status */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-800/60">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <Server size={27} strokeWidth={1.8} />
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <CheckCircle2 size={15} className="text-emerald-500" />

            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">System</span>
          </div>

          <span className="mt-1 rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
            Status: Demo
          </span>
        </div>
      </div>
    </SettingsCard>
  )
}

export default SystemInformation
