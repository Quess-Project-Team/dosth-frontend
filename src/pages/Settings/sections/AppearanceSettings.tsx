// import { Palette, Sun, Moon, Monitor } from 'lucide-react'

// import type { ThemeMode } from '../../../types/settings.types'

// import SettingsCard from '../../../components/settings/SettingsCard'

// interface Props {
//   theme: ThemeMode
//   primaryColor: string
//   onThemeChange: (theme: ThemeMode) => void
//   onColorChange: (color: string) => void
// }

// const colorOptions = ['#2563EB', '#7C3AED', '#16A34A', '#F97316', '#EC4899']

// const AppearanceSettings = ({ theme, primaryColor, onThemeChange, onColorChange }: Props) => {
//   const themes = [
//     { id: 'light', label: 'Light', icon: Sun },
//     { id: 'dark', label: 'Dark', icon: Moon },
//     { id: 'auto', label: 'Auto', icon: Monitor },
//   ] as const

//   return (
//     <SettingsCard
//       title="Appearance Settings"
//       description="Customize the look and feel of your DOSTH admin interface."
//       icon={<Palette size={22} className="text-[var(--primary-color)]" />}
//     >
//       {/* Theme Mode */}
//       <div>
//         <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">Theme Mode</p>

//         <div className="grid grid-cols-3 gap-3">
//           {themes.map(({ id, label, icon: Icon }) => (
//             <button
//               key={id}
//               type="button"
//               onClick={() => onThemeChange(id)}
//               aria-pressed={theme === id}
//               className={`flex flex-col items-center gap-2 rounded-xl border p-5 text-sm font-medium transition ${
//                 theme === id
//                   ? 'border-[var(--primary-color)] bg-[var(--primary-color-soft)] text-[var(--primary-color)]'
//                   : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
//               }`}
//             >
//               <Icon size={24} />
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Primary Color */}
//       <div className="mt-7">
//         <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
//           Primary Color
//         </p>

//         <div className="flex flex-wrap items-center gap-5">
//           {colorOptions.map((color) => {
//             const selected = primaryColor === color

//             return (
//               <button
//                 key={color}
//                 type="button"
//                 aria-label={`Select primary color ${color}`}
//                 aria-pressed={selected}
//                 title={`Select ${color}`}
//                 onClick={() => onColorChange(color)}
//                 className={`flex h-11 w-11 items-center justify-center rounded-full transition-all hover:scale-110 ${
//                   selected
//                     ? 'ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
//                     : 'hover:ring-2 hover:ring-slate-300 hover:ring-offset-2'
//                 }`}
//                 style={{ backgroundColor: color }}
//               >
//                 {selected && <span className="text-lg font-bold text-white">✓</span>}
//               </button>
//             )
//           })}
//         </div>
//       </div>

//       <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
//         Theme and primary color changes are applied and saved automatically.
//       </p>
//     </SettingsCard>
//   )
// }

// export default AppearanceSettings

// import { Palette, Sun, Moon, Monitor, Check } from 'lucide-react'

// import type { ThemeMode } from '../../../types/settings.types'
// import SettingsCard from '../../../components/settings/SettingsCard'

// interface Props {
//   theme: ThemeMode
//   primaryColor: string
//   onThemeChange: (theme: ThemeMode) => void
//   onColorChange: (color: string) => void
// }

// const colorOptions = [
//   { color: '#2563EB', label: 'Blue' },
//   { color: '#7C3AED', label: 'Violet' },
//   { color: '#16A34A', label: 'Green' },
//   { color: '#F97316', label: 'Orange' },
//   { color: '#EC4899', label: 'Pink' },
// ]

// const AppearanceSettings = ({
//   theme,
//   primaryColor,
//   onThemeChange,
//   onColorChange,
// }: Props) => {
//   const themes = [
//     {
//       id: 'light',
//       label: 'Light',
//       description: 'Bright and clean interface',
//       icon: Sun,
//     },
//     {
//       id: 'dark',
//       label: 'Dark',
//       description: 'Comfortable in low light',
//       icon: Moon,
//     },
//     {
//       id: 'auto',
//       label: 'Auto',
//       description: 'Follow system preference',
//       icon: Monitor,
//     },
//   ] as const

