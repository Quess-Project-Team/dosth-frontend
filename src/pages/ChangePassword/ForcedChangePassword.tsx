import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { tokenStorage } from '../../utils/tokenStorage'
import ChangePassword from './ChangePassword'

export default function ForcedChangePassword() {
  const navigate = useNavigate()

  useEffect(() => {
    if (!tokenStorage.getMustChangePassword()) {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  return <ChangePassword forced />
}
