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
import { useEffect } from 'react'

import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
export default function App() {
  // Apply saved theme globally
  useEffect(() => {
    const applyTheme = () => {
      try {
        const saved = localStorage.getItem('dosth-settings')
        const settings = saved ? JSON.parse(saved) : {}

        const theme = settings.theme || 'light'

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

        const isDark = theme === 'dark' || (theme === 'auto' && mediaQuery.matches)

        document.documentElement.classList.toggle('dark', isDark)
      } catch (error) {
        console.error('Unable to apply saved theme:', error)
      }
    }

    applyTheme()

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    mediaQuery.addEventListener('change', applyTheme)

    return () => {
      mediaQuery.removeEventListener('change', applyTheme)
    }
  }, [])

  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