//   return (
//     <SettingsCard
//       title="Appearance Settings"
//       description="Personalize the appearance of your MyDOSTH admin interface."
//       icon={<Palette size={22} className="text-[var(--primary-color)]" />}
//     >
//       <div className="space-y-8">
//         {/* Theme selection */}
//         <section>
//           <div className="mb-4">
//             <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
//               Theme Mode
//             </h3>
//             <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//               Choose how your admin panel looks.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//             {themes.map(({ id, label, description, icon: Icon }) => {
//               const selected = theme === id

//               return (
//                 <button
//                   key={id}
//                   type="button"
//                   onClick={() => onThemeChange(id)}
//                   aria-pressed={selected}
//                   className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border p-5 text-center transition-all duration-200 ${
//                     selected
//                       ? 'border-[var(--primary-color)] bg-[var(--primary-color-soft)] shadow-sm'
//                       : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'
//                   }`}
//                 >
//                   {selected && (
//                     <span
//                       className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full text-white"
//                       style={{ backgroundColor: 'var(--primary-color)' }}
//                     >
//                       <Check size={12} strokeWidth={3} />
//                     </span>
//                   )}

//                   <span
//                     className={`flex h-11 w-11 items-center justify-center rounded-xl ${
//                       selected
//                         ? 'bg-white/80 text-primary dark:bg-slate-800'
//                         : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'
//                     }`}
//                   >
//                     <Icon size={22} />
//                   </span>

//                   <span>
//                     <span
//                       className={`block text-sm font-bold ${
//                         selected
//                           ? 'text-primary'
//                           : 'text-slate-800 dark:text-slate-100'
//                       }`}
//                     >
//                       {label}
//                     </span>
//                     <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
//                       {description}
//                     </span>
//                   </span>
//                 </button>
//               )
//             })}
//           </div>
//         </section>

//         {/* Primary colour selection */}
//         <section className="border-t border-slate-100 pt-6 dark:border-slate-700">
//           <div className="mb-4">
//             <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
//               Primary Color
//             </h3>
//             <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//               Select an accent colour for buttons, icons, highlights, and active elements.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-5">
//             {colorOptions.map(({ color, label }) => {
//               const selected =
//                 primaryColor.toLowerCase() === color.toLowerCase()

//               return (
//                 <button
//                   key={color}
//                   type="button"
//                   onClick={() => onColorChange(color)}
//                   aria-label={`Select ${label} primary colour`}
//                   aria-pressed={selected}
//                   title={label}
//                   className={`group flex flex-col items-center gap-2 rounded-xl p-2 transition-all ${
//                     selected
//                       ? 'bg-[var(--primary-color-soft)]'
//                       : 'hover:bg-slate-50 dark:hover:bg-slate-800'
//                   }`}
//                 >
//                   <span
//                     className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${
//                       selected
//                         ? 'ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
//                         : 'group-hover:scale-110'
//                     }`}
//                     style={{ backgroundColor: color }}
//                   >
//                     {selected && <Check size={19} className="text-white" strokeWidth={3} />}
//                   </span>

//                   <span
//                     className={`text-xs font-medium ${
//                       selected
//                         ? 'text-primary'
//                         : 'text-slate-500 dark:text-slate-400'
//                     }`}
//                   >
//                     {label}
//                   </span>
//                 </button>
//               )
//             })}
//           </div>
//         </section>

//         {/* Appearance preview */}
//         <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
//           <div className="mb-3 flex items-center justify-between">
//             <div>
//               <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
//                 Color Preview
//               </h3>
//               <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                 Preview your selected primary colour.
//               </p>
//             </div>

//             <span
//               className="h-8 w-8 rounded-lg border border-white shadow-sm dark:border-slate-600"
//               style={{ backgroundColor: 'var(--primary-color)' }}
//             />
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               type="button"
//               className="rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-sm"
//               style={{ backgroundColor: 'var(--primary-color)' }}
//             >
//               Primary Button
//             </button>

