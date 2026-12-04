import type { ReactNode } from 'react'

interface SettingsCardProps {
  title: string
  description?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}

const SettingsCard = ({
  title,
  description,
  icon,
  children,
  className = '',
}: SettingsCardProps) => {
  return (
    // <section className={`rounded-xl border border-blue-100 bg-white p-5 shadow-sm ${className}`}>
    <section
      className={`rounded-xl border border-blue-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <div className="mb-5 flex items-start gap-3">
        {/* {icon && <div className="rounded-lg bg-blue-50 p-2 text-blue-600">{icon}</div>} */}
        {icon && (
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-slate-800 dark:text-blue-400">
            {icon}
          </div>
        )}

        <div>
          {/* <h2 className="text-lg font-bold text-slate-900">{title}</h2> */}
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>

          {/* {description && <p className="mt-1 text-sm text-slate-500">{description}</p>} */}
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
          )}
        </div>
      </div>

      {children}
    </section>
  )
}

export default SettingsCard
