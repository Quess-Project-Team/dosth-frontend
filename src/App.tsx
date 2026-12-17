// import AppRoutes from './routes/AppRoutes'
// import { AuthProvider } from './context/AuthContext'

// export default function App() {
//   return (
//     <AuthProvider>
//       <AppRoutes />
//     </AuthProvider>
//   )
// }

// import AppRoutes from './routes/AppRoutes'
// import { AuthProvider } from './context/AuthContext'

// export default function App() {
//   return (
//     <AuthProvider>
//       <AppRoutes />
//     </AuthProvider>
//   )
// }

// import { useEffect } from 'react'

// import AppRoutes from './routes/AppRoutes'
// import { AuthProvider } from './context/AuthContext'
// export default function App() {
//   // Apply saved theme globally
//   useEffect(() => {
//     const applyTheme = () => {
//       try {
//         const saved = localStorage.getItem('dosth-settings')
//         const settings = saved ? JSON.parse(saved) : {}

//         const theme = settings.theme || 'light'

//         const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

//         const isDark = theme === 'dark' || (theme === 'auto' && mediaQuery.matches)

//         document.documentElement.classList.toggle('dark', isDark)
//       } catch (error) {
//         console.error('Unable to apply saved theme:', error)
//       }
//     }

//     applyTheme()

//     const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

//     mediaQuery.addEventListener('change', applyTheme)

//     return () => {
//       mediaQuery.removeEventListener('change', applyTheme)
//     }
//   }, [])

//   return (
//     <AuthProvider>
//       <AppRoutes />
//     </AuthProvider>
//   )
// }

import { useEffect } from 'react'

import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'

const DEFAULT_PRIMARY_COLOR = '#2563EB'

const ALLOWED_PRIMARY_COLORS = ['#2563EB', '#7C3AED', '#16A34A', '#F97316', '#EC4899']

export default function App() {
  // Apply saved theme and primary color globally
  useEffect(() => {
    const root = document.documentElement

    const applySavedPreferences = () => {
      try {
        const saved = localStorage.getItem('dosth-settings')
        const settings = saved ? JSON.parse(saved) : {}

        // Apply saved theme
        const theme = settings.theme || 'light'

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

        const isDark = theme === 'dark' || (theme === 'auto' && mediaQuery.matches)

        root.classList.toggle('dark', isDark)

        // Apply saved primary color
        const selectedColor = ALLOWED_PRIMARY_COLORS.includes(settings.primaryColor)
          ? settings.primaryColor
          : DEFAULT_PRIMARY_COLOR

        root.style.setProperty('--primary-color', selectedColor)

        root.style.setProperty(
          '--primary-color-hover',
          `color-mix(in srgb, ${selectedColor} 85%, black)`,
        )

        root.style.setProperty(
          '--primary-color-soft',
          `color-mix(in srgb, ${selectedColor} 12%, transparent)`,
        )
      } catch (error) {
        console.error('Unable to apply saved application preferences:', error)
      }
    }

    // Apply preferences when application starts
    applySavedPreferences()

    // Listen for system theme changes in Auto mode
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    mediaQuery.addEventListener('change', applySavedPreferences)

    return () => {
      mediaQuery.removeEventListener('change', applySavedPreferences)
    }
  }, [])

  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
