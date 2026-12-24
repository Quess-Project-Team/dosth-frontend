// interface SettingsInputProps {
//   label: string
//   value: string
//   onChange: (value: string) => void
//   placeholder?: string
//   type?: string
// }

// const SettingsInput = ({
//   label,
//   value,
//   onChange,
//   placeholder,
//   type = 'text',
// }: SettingsInputProps) => {
//   return (
//     <div className="min-w-0 space-y-2">
//       <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</label>

//       <input
//         type={type}
//         value={value}
//         placeholder={placeholder}
//         onChange={(event) => onChange(event.target.value)}
//         className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:ring-blue-900"
//       />
//     </div>
//   )
// }

// export default SettingsInput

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
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="
          w-full rounded-xl border border-slate-200
          bg-white px-4 py-3 text-sm text-slate-800
          outline-none transition-all duration-200
          placeholder:text-slate-400
          hover:border-slate-300
          focus:border-[var(--primary-color)]
          focus:ring-2 focus:ring-[var(--primary-color)]/15
          dark:border-slate-700
          dark:bg-slate-800
          dark:text-slate-100
          dark:placeholder:text-slate-500
          dark:hover:border-slate-600
        "
        style={{
          accentColor: 'var(--primary-color)',
        }}
      />
    </div>
  )
}

export default SettingsInput
