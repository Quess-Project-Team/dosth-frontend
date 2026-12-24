// import { Bell } from 'lucide-react'

// import type { NotificationSettings as NotificationSettingsType } from '../../../types/settings.types'

// import SettingsCard from '../../../components/settings/SettingsCard'
// import SettingsToggle from '../../../components/settings/SettingsToggle'

// interface Props {
//   notifications: NotificationSettingsType
//   onUpdate: (field: keyof NotificationSettingsType, value: boolean) => void
// }

// const NotificationSettings = ({ notifications, onUpdate }: Props) => {
//   return (
//     <SettingsCard
//       title="Notification Preferences"
//       description="Manage the notifications received by the DOSTH admin."
//       icon={<Bell size={22} className="text-[var(--primary-color)]" />}
//     >
//       <SettingsToggle
//         title="New Bookings"
//         description="Receive alerts when a new booking is created."
//         checked={notifications.newBookings}
//         onChange={(value) => onUpdate('newBookings', value)}
//       />

//       <SettingsToggle
//         title="KYC Requests"
//         description="Receive alerts for new helper KYC submissions."
//         checked={notifications.kycRequests}
//         onChange={(value) => onUpdate('kycRequests', value)}
//       />

//       <SettingsToggle
//         title="Payment Updates"
//         description="Receive transaction and payment status updates."
//         checked={notifications.paymentUpdates}
//         onChange={(value) => onUpdate('paymentUpdates', value)}
//       />

//       <SettingsToggle
//         title="Dispute Updates"
//         description="Receive updates about customer disputes."
//         checked={notifications.disputeUpdates}
//         onChange={(value) => onUpdate('disputeUpdates', value)}
//       />

//       <SettingsToggle
//         title="Email Notifications"
//         description="Enable email notifications for supported events."
//         checked={notifications.emailNotifications}
//         onChange={(value) => onUpdate('emailNotifications', value)}
//       />
//     </SettingsCard>
//   )
// }

// export default NotificationSettings

import { Bell, BellRing } from 'lucide-react'

import type { NotificationSettings as NotificationSettingsType } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsToggle from '../../../components/settings/SettingsToggle'

interface Props {
  notifications: NotificationSettingsType
  onUpdate: (field: keyof NotificationSettingsType, value: boolean) => void
}

const NotificationSettings = ({ notifications, onUpdate }: Props) => {
  const notificationItems = [
    {
      title: 'New Bookings',
      description: 'Receive alerts whenever a new booking is created.',
      checked: notifications.newBookings,
      field: 'newBookings',
    },
    {
      title: 'KYC Requests',
      description: 'Get notified when helpers submit new KYC documents.',
      checked: notifications.kycRequests,
      field: 'kycRequests',
    },
    {
      title: 'Payment Updates',
      description: 'Receive transaction and payment status updates.',
      checked: notifications.paymentUpdates,
      field: 'paymentUpdates',
    },
    {
      title: 'Dispute Updates',
      description: 'Stay informed about customer disputes and their progress.',
      checked: notifications.disputeUpdates,
      field: 'disputeUpdates',
    },
    {
      title: 'Email Notifications',
      description: 'Enable email notifications for supported events.',
      checked: notifications.emailNotifications,
      field: 'emailNotifications',
    },
  ] as const

  const enabledCount = notificationItems.filter((item) => item.checked).length

  return (
    <SettingsCard
      title="Notification Preferences"
      description="Manage the notifications received by the DOSTH admin."
      icon={<Bell size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-5">
        {/* Notification Summary */}
        <div
          className="
          flex flex-col gap-3 rounded-xl border
          border-slate-200 bg-slate-50 p-4
          sm:flex-row sm:items-center sm:justify-between
          dark:border-slate-700 dark:bg-slate-950
        "
        >
          <div className="flex items-center gap-3">
            <div
              className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl bg-primary-soft
              text-[var(--primary-color)]
            "
            >
              <BellRing size={20} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Notification Overview
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Choose which updates you want to receive.
              </p>
            </div>
          </div>

          <span
            className="
            w-fit rounded-full bg-primary-soft
            px-3 py-1.5 text-xs font-semibold
            text-[var(--primary-color)]
          "
          >
            {enabledCount} of {notificationItems.length} enabled
          </span>
        </div>

        {/* Notification Options */}
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {notificationItems.map((item) => (
            <div key={item.field} className="py-1 first:pt-0 last:pb-0">
              <SettingsToggle
                title={item.title}
                description={item.description}
                checked={item.checked}
                onChange={(value) => onUpdate(item.field, value)}
              />
            </div>
          ))}
        </div>

        {/* Information */}
        <div
          className="
          rounded-xl border border-blue-100
          bg-blue-50/70 px-4 py-3
          dark:border-blue-900/50 dark:bg-blue-950/30
        "
        >
          <p className="text-xs leading-relaxed text-blue-800 dark:text-blue-300">
            Notification preferences are applied through the existing settings configuration.
            Availability depends on the supported notification services.
          </p>
        </div>
      </div>
    </SettingsCard>
  )
}

export default NotificationSettings
