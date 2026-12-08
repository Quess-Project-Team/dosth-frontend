interface SettingsInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
}

const SettingsInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: SettingsInputProps) => {
  return (
    <div className="min-w-0 space-y-2">
      <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:ring-blue-900"
      />
    </div>
  )
}

export default SettingsInput
