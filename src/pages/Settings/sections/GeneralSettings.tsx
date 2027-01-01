// import { Settings as SettingsIcon } from 'lucide-react'

// import type {
//   AdminProfile,
//   GeneralSettings as GeneralSettingsType,
// } from '../../../types/settings.types'

// import SettingsCard from '../../../components/settings/SettingsCard'
// import SettingsInput from '../../../components/settings/SettingsInput'
// import ProfileCard from '../../../components/settings/ProfileCard'
// import QuickActions from '../../../components/settings/QuickActions'

// interface Props {
//   profile: AdminProfile
//   general: GeneralSettingsType
//   onEditProfile: () => void
//   onUpdateGeneral: (
//     field: keyof GeneralSettingsType,
//     value: string
//   ) => void
//   onPassword: () => void
//   onActivity: () => void
//   onSystem: () => void

//   // Profile picture props
//   profilePictureUrl: string | null
//   hasProfilePicture: boolean
//   onUploadProfilePicture: (file: File) => Promise<void>
//   onRemoveProfilePicture: () => Promise<void>
// }

// const GeneralSettings = ({
//   profile,
//   general,
//   onEditProfile,
//   onUpdateGeneral,
//   onPassword,
//   onActivity,
//   onSystem,
//   profilePictureUrl,
//   hasProfilePicture,
//   onUploadProfilePicture,
//   onRemoveProfilePicture,
// }: Props) => {
//   return (
//     <div className="grid items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_250px]">

//       {/* Left: Admin Profile */}
//       <div>
//         <ProfileCard
//           profile={profile}
//           onEdit={onEditProfile}
//           profilePictureUrl={profilePictureUrl}
//           hasProfilePicture={hasProfilePicture}
//           onUpload={onUploadProfilePicture}
//           onRemove={onRemoveProfilePicture}
//         />
//       </div>

//       {/* Middle: General Settings */}
//       <div>
//         <SettingsCard
//           title="General Settings"
//           description="Configure basic application settings"
//           icon={
//             <SettingsIcon
//               size={22}
//               className="text-[#5145A5] dark:text-[#A99BF5]"
//             />
//           }
//         >
//           <div className="grid gap-5 md:grid-cols-2">
//             <SettingsInput
//               label="Application Name"
//               value={general.applicationName}
//               onChange={(value) =>
//                 onUpdateGeneral('applicationName', value)
//               }
//             />

//             <SettingsInput
//               label="Tagline"
//               value={general.tagline}
//               onChange={(value) =>
//                 onUpdateGeneral('tagline', value)
//               }
//             />

