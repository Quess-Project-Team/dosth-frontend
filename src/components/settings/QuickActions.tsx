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
      icon: LockKeyhole,
      onClick: onPassword,
    },
    {
      label: 'View Activity Logs',
      icon: FileText,
      onClick: onLogs,
    },
    {
      label: 'System Information',
      icon: Info,
      onClick: onSystem,
    },
  ]

  return (
    <section className="rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
      <h3 className="mb-3 font-bold text-slate-900">Quick Actions</h3>

      <div className="space-y-1">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <button
              key={action.label}
              onClick={action.onClick}
              className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="flex items-center gap-3">
                <Icon size={17} />
                {action.label}
              </span>

              <ChevronRight size={17} />
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default QuickActions
