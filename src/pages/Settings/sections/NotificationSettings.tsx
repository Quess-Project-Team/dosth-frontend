import { Bell } from 'lucide-react'

import type { NotificationSettings as NotificationSettingsType } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'
import SettingsToggle from '../../../components/settings/SettingsToggle'

interface Props {
  notifications: NotificationSettingsType
  onUpdate: (field: keyof NotificationSettingsType, value: boolean) => void
}

const NotificationSettings = ({ notifications, onUpdate }: Props) => {
  return (
    <SettingsCard
      title="Notification Preferences"
      description="Manage the notifications received by the DOSTH admin."
      icon={<Bell size={22} className="text-[var(--primary-color)]" />}
    >
      <SettingsToggle
        title="New Bookings"
        description="Receive alerts when a new booking is created."
        checked={notifications.newBookings}
        onChange={(value) => onUpdate('newBookings', value)}
      />

      <SettingsToggle
        title="KYC Requests"
        description="Receive alerts for new helper KYC submissions."
        checked={notifications.kycRequests}
        onChange={(value) => onUpdate('kycRequests', value)}
      />

      <SettingsToggle
        title="Payment Updates"
        description="Receive transaction and payment status updates."
        checked={notifications.paymentUpdates}
        onChange={(value) => onUpdate('paymentUpdates', value)}
      />

      <SettingsToggle
        title="Dispute Updates"
        description="Receive updates about customer disputes."
        checked={notifications.disputeUpdates}
        onChange={(value) => onUpdate('disputeUpdates', value)}
      />

      <SettingsToggle
        title="Email Notifications"
        description="Enable email notifications for supported events."
        checked={notifications.emailNotifications}
        onChange={(value) => onUpdate('emailNotifications', value)}
      />
    </SettingsCard>
  )
}

export default NotificationSettings
