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
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-slate-900">
      {/* Profile Header */}
      <div
        className="relative h-24"
        style={{
          background:
            'linear-gradient(90deg, color-mix(in srgb, var(--primary-color) 65%, white), var(--primary-color))',
        }}
      >
        {/* Profile Initials */}
        <div className="absolute -bottom-9 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-[var(--primary-color)] text-2xl font-bold text-white dark:border-slate-900">
          {initials || 'AD'}

          {/* Camera Icon */}
          <span className="absolute bottom-0 right-0 rounded-full bg-slate-900 p-1.5 text-white">
            <Camera size={13} />
          </span>
        </div>
      </div>

      {/* Profile Details */}
      <div className="px-5 pb-5 pt-12 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{profile.name}</h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.role}</p>

        <div className="my-4 border-t border-slate-100 dark:border-slate-700" />

        {/* Contact Information */}
        <div className="space-y-3 text-left text-sm text-slate-700 dark:text-slate-300">
          <p className="flex items-center gap-3 break-all">
            <Mail size={17} className="shrink-0 text-[var(--primary-color)]" />
            {profile.email}
          </p>

          <p className="flex items-center gap-3">
            <Phone size={17} className="shrink-0 text-[var(--primary-color)]" />
            {profile.phone}
          </p>

          <p className="flex items-center gap-3">
            <MapPin size={17} className="shrink-0 text-[var(--primary-color)]" />
            {profile.location}
          </p>
        </div>

        {/* Edit Profile Button */}
        <button
          onClick={onEdit}
          type="button"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary-color)] bg-[var(--primary-color-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-color)] transition-colors hover:opacity-80"
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>
    </section>
  )
}

export default ProfileCard
