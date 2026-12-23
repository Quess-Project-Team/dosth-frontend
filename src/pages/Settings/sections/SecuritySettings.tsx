// import { ShieldCheck, LockKeyhole } from 'lucide-react'

// import type { SecuritySettings as SecuritySettingsType } from '../../../types/settings.types'

// import SettingsCard from '../../../components/settings/SettingsCard'
// import SettingsToggle from '../../../components/settings/SettingsToggle'

// interface Props {
//   security: SecuritySettingsType
//   onUpdate: (field: keyof SecuritySettingsType, value: boolean) => void
//   onPassword: () => void
// }

// const SecuritySettings = ({ security, onUpdate, onPassword }: Props) => {
//   return (
//     <SettingsCard
//       title="Security Settings"
//       description="Review and manage your account security preferences."
//       icon={<ShieldCheck size={22} className="text-[var(--primary-color)]" />}
//     >
//       <SettingsToggle
//         title="Two-Factor Authentication"
//         description="Add another authentication step to your account."
//         checked={security.twoFactorAuthentication}
//         onChange={(value) => onUpdate('twoFactorAuthentication', value)}
//       />

//       <SettingsToggle
//         title="Login Alerts"
//         description="Receive alerts about account login activity."
//         checked={security.loginAlerts}
//         onChange={(value) => onUpdate('loginAlerts', value)}
//       />

//       <div className="mt-5 rounded-lg border border-slate-200 p-4 dark:border-slate-700">
//         <div className="flex items-center gap-3">
//           <LockKeyhole size={23} className="text-[var(--primary-color)]" />

//           <div>
//             <h3 className="font-semibold text-slate-800 dark:text-slate-200">
//               Password Management
//             </h3>

//             <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//               Password updates must be processed through the authenticated backend.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={onPassword}
//           className="mt-4 rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-90"
//         >
//           Change Password
//         </button>
//       </div>
//     </SettingsCard>
//   )
// }

// export default SecuritySettings

import { ShieldCheck, LockKeyhole, KeyRound, ShieldAlert } from 'lucide-react'

import type { SecuritySettings as SecuritySettingsType } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsToggle from '../../../components/settings/SettingsToggle'

interface Props {
  security: SecuritySettingsType
  onUpdate: (field: keyof SecuritySettingsType, value: boolean) => void
  onPassword: () => void
}

const SecuritySettings = ({ security, onUpdate, onPassword }: Props) => {
  const securityItems = [
    {
      title: 'Two-Factor Authentication',
      description: 'Add an additional verification step to help protect your admin account.',
      checked: security.twoFactorAuthentication,
      field: 'twoFactorAuthentication',
    },
    {
      title: 'Login Alerts',
      description: 'Receive notifications about account login activity and access attempts.',
      checked: security.loginAlerts,
      field: 'loginAlerts',
    },
  ] as const

  const enabledCount = securityItems.filter((item) => item.checked).length

  return (
    <SettingsCard
      title="Security Settings"
      description="Review and manage your account security preferences."
      icon={<ShieldCheck size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        {/* Security Overview */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-[var(--primary-color)]">
              <ShieldAlert size={20} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Account Protection
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Manage additional protection for your account.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-[var(--primary-color)]">
            {enabledCount} of {securityItems.length} enabled
          </span>
        </div>

        {/* Security Preferences */}
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {securityItems.map((item) => (
            <div key={item.field} className="py-1">
              <SettingsToggle
                title={item.title}
                description={item.description}
                checked={item.checked}
                onChange={(value) => onUpdate(item.field, value)}
              />
            </div>
          ))}
        </div>

        {/* Password Management */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 transition-colors dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-[var(--primary-color)]">
                <LockKeyhole size={21} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Password Management
                </h3>

                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Keep your account secure by updating your password regularly. Password changes are
                  processed through the authenticated backend.
                </p>
              </div>
            </div>

            <span className="w-fit shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Account Access
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <KeyRound size={15} className="shrink-0" />
              <span>Update your account password securely.</span>
            </div>

            <button
              type="button"
              onClick={onPassword}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 dark:focus:ring-offset-slate-900 sm:w-auto"
            >
              <LockKeyhole size={16} />
              Change Password
            </button>
          </div>
        </div>

        {/* Security Information */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 dark:border-blue-900/50 dark:bg-blue-950/30">
          <p className="text-xs leading-relaxed text-blue-800 dark:text-blue-300">
            Security preferences depend on the authentication features supported by the backend.
            Changes to your password are handled through the secure password management flow.
          </p>
        </div>
      </div>
    </SettingsCard>
  )
}

export default SecuritySettings
