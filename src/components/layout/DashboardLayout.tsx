import { useEffect, type ReactNode } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

interface DashboardLayoutProps {
  children: ReactNode
}

interface AppearanceSettings {
  theme?: 'light' | 'dark' | 'auto'
  primaryColor?: string
  general?: {
    theme?: 'light' | 'dark' | 'auto'
    primaryColor?: string
  }
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  useEffect(() => {
    const root = document.documentElement
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applySavedSettings = () => {
      try {
        const savedSettings = localStorage.getItem('dosth-settings')

        const settings: AppearanceSettings = savedSettings
          ? (JSON.parse(savedSettings) as AppearanceSettings)
          : {}

        const theme = settings.theme ?? settings.general?.theme ?? 'light'

        const primaryColor = settings.primaryColor ?? settings.general?.primaryColor ?? '#5145A5'

        const isDark = theme === 'dark' || (theme === 'auto' && mediaQuery.matches)

        root.classList.toggle('dark', isDark)
        root.style.setProperty('--primary-color', primaryColor)
        root.style.setProperty(
          '--primary-color-soft',
          `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
        )
      } catch (error) {
        console.error('Unable to apply appearance settings:', error)
      }
    }

    applySavedSettings()

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'dosth-settings' || event.key === null) {
        applySavedSettings()
      }
    }

    const handleSystemThemeChange = () => applySavedSettings()
    const handleSettingsUpdate = () => applySavedSettings()

    window.addEventListener('storage', handleStorage)
    window.addEventListener('dosth-settings-updated', handleSettingsUpdate)
    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('dosth-settings-updated', handleSettingsUpdate)
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }, [])

  return (
    <div className="dashboard-layout flex h-dvh w-full flex-row overflow-hidden bg-[#F6F5FA] text-[#25243A] dark:bg-[#151422] dark:text-[#F2F0FA]">
      {/* Sidebar - Fixed position */}
      <aside className="dashboard-sidebar relative z-40 h-full w-auto shrink-0 overflow-hidden">
        <Sidebar />
      </aside>

      {/* Dashboard area */}
      <div className="dashboard-main flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        {/* Navbar - Does not scroll */}
        <header className="dashboard-navbar relative z-30 w-full shrink-0">
          <Navbar />
        </header>

        {/* Dashboard content - occupies remaining height */}
        <main className="dashboard-content relative flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden bg-[#F6F5FA] dark:bg-[#151422]">
          <div className="dashboard-page flex min-h-full w-full min-w-0 flex-1 flex-col">
            {children}
          </div>
        </main>
      </div>

      <style>{`
        html,
        body,
        #root {
          width: 100%;
          height: 100%;
          margin: 0;
          overflow: hidden;
        }

        .dashboard-layout {
          display: flex;
          width: 100%;
          height: 100dvh;
          min-height: 0;
          overflow: hidden;
        }

        .dashboard-sidebar {
          height: 100%;
          flex: 0 0 auto;
          overflow: hidden;
        }

        .dashboard-main {
          display: flex;
          height: 100%;
          min-height: 0;
          min-width: 0;
          flex: 1 1 0%;
          flex-direction: column;
          overflow: hidden;
        }

        .dashboard-navbar {
          position: relative;
          z-index: 30;
          flex: 0 0 auto;
        }

        .dashboard-content {
          position: relative;
          min-height: 0;
          min-width: 0;
          flex: 1 1 0%;
          overflow-x: hidden;
          overflow-y: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }

        .dashboard-content::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        .dashboard-page {
          min-width: 0;
          box-sizing: border-box;
        }
      `}</style>
    </div>
  )
}

//   return (
//     <div className="flex min-h-screen w-full bg-slate-50 transition-colors duration-200 dark:bg-slate-950">
//       <Sidebar />

//       <div className="flex min-h-screen min-w-0 flex-1 flex-col">
//         <Navbar />

//         <main className="min-w-0 flex-1 bg-slate-50 transition-colors duration-200 dark:bg-slate-950">
//           {children}
//         </main>
//       </div>
//     </div>
//   )
// }
