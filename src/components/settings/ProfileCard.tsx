import { Camera, Mail, Phone, MapPin, Pencil } from 'lucide-react'
import type { AdminProfile } from '../../types/settings.types'

interface Props {
  profile: AdminProfile
  onEdit: () => void
}

const ProfileCard = ({ profile, onEdit }: Props) => {
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
      <div className="relative h-24 bg-gradient-to-r from-blue-400 to-blue-600">
        <div className="absolute -bottom-9 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-2xl font-bold text-white">
          {initials || 'AD'}
          <span className="absolute bottom-0 right-0 rounded-full bg-slate-900 p-1.5">
            <Camera size={13} />
          </span>
        </div>
      </div>

      <div className="px-5 pb-5 pt-12 text-center">
        <h2 className="text-xl font-bold text-slate-900">{profile.name}</h2>

        <p className="mt-1 text-sm text-slate-500">{profile.role}</p>

        <div className="my-4 border-t border-slate-100" />

        <div className="space-y-3 text-left text-sm text-slate-700">
          <p className="flex items-center gap-3 break-all">
            <Mail size={17} className="shrink-0 text-blue-600" />
            {profile.email}
          </p>

          <p className="flex items-center gap-3">
            <Phone size={17} className="shrink-0 text-blue-600" />
            {profile.phone}
          </p>

          <p className="flex items-center gap-3">
            <MapPin size={17} className="shrink-0 text-blue-600" />
            {profile.location}
          </p>
        </div>

        <button
          onClick={onEdit}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>
    </section>
  )
}

export default ProfileCard
