// import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
// import { tokenStorage } from '../utils/tokenStorage'

// type AuthContextValue = {
//   token: string | null
//   isAdminAuthenticated: boolean
//   setAdminSession: (token: string, refreshToken: string) => void
//   clearSession: () => void
// }
// const AuthContext = createContext<AuthContextValue | undefined>(undefined)

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [session, setSession] = useState(() => {
//     const token = tokenStorage.getAccessToken()
//     const isAdminAuthenticated = Boolean(token && tokenStorage.getUserRole() === 'ADMIN')

//     if (token && !isAdminAuthenticated) tokenStorage.clear()

//     return { token: isAdminAuthenticated ? token : null, isAdminAuthenticated }
//   })
//   const setAdminSession = (token: string, refreshToken: string) => {
//     tokenStorage.setAdminTokens(token, refreshToken)
//     setSession({ token, isAdminAuthenticated: true })
//   }
//   const clearSession = () => {
//     tokenStorage.clear()
//     setSession({ token: null, isAdminAuthenticated: false })
//   }
//   const value = useMemo(() => ({ ...session, setAdminSession, clearSession }), [session])
//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
// }

// export function useAuthContext() {
//   const context = useContext(AuthContext)
//   if (!context) throw new Error('useAuthContext must be used inside AuthProvider')
//   return context
// }

// import { useMemo, useState, type ReactNode } from 'react'
// import { tokenStorage } from '../utils/tokenStorage'
// import { AuthContext } from './auth-context'

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [session, setSession] = useState(() => {
//     const token = tokenStorage.getAccessToken()
//     const isAdminAuthenticated = Boolean(token && tokenStorage.getUserRole() === 'ADMIN')

//     if (token && !isAdminAuthenticated) {
//       tokenStorage.clear()
//     }

//     return {
//       token: isAdminAuthenticated ? token : null,
//       isAdminAuthenticated,
//     }
//   })

//   const setAdminSession = (token: string, refreshToken: string) => {
//     tokenStorage.setAdminTokens(token, refreshToken)
//     setSession({ token, isAdminAuthenticated: true })
//   }

//   const clearSession = () => {
//     tokenStorage.clear()
//     setSession({ token: null, isAdminAuthenticated: false })
//   }

//   const value = useMemo(() => ({ ...session, setAdminSession, clearSession }), [session])

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
// }



import { useContext, useMemo, useState, type ReactNode } from 'react'
import { tokenStorage } from '../utils/tokenStorage'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(() => {
    const token = tokenStorage.getAccessToken()
    const isAdminAuthenticated = Boolean(
      token && tokenStorage.getUserRole() === 'ADMIN'
    )

    if (token && !isAdminAuthenticated) {
      tokenStorage.clear()
    }

    return {
      token: isAdminAuthenticated ? token : null,
      isAdminAuthenticated,
    }
  })

  const setAdminSession = (token: string, refreshToken: string) => {
    tokenStorage.setAdminTokens(token, refreshToken)
    setSession({ token, isAdminAuthenticated: true })
  }

  const clearSession = () => {
    tokenStorage.clear()
    setSession({ token: null, isAdminAuthenticated: false })
  }

  const value = useMemo(
    () => ({ ...session, setAdminSession, clearSession }),
    [session]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom authentication hook
export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthContext must be used inside AuthProvider')
  }

  return context
}
