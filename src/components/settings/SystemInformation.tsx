import { Info, CheckCircle2 } from 'lucide-react'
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
      <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
        <div className="divide-y divide-slate-100">
          {details.map((item) => (
            <div key={item.label} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <span className="text-slate-500">{item.label}</span>

              <span className="font-semibold text-slate-800">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="flex min-w-24 flex-col items-center justify-center rounded-xl bg-green-50 p-4 text-green-700">
          <CheckCircle2 size={32} />
          <span className="mt-2 text-sm font-bold">System</span>
          <span className="text-xs">Status: Demo</span>
        </div>
      </div>
    </SettingsCard>
  )
}

export default SystemInformation
