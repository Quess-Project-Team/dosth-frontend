// import { useContext } from 'react'
// import { AuthContext } from './auth-context'

// export function useAuthContext() {
//   const context = useContext(AuthContext)

//   if (!context) {
//     throw new Error('useAuthContext must be used inside AuthProvider')
//   }

//   return context
// }

import { useContext } from 'react'
import { AuthContext } from './auth-context'


export function useAuthContext() {
  const context = useContext(AuthContext)

  if (context === undefined || context === null) {
    throw new Error('useAuthContext must be used inside AuthProvider')
  }

  return context
}