//             {/* Default Language */}
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-[#25243A] dark:text-[#F2F0FA]">
//                 Default Language
//               </label>

//               <select
//                 value={general.language}
//                 onChange={(e) =>
//                   onUpdateGeneral('language', e.target.value)
//                 }
//                 className="
//                   w-full rounded-xl border border-[#E9E5F2]
//                   bg-white px-3 py-3 text-sm text-[#25243A]
//                   outline-none transition-all
//                   focus:border-[#A99BF5] focus:ring-2 focus:ring-[#A99BF5]/20
//                   dark:border-[#39354F] dark:bg-[#211F32]
//                   dark:text-[#F2F0FA]
//                 "
//               >
//                 <option>English</option>
//                 <option>Hindi</option>
//                 <option>Odia</option>
//               </select>
//             </div>

//             {/* Time Zone */}
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-[#25243A] dark:text-[#F2F0FA]">
//                 Time Zone
//               </label>

//               <select
//                 value={general.timezone}
//                 onChange={(e) =>
//                   onUpdateGeneral('timezone', e.target.value)
//                 }
//                 className="
//                   w-full rounded-xl border border-[#E9E5F2]
//                   bg-white px-3 py-3 text-sm text-[#25243A]
//                   outline-none transition-all
//                   focus:border-[#A99BF5] focus:ring-2 focus:ring-[#A99BF5]/20
//                   dark:border-[#39354F] dark:bg-[#211F32]
//                   dark:text-[#F2F0FA]
//                 "
//               >
//                 <option>IST (UTC +05:30)</option>
//                 <option>UTC</option>
//               </select>
//             </div>
//           </div>
//         </SettingsCard>
//       </div>

//       {/* Right: Quick Actions */}
//       <div>
//         <QuickActions
//           onPassword={onPassword}
//           onLogs={onActivity}
//           onSystem={onSystem}
//         />
//       </div>
//     </div>
//   )
// }

// export default GeneralSettings

import { Settings as SettingsIcon } from 'lucide-react'

import type {
  AdminProfile,
  GeneralSettings as GeneralSettingsType,
} from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsInput from '../../../components/settings/SettingsInput'
import ProfileCard from '../../../components/settings/ProfileCard'
import QuickActions from '../../../components/settings/QuickActions'

interface Props {
  profile: AdminProfile
  general: GeneralSettingsType
  onEditProfile: () => void
  onUpdateGeneral: (field: keyof GeneralSettingsType, value: string) => void
  onPassword: () => void
  onActivity: () => void
  onSystem: () => void

  // Profile picture props
  profilePictureUrl: string | null
  hasProfilePicture: boolean
  onUploadProfilePicture: (file: File) => Promise<void>
  onRemoveProfilePicture: () => Promise<void>
}

const GeneralSettings = ({
  profile,
  general,
  onEditProfile,
  onUpdateGeneral,
  onPassword,
  onActivity,
  onSystem,
  profilePictureUrl,
  hasProfilePicture,
  onUploadProfilePicture,
  onRemoveProfilePicture,
}: Props) => {
  const selectClass = `
    w-full rounded-xl border border-slate-200
    bg-white px-3.5 py-3 text-sm font-medium text-slate-800
    outline-none transition-all
    hover:border-slate-300
    focus:border-[var(--primary-color)]
    focus:ring-4 focus:ring-[var(--primary-color-soft)]
    dark:border-slate-700 dark:bg-slate-950
    dark:text-slate-100 dark:hover:border-slate-600
  `

  const labelClass = 'text-sm font-semibold text-slate-700 dark:text-slate-200'

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_250px]">
      {/* Left: Admin Profile */}
      <div className="min-w-0">
        <ProfileCard
          profile={profile}
          onEdit={onEditProfile}
          profilePictureUrl={profilePictureUrl}
          hasProfilePicture={hasProfilePicture}
          onUpload={onUploadProfilePicture}
          onRemove={onRemoveProfilePicture}
        />
      </div>

      {/* Middle: General Settings */}
      <div className="min-w-0">
        <SettingsCard
          title="General Settings"
          description="Manage your application information and preferences."
          icon={<SettingsIcon size={22} className="text-[var(--primary-color)]" />}
        >
          <div className="space-y-6">
            {/* Application Information */}
            <section>
              <div className="mb-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Application Information
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Update the name and tagline displayed in your admin panel.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <SettingsInput
                  label="Application Name"
                  value={general.applicationName}
                  onChange={(value) => onUpdateGeneral('applicationName', value)}
                />

                <SettingsInput
                  label="Tagline"
                  value={general.tagline}
                  onChange={(value) => onUpdateGeneral('tagline', value)}
                />
              </div>
            </section>

            {/* Regional Preferences */}
            <section className="border-t border-slate-100 pt-6 dark:border-slate-700">
              <div className="mb-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Regional Preferences
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Configure the default language and time zone.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* Default Language */}
                <div className="space-y-2">
                  <label className={labelClass}>Default Language</label>

                  <select
                    value={general.language}
                    onChange={(event) => onUpdateGeneral('language', event.target.value)}
                    className={selectClass}
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Odia</option>
                  </select>
                </div>

                {/* Time Zone */}
                {/* <div className="space-y-2">
                  <label className={labelClass}>Time Zone</label>

                  <select
                    value={general.timezone}
                    onChange={(event) => onUpdateGeneral('timezone', event.target.value)}
                    className={selectClass}
                  >
                    <option>IST (UTC +05:30)</option>
                    <option>UTC</option>
                  </select> */}

                {/* Time Zone */}
                <div className="space-y-2">
                  <label className={labelClass}>Time Zone</label>

                  <select
                    value={general.timezone}
                    onChange={(event) => onUpdateGeneral('timezone', event.target.value)}
                    className={selectClass}
                  >
                    <option value="Asia/Kolkata">IST (UTC +05:30)</option>

                    <option value="UTC">UTC</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Information Note */}
            {/* <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 dark:border-blue-900/50 dark:bg-blue-950/30">
              <p className="text-xs leading-relaxed text-blue-800 dark:text-blue-300">
                Application preferences are managed through your existing
                settings configuration.
              </p>
            </div> */}
          </div>
        </SettingsCard>
      </div>

      {/* Right: Quick Actions */}
      <div className="min-w-0">
        <QuickActions onPassword={onPassword} onLogs={onActivity} onSystem={onSystem} />
      </div>
    </div>
  )
}

export default GeneralSettings
