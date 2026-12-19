import { Palette, Sun, Moon, Monitor } from 'lucide-react'

import type { ThemeMode } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'

interface Props {
  theme: ThemeMode
  primaryColor: string
  onThemeChange: (theme: ThemeMode) => void
  onColorChange: (color: string) => void
}

const colorOptions = ['#2563EB', '#7C3AED', '#16A34A', '#F97316', '#EC4899']

const AppearanceSettings = ({ theme, primaryColor, onThemeChange, onColorChange }: Props) => {
  const themes = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'auto', label: 'Auto', icon: Monitor },
  ] as const

  return (
    <SettingsCard
      title="Appearance Settings"
      description="Customize the look and feel of your DOSTH admin interface."
      icon={<Palette size={22} className="text-[var(--primary-color)]" />}
    >
      {/* Theme Mode */}
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">Theme Mode</p>

        <div className="grid grid-cols-3 gap-3">
          {themes.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onThemeChange(id)}
              aria-pressed={theme === id}
              className={`flex flex-col items-center gap-2 rounded-xl border p-5 text-sm font-medium transition ${
                theme === id
                  ? 'border-[var(--primary-color)] bg-[var(--primary-color-soft)] text-[var(--primary-color)]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon size={24} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Color */}
      <div className="mt-7">
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
          Primary Color
        </p>

        <div className="flex flex-wrap items-center gap-5">
          {colorOptions.map((color) => {
            const selected = primaryColor === color

            return (
              <button
                key={color}
                type="button"
                aria-label={`Select primary color ${color}`}
                aria-pressed={selected}
                title={`Select ${color}`}
                onClick={() => onColorChange(color)}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-all hover:scale-110 ${
                  selected
                    ? 'ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
                    : 'hover:ring-2 hover:ring-slate-300 hover:ring-offset-2'
                }`}
                style={{ backgroundColor: color }}
              >
                {selected && <span className="text-lg font-bold text-white">✓</span>}
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
        Theme and primary color changes are applied and saved automatically.
      </p>
    </SettingsCard>
  )
}

export default AppearanceSettings
