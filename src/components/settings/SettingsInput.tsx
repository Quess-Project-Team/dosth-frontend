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
      <label className="text-sm font-semibold text-slate-800">{label}</label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  )
}

export default SettingsInput
