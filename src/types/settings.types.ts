export type SettingsTab =
  'general' | 'notifications' | 'security' | 'appearance' | 'about' | 'activity' | 'help'

export type ThemeMode = 'light' | 'dark' | 'auto'

export interface AdminProfile {
  name: string
  email: string
  phone: string
  location: string
  role: string
}

export interface GeneralSettings {
  applicationName: string
  tagline: string
  language: string
  timezone: string
}

export interface NotificationSettings {
  newBookings: boolean
  kycRequests: boolean
  paymentUpdates: boolean
  disputeUpdates: boolean
  emailNotifications: boolean
}

export interface SecuritySettings {
  twoFactorAuthentication: boolean
  loginAlerts: boolean
}

export interface AppSettings {
  profile: AdminProfile
  general: GeneralSettings
  notifications: NotificationSettings
  security: SecuritySettings
  theme: ThemeMode
  primaryColor: string
}

export interface ActivityItem {
  id: number
  title: string
  description: string
  time: string
}
