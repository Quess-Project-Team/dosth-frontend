// import { ChevronRight, LockKeyhole, FileText, Info } from 'lucide-react'

// interface Props {
//   onPassword: () => void
//   onLogs: () => void
//   onSystem: () => void
// }

// const QuickActions = ({ onPassword, onLogs, onSystem }: Props) => {
//   const actions = [
//     {
//       label: 'Change Password',
//       icon: LockKeyhole,
//       onClick: onPassword,
//     },
//     {
//       label: 'View Activity Logs',
//       icon: FileText,
//       onClick: onLogs,
//     },
//     {
//       label: 'System Information',
//       icon: Info,
//       onClick: onSystem,
//     },
//   ]

//   return (
//     <section className="rounded-xl border border-blue-100 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
//       <h3 className="mb-3 font-bold text-slate-900 dark:text-white">Quick Actions</h3>

//       <div className="space-y-1">
//         {actions.map((action) => {
//           const Icon = action.icon

//           return (
//             <button
//               key={action.label}
//               onClick={action.onClick}
//               className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
//             >
//               <span className="flex items-center gap-3">
//                 <Icon size={17} />
//                 {action.label}
//               </span>

//               <ChevronRight size={17} />
//             </button>
//           )
//         })}
//       </div>
//     </section>
//   )
// }

// export default QuickActions

import { ChevronRight, LockKeyhole, FileText, Info } from 'lucide-react'

interface Props {
  onPassword: () => void
  onLogs: () => void
  onSystem: () => void
}

const QuickActions = ({ onPassword, onLogs, onSystem }: Props) => {
  const actions = [
    {
      label: 'Change Password',
      description: 'Update your account password',
      icon: LockKeyhole,
      onClick: onPassword,
    },
    {
      label: 'View Activity Logs',
      description: 'Review recent admin activities',
      icon: FileText,
      onClick: onLogs,
    },
    {
      label: 'System Information',
      description: 'View application details',
      icon: Info,
      onClick: onSystem,
    },
  ]

  return (
    <section className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="mb-5">
        <div className="mb-1 flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <LockKeyhole size={18} />
          </div>

          <h3 className="text-base font-bold text-slate-900 dark:text-white">Quick Actions</h3>
        </div>

        <p className="ml-11 text-xs text-slate-500 dark:text-slate-400">
          Frequently used account shortcuts
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-all duration-200 hover:border-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] dark:hover:border-slate-700 dark:hover:bg-slate-800/70"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                  style={{
                    backgroundColor: 'var(--primary-color-soft)',
                    color: 'var(--primary-color)',
                  }}
                >
                  <Icon size={18} strokeWidth={1.9} />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-800 transition-colors group-hover:text-[var(--primary-color)] dark:text-slate-100">
                    {action.label}
                  </span>

                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                    {action.description}
                  </span>
                </span>
              </span>

              <ChevronRight
                size={17}
                className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--primary-color)] dark:text-slate-500"
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default QuickActions
