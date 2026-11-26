import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Settings as SettingsIcon,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  LockKeyhole,
  Headphones,
  ChevronRight,
  Sun,
  Moon,
  Monitor,
  FileText,
} from 'lucide-react'

import type { AppSettings, SettingsTab, ActivityItem, ThemeMode } from '../../types/settings.types'
import { getAdminProfile } from '../../services/profileService'
import { fetchAuditLogs } from '../../services/auditLogService'

import SettingsTabs from '../../components/settings/SettingsTabs'
import SettingsCard from '../../components/settings/SettingsCard'
import SettingsInput from '../../components/settings/SettingsInput'
import SettingsToggle from '../../components/settings/SettingsToggle'
import ProfileCard from '../../components/settings/ProfileCard'
import QuickActions from '../../components/settings/QuickActions'
import SystemInformation from '../../components/settings/SystemInformation'
import RecentActivity from '../../components/settings/RecentActivity'

const defaultSettings: AppSettings = {
  profile: {
    name: 'Priya Sharma',
    email: 'priya.sharma@dosth.com',
    phone: '+91 98765 43210',
    location: 'Bhubaneswar, Odisha',
    role: 'Admin - DOSTH Application',
  },

  general: {
    applicationName: 'DOSTH',
    tagline: 'Together for a Better Community',
    language: 'English',
    timezone: 'IST (UTC +05:30)',
  },

  notifications: {
    newBookings: true,
    kycRequests: true,
    paymentUpdates: true,
    disputeUpdates: false,
    emailNotifications: true,
  },

  security: {
    twoFactorAuthentication: false,
    loginAlerts: true,
  },

  theme: 'light',
  primaryColor: '#2563EB',
}

const colorOptions = ['#2563EB', '#7C3AED', '#16A34A', '#F97316', '#EC4899']