//             <span className="rounded-lg border border-[var(--primary-color)] bg-[var(--primary-color-soft)] px-3 py-2 text-xs font-semibold text-primary">
//               Active Element
//             </span>

//             <span className="text-xs font-semibold text-primary">
//               Primary Text
//             </span>
//           </div>
//         </section>

//         <div className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-4 py-3 dark:border-blue-900/50 dark:bg-blue-950/30">
//           <Monitor
//             size={16}
//             className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
//           />
//           <p className="text-xs leading-relaxed text-blue-800 dark:text-blue-300">
//             Theme and primary colour changes are applied immediately and saved automatically.
//             Auto mode follows your system appearance preference.
//           </p>
//         </div>
//       </div>
//     </SettingsCard>
//   )
// }

// export default AppearanceSettings

import { Palette, Sun, Moon, Monitor, Check } from 'lucide-react'

import type { ThemeMode } from '../../../types/settings.types'
import SettingsCard from '../../../components/settings/SettingsCard'

interface Props {
  theme: ThemeMode
  primaryColor: string
  onThemeChange: (theme: ThemeMode) => void
  onColorChange: (color: string) => void
}

const colorOptions = [
  { color: '#2563EB', label: 'Blue' },
  { color: '#7C3AED', label: 'Violet' },
  { color: '#16A34A', label: 'Green' },
  { color: '#F97316', label: 'Orange' },
  { color: '#EC4899', label: 'Pink' },
]

const AppearanceSettings = ({ theme, primaryColor, onThemeChange, onColorChange }: Props) => {
  const themes = [
    {
      id: 'light',
      label: 'Light',
      description: 'Bright and clean interface',
      icon: Sun,
    },
    {
      id: 'dark',
      label: 'Dark',
      description: 'Comfortable in low light',
      icon: Moon,
    },
    {
      id: 'auto',
      label: 'Auto',
      description: 'Follow system preference',
      icon: Monitor,
    },
  ] as const

  return (
    <SettingsCard
      title="Appearance Settings"
      description="Personalize the appearance of your MyDOSTH admin interface."
      icon={<Palette size={22} />}
    >
      <div className="space-y-8">
        {/* Theme Selection */}
        <section>
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Theme Mode</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Choose how your admin panel looks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {themes.map(({ id, label, description, icon: Icon }) => {
              const selected = theme === id

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onThemeChange(id)}
                  aria-pressed={selected}
                  className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border p-5 text-center transition-all duration-200 ${
                    selected
                      ? 'border-[var(--primary-color)] bg-[var(--primary-color-soft)] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'
                  }`}
                >
                  {selected && (
                    <span
                      className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}

                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      selected
                        ? 'bg-white/80 text-primary dark:bg-slate-800'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Icon size={22} />
                  </span>

                  <span>
                    <span
                      className={`block text-sm font-bold ${
                        selected ? 'text-primary' : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {label}
                    </span>

                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                      {description}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Primary Colour Selection */}
        <section className="border-t border-slate-100 pt-6 dark:border-slate-700">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Primary Color</h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Select an accent colour for buttons, icons, highlights, and active elements.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            {colorOptions.map(({ color, label }) => {
              const selected = primaryColor.toLowerCase() === color.toLowerCase()

              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => onColorChange(color)}
                  aria-label={`Select ${label} primary colour`}
                  aria-pressed={selected}
                  title={label}
                  className={`group flex flex-col items-center gap-2 rounded-xl p-2 transition-all ${
                    selected
                      ? 'bg-[var(--primary-color-soft)]'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${
                      selected
                        ? 'ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
                        : 'group-hover:scale-110'
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {selected && <Check size={19} className="text-white" strokeWidth={3} />}
                  </span>

                  <span
                    className={`text-xs font-medium ${
                      selected ? 'text-primary' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      </div>
    </SettingsCard>
  )
}

export default AppearanceSettings
