
import { createContext } from 'react'

export type AuthContextValue = {
  token: string | null
  isAdminAuthenticated: boolean
  setAdminSession: (token: string, refreshToken: string) => void
  clearSession: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
