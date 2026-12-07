import { useEffect, type ReactNode } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  useEffect(() => {
    const savedSettings = localStorage.getItem('dosth-settings')

    if (!savedSettings) return

    try {
      const settings = JSON.parse(savedSettings)

      // Apply saved theme
      const root = document.documentElement
      const theme = settings.theme ?? settings.general?.theme ?? 'light'

      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

      const applyTheme = () => {
        const shouldUseDark = theme === 'dark' || (theme === 'auto' && mediaQuery.matches)

        root.classList.toggle('dark', shouldUseDark)
      }

      applyTheme()

      // Apply saved primary color
      const primaryColor = settings.primaryColor ?? settings.general?.primaryColor ?? '#2563EB'

      root.style.setProperty('--primary-color', primaryColor)
      root.style.setProperty(
        '--primary-color-soft',
        `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
      )
    } catch (error) {
      console.error('Unable to apply saved appearance settings:', error)
    }
  }, [])

  return (
    <div className="flex min-h-screen bg-slate-50 transition-colors duration-200 dark:bg-slate-950">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="min-w-0 flex-1 bg-slate-50 p-4 transition-colors duration-200 sm:p-5 dark:bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  )
}