const Settings = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')

  const [settings, setSettings] = useState<AppSettings>(defaultSettings)
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [loadingActivities, setLoadingActivities] = useState(false)

  const [message, setMessage] = useState('')
  const [showProfileEditor, setShowProfileEditor] = useState(false)

  // Load live admin profile, saved preferences, and live audit logs when the page opens.
  useEffect(() => {
    // 1. Fetch live profile from backend GET /api/v1/admin/auth/me
    getAdminProfile()
      .then((profile) => {
        setSettings((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            name: profile.username || prev.profile.name,
            email: `${(profile.username || 'admin').toLowerCase()}@dosth.com`,
            role: `Admin (${profile.role || 'ROLE_ADMIN'})`,
          },
          security: {
            ...prev.security,
            twoFactorAuthentication: profile.totpEnabled,
          },
        }))
      })
      .catch((err) => {
        console.warn('Could not load live admin profile from /auth/me:', err)
      })

    // 2. Fetch live audit logs for Recent Activity
    setLoadingActivities(true)
    fetchAuditLogs({ size: 10 })
      .then((res) => {
        if (res.logs && res.logs.length > 0) {
          setActivities(
            res.logs.map((item, idx) => ({
              id: Number(item.id) || idx + 1,
              title: item.actionLabel,
              description: item.description,
              time: new Date(item.timestamp).toLocaleString(),
            })),
          )
        }
      })
      .catch((err) => {
        console.warn('Could not load live audit activity in Settings:', err)
      })
      .finally(() => {
        setLoadingActivities(false)
      })

    try {
      const saved = localStorage.getItem('dosth-settings')

      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AppSettings>

        setSettings((prev) => ({
          ...prev,
          ...parsed,
          general: {
            ...prev.general,
            ...parsed.general,
          },
          notifications: {
            ...prev.notifications,
            ...parsed.notifications,
          },
          security: {
            ...prev.security,
            ...parsed.security,
          },
        }))
      }
    } catch {
      console.error('Could not load saved settings.')
    }
  }, [])

  const updateProfile = (field: keyof AppSettings['profile'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }))
  }

  const updateGeneral = (field: keyof AppSettings['general'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      general: { ...prev.general, [field]: value },
    }))
  }

  const updateNotification = (field: keyof AppSettings['notifications'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [field]: value },
    }))
  }

  const updateSecurity = (field: keyof AppSettings['security'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      security: { ...prev.security, [field]: value },
    }))
  }

  const handleSave = () => {
    try {
      localStorage.setItem('dosth-settings', JSON.stringify(settings))

      setMessage('Settings saved successfully!')
    } catch {
      setMessage('Unable to save settings.')
    }
  }

  const handleReset = () => {
    setSettings(defaultSettings)
    localStorage.removeItem('dosth-settings')
    setMessage('Settings restored to default values.')
  }

  const openTab = (tab: SettingsTab) => {
    setActiveTab(tab)
  }

  const showPasswordMessage = () => {
    setMessage('Password change requires the backend password API.')
  }

  const handleTwoFactor = () => {
    setMessage('Two-factor authentication requires backend integration.')
  }

  const handleTheme = (theme: ThemeMode) => {
    setSettings((prev) => ({ ...prev, theme }))
  }

  return (
    <div className="min-h-screen space-y-5 bg-slate-50 p-4 md:p-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs text-slate-500">
            Admin <span className="mx-2">›</span> Settings
          </p>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <SettingsIcon size={29} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">Settings</h1>

              <p className="text-sm text-slate-500">
                Manage your application preferences and system configuration
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Reset
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Feedback message */}
      {message && (
        <div
          role="status"
          className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800"
        >
          {message}

          <button onClick={() => setMessage('')} className="font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Main navigation tabs */}
      <SettingsTabs activeTab={activeTab} onChange={setActiveTab} />

      {/* General tab */}
      {activeTab === 'general' && (
        <div className="grid items-start gap-5 xl:grid-cols-[290px_minmax(0,1fr)]">
          {/* Left profile column */}
          <div className="space-y-4">
            <ProfileCard profile={settings.profile} onEdit={() => setShowProfileEditor(true)} />

            <QuickActions
              onPassword={showPasswordMessage}
              onLogs={() => openTab('system-logs')}
              onSystem={() => setMessage('System information is displayed below.')}
            />

            <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="rounded-full bg-white p-3 text-blue-600">
                <Headphones size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-slate-900">Need Help?</h3>

                <p className="text-xs text-slate-500">Contact Support</p>
              </div>

              <ChevronRight className="text-blue-600" size={20} />
            </div>
          </div>

          {/* Right settings column */}
          <div className="space-y-5">
            <SettingsCard
              title="General Settings"
              description="Configure basic application settings"
              icon={<SettingsIcon size={22} />}
            >
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                <SettingsInput
                  label="Application Name"
                  value={settings.general.applicationName}
                  onChange={(value) => updateGeneral('applicationName', value)}
                />

                <SettingsInput
                  label="Tagline"
                  value={settings.general.tagline}
                  onChange={(value) => updateGeneral('tagline', value)}
                />

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-800">Default Language</label>

                  <select
                    value={settings.general.language}
                    onChange={(e) => updateGeneral('language', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Odia</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-800">Default Language</label>

                  <select
                    value={settings.general.language}
                    onChange={(e) => updateGeneral('language', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Odia</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-800">Time Zone</label>

                  <select
                    value={settings.general.timezone}
                    onChange={(e) => updateGeneral('timezone', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>IST (UTC +05:30)</option>
                    <option>UTC</option>
                  </select>
                </div>
              </div>
            </SettingsCard>

            {/* Notifications and security side by side */}
            <div className="grid gap-5 xl:grid-cols-2">
              <SettingsCard
                title="Notification Preferences"
                description="Choose what notifications you want to receive"
                icon={<Bell size={23} />}
              >
                <SettingsToggle
                  title="New Bookings"
                  description="Get notified when a new booking is made"
                  checked={settings.notifications.newBookings}
                  onChange={(value) => updateNotification('newBookings', value)}
                />

                <SettingsToggle
                  title="KYC Requests"
                  description="Get notified for new KYC verifications"
                  checked={settings.notifications.kycRequests}
                  onChange={(value) => updateNotification('kycRequests', value)}
                />

                <SettingsToggle
                  title="Payment Updates"
                  description="Get notified about payment status"
                  checked={settings.notifications.paymentUpdates}
                  onChange={(value) => updateNotification('paymentUpdates', value)}
                />

                <SettingsToggle
                  title="Dispute Updates"
                  description="Receive dispute-related notifications"
                  checked={settings.notifications.disputeUpdates}
                  onChange={(value) => updateNotification('disputeUpdates', value)}
                />
              </SettingsCard>

              <SettingsCard
                title="Security Settings"
                description="Keep your account secure"
                icon={<ShieldCheck size={23} />}
              >
                <button
                  onClick={showPasswordMessage}
                  className="mb-3 flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left hover:bg-blue-50"
                >
                  <span className="flex items-center gap-3">
                    <LockKeyhole className="text-blue-600" size={23} />

                    <span>
                      <span className="block text-sm font-semibold text-slate-800">
                        Change Password
                      </span>

                      <span className="mt-1 block text-xs text-slate-500">
                        Update your password regularly
                      </span>
                    </span>
                  </span>

                  <ChevronRight className="text-blue-600" />
                </button>

                <div className="rounded-lg border border-slate-200 p-4">
                  <SettingsToggle
                    title="Two-Factor Authentication"
                    description="Add an extra layer of security"
                    checked={settings.security.twoFactorAuthentication}
                    onChange={(value) => {
                      updateSecurity('twoFactorAuthentication', value)
                      handleTwoFactor()
                    }}
                  />

                  <SettingsToggle
                    title="Login Alerts"
                    description="Receive alerts about account login activity"
                    checked={settings.security.loginAlerts}
                    onChange={(value) => updateSecurity('loginAlerts', value)}
                  />
                </div>
              </SettingsCard>
            </div>

            {/* Appearance and system information */}
            <div className="grid gap-5 xl:grid-cols-2">
              <SettingsCard
                title="Appearance Settings"
                description="Customize the look and feel"
                icon={<Palette size={23} />}
              >
                <p className="mb-3 text-sm font-semibold text-slate-800">Theme Mode</p>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ['light', 'Light', Sun],
                      ['dark', 'Dark', Moon],
                      ['auto', 'Auto', Monitor],
                    ] as const
                  ).map(([mode, label, Icon]) => (
                    <button
                      key={mode}
                      onClick={() => handleTheme(mode)}
                      className={`flex flex-col items-center gap-2 rounded-lg border p-3 text-sm font-medium ${
                        settings.theme === mode
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon size={21} />
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="mb-3 text-sm font-semibold text-slate-800">Primary Color</p>

                  <div className="flex flex-wrap gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        aria-label={`Select color ${color}`}
                        onClick={() =>
                          setSettings((prev) => ({
                            ...prev,
                            primaryColor: color,
                          }))
                        }
                        className={`h-7 w-7 rounded-full border-2 ${
                          settings.primaryColor === color
                            ? 'border-slate-900 ring-2 ring-blue-200'
                            : 'border-white'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  Theme and color preferences are stored. Applying them across the complete
                  application requires shared theme integration.
                </p>
              </SettingsCard>

              <SystemInformation />
            </div>

            <RecentActivity
              activities={activities}
              onViewAll={() => navigate('/audit-logs')}
            />
          </div>
        </div>
      )}

      {/* Notifications tab */}
      {activeTab === 'notifications' && (
        <SettingsCard
          title="Notification Preferences"
          description="Manage the notifications received by the DOSTH admin."
          icon={<Bell size={23} />}
        >
          <SettingsToggle
            title="New Bookings"
            description="Receive alerts when a new booking is created."
            checked={settings.notifications.newBookings}
            onChange={(value) => updateNotification('newBookings', value)}
          />

          <SettingsToggle
            title="KYC Requests"
            description="Receive alerts for new helper KYC submissions."
            checked={settings.notifications.kycRequests}
            onChange={(value) => updateNotification('kycRequests', value)}
          />

          <SettingsToggle
            title="Payment Updates"
            description="Receive transaction and payment status updates."
            checked={settings.notifications.paymentUpdates}
            onChange={(value) => updateNotification('paymentUpdates', value)}
          />

          <SettingsToggle
            title="Dispute Updates"
            description="Receive updates about customer disputes."
            checked={settings.notifications.disputeUpdates}
            onChange={(value) => updateNotification('disputeUpdates', value)}
          />

          <SettingsToggle
            title="Email Notifications"
            description="Enable email notifications for supported events."
            checked={settings.notifications.emailNotifications}
            onChange={(value) => updateNotification('emailNotifications', value)}
          />
        </SettingsCard>
      )}

      {/* Security tab */}
      {activeTab === 'security' && (
        <SettingsCard
          title="Security Settings"
          description="Review account security preferences."
          icon={<ShieldCheck size={23} />}
        >
          <SettingsToggle
            title="Two-Factor Authentication"
            description="Add another authentication step to your account."
            checked={settings.security.twoFactorAuthentication}
            onChange={(value) => updateSecurity('twoFactorAuthentication', value)}
          />

          <SettingsToggle
            title="Login Alerts"
            description="Receive alerts about account login activity."
            checked={settings.security.loginAlerts}
            onChange={(value) => updateSecurity('loginAlerts', value)}
          />

          <div className="mt-5 rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-800">Password Management</h3>

            <p className="mt-1 text-sm text-slate-500">
              Password updates must be processed through the authenticated backend.
            </p>

            <button
              onClick={showPasswordMessage}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Change Password
            </button>
          </div>
        </SettingsCard>
      )}

      {/* Appearance tab */}
      {activeTab === 'appearance' && (
        <SettingsCard
          title="Appearance Settings"
          description="Customize the DOSTH admin interface."
          icon={<Palette size={23} />}
        >
          <p className="mb-3 text-sm font-semibold text-slate-800">Theme Mode</p>

          <div className="grid max-w-2xl grid-cols-3 gap-3">
            {(
              [
                ['light', 'Light', Sun],
                ['dark', 'Dark', Moon],
                ['auto', 'Auto', Monitor],
              ] as const
            ).map(([mode, label, Icon]) => (
              <button
                key={mode}
                onClick={() => handleTheme(mode)}
                className={`rounded-xl border p-5 ${
                  settings.theme === mode
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <Icon className="mx-auto mb-2" />
                {label}
              </button>
            ))}
          </div>

          <p className="mb-3 mt-6 text-sm font-semibold text-slate-800">Primary Color</p>

          <div className="flex gap-4">
            {colorOptions.map((color) => (
              <button
                key={color}
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    primaryColor: color,
                  }))
                }
                className={`h-9 w-9 rounded-full ${
                  settings.primaryColor === color ? 'ring-2 ring-slate-900 ring-offset-2' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </SettingsCard>
      )}

      {/* System logs tab */}
      {activeTab === 'system-logs' && (
        <SettingsCard
          title="System Logs"
          description="Live administrative and system activity from backend audit logs."
          icon={<FileText size={23} />}
        >
          {loadingActivities ? (
            <p className="py-6 text-center text-sm text-slate-500">Loading audit records...</p>
          ) : activities.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">No recent system activity recorded.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {activities.map((activity) => (
                <div key={activity.id} className="py-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-semibold text-slate-800">{activity.title}</p>
                    <span className="text-xs text-slate-400">{activity.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{activity.description}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
            <button
              onClick={() => navigate('/audit-logs')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
            >
              View Full Audit Logs &rarr;
            </button>
          </div>
        </SettingsCard>
      )}

      {/* Profile edit dialog */}
      {showProfileEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Admin Profile</h2>

              <button
                onClick={() => setShowProfileEditor(false)}
                className="text-slate-500 hover:text-slate-900"
                aria-label="Close profile editor"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <SettingsInput
                label="Full Name"
                value={settings.profile.name}
                onChange={(value) => updateProfile('name', value)}
              />

              <SettingsInput
                label="Email"
                type="email"
                value={settings.profile.email}
                onChange={(value) => updateProfile('email', value)}
              />

              <SettingsInput
                label="Phone"
                value={settings.profile.phone}
                onChange={(value) => updateProfile('phone', value)}
              />

              <SettingsInput
                label="Location"
                value={settings.profile.location}
                onChange={(value) => updateProfile('location', value)}
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowProfileEditor(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowProfileEditor(false)
                  setMessage('Profile changes are ready. Click Save Changes to store them.')
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings
