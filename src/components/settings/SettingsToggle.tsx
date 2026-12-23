// interface SettingsToggleProps {
//   title: string
//   description: string
//   checked: boolean
//   onChange: (checked: boolean) => void
// }

// const SettingsToggle = ({
//   title,
//   description,
//   checked,
//   onChange,
// }: SettingsToggleProps) => {
//   return (
//     <div
//       className="
//         flex items-center justify-between gap-4
//         border-b border-[#E9E5F2] py-4
//         last:border-0
//         dark:border-[#39354F]
//       "
//     >
//       <div className="min-w-0">
//         <h3 className="text-sm font-semibold text-[#25243A] dark:text-[#F2F0FA]">
//           {title}
//         </h3>

//         <p className="mt-1 text-xs leading-relaxed text-[#77748D] dark:text-[#AAA5C0]">
//           {description}
//         </p>
//       </div>

//       <button
//         type="button"
//         role="switch"
//         aria-checked={checked}
//         aria-label={title}
//         onClick={() => onChange(!checked)}
//         className={`
//           relative h-6 w-11 shrink-0 rounded-full
//           transition-all duration-200
//           focus:outline-none focus:ring-2
//           focus:ring-[#A99BF5] focus:ring-offset-2
//           dark:focus:ring-offset-[#211F32]
//           ${
//             checked
//               ? 'bg-[#5145A5]'
//               : 'bg-[#D8D4E4] dark:bg-[#514D65]'
//           }
//         `}
//       >
//         <span
//           className={`
//             absolute top-1 h-4 w-4 rounded-full
//             bg-white shadow-sm
//             transition-all duration-200
//             ${checked ? 'left-6' : 'left-1'}
//           `}
//         />
//       </button>
//     </div>
//   )
// }

// export default SettingsToggle

interface SettingsToggleProps {
  title: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

const SettingsToggle = ({ title, description, checked, onChange }: SettingsToggleProps) => {
  return (
    <div
      className="
        flex items-center justify-between gap-4
        border-b border-slate-100 py-4
        last:border-0
        dark:border-slate-800
      "
    >
      {/* Toggle Information */}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>

        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      {/* Toggle Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 shrink-0
          items-center rounded-full
          transition-colors duration-200
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--primary-color)]
          focus-visible:ring-offset-2
          dark:focus-visible:ring-offset-slate-900
          ${checked ? '' : 'bg-slate-300 dark:bg-slate-700'}
        `}
        style={checked ? { backgroundColor: 'var(--primary-color)' } : undefined}
      >
        <span
          className={`
            inline-block h-4 w-4 rounded-full
            bg-white shadow-sm
            transition-transform duration-200
            ${checked ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  )
}

export default SettingsToggle
