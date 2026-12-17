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
  // const [settings, setSettings] = useState<AppSettings>(defaultSettings)

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('dosth-settings')

      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AppSettings>

        return {
          ...defaultSettings,
          ...parsed,
          profile: {
            ...defaultSettings.profile,
            ...parsed.profile,
          },
          general: {
            ...defaultSettings.general,
            ...parsed.general,
          },
          notifications: {
            ...defaultSettings.notifications,
            ...parsed.notifications,
          },
          security: {
            ...defaultSettings.security,
            ...parsed.security,
          },
        }
      }
    } catch (error) {
      console.error('Could not load saved settings:', error)
    }

    return defaultSettings
  })

  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [loadingActivities, setLoadingActivities] = useState(false)

  const [message, setMessage] = useState('')
  const [showProfileEditor, setShowProfileEditor] = useState(false)

  // Load admin profile, saved settings, and audit logs
  useEffect(() => {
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

    // Load saved settings
    // try {
    //   const saved = localStorage.getItem('dosth-settings')

    //   if (saved) {
    //     const parsed = JSON.parse(saved) as Partial<AppSettings>

    //     setSettings((prev) => ({
    //       ...prev,
    //       ...parsed,
    //       general: {
    //         ...prev.general,
    //         ...parsed.general,
    //       },
    //       notifications: {
    //         ...prev.notifications,
    //         ...parsed.notifications,
    //       },
    //       security: {
    //         ...prev.security,
    //         ...parsed.security,
    //       },
    //     }))
    //   }
    // } catch {
    //   console.error('Could not load saved settings.')
    // }
  }, [])

  // Apply Light, Dark, or Auto theme
  useEffect(() => {
    const root = document.documentElement

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = () => {
      const shouldUseDark =
        settings.theme === 'dark' || (settings.theme === 'auto' && mediaQuery.matches)

      root.classList.toggle('dark', shouldUseDark)
    }

    applyTheme()

    if (settings.theme === 'auto') {
      mediaQuery.addEventListener('change', applyTheme)
    }

    return () => {
      mediaQuery.removeEventListener('change', applyTheme)
    }
  }, [settings.theme])

  // Apply selected Primary Color throughout the application
  // useEffect(() => {
  //   const root = document.documentElement

  //   root.style.setProperty('--primary-color', settings.primaryColor)

  //   root.style.setProperty(
  //     '--primary-color-soft',
  //     `color-mix(in srgb, ${settings.primaryColor} 12%, transparent)`,
  //   )
  // }, [settings.primaryColor])

  // Apply selected Primary Color throughout the application
  useEffect(() => {
    const root = document.documentElement

    root.style.setProperty('--primary-color', settings.primaryColor)

    root.style.setProperty(
      '--primary-color-hover',
      `color-mix(in srgb, ${settings.primaryColor} 85%, black)`,
    )

    root.style.setProperty(
      '--primary-color-soft',
      `color-mix(in srgb, ${settings.primaryColor} 12%, transparent)`,
    )
  }, [settings.primaryColor])

  // Update profile
  const updateProfile = (field: keyof AppSettings['profile'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }))
  }

  // Update general settings
  const updateGeneral = (field: keyof AppSettings['general'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      general: { ...prev.general, [field]: value },
    }))
  }

  // Update notification settings
  const updateNotification = (field: keyof AppSettings['notifications'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [field]: value },
    }))
  }

  // Update security settings
  const updateSecurity = (field: keyof AppSettings['security'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      security: { ...prev.security, [field]: value },
    }))
  }

  // Save settings
  const handleSave = () => {
    try {
      localStorage.setItem('dosth-settings', JSON.stringify(settings))
      setMessage('Settings saved successfully!')
    } catch {
      setMessage('Unable to save settings.')
    }
  }

  // Reset settings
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

  // // Change theme
  // const handleTheme = (theme: ThemeMode) => {
  //   setSettings((prev) => ({ ...prev, theme }))
  // }

  // Change and immediately save theme
  const handleTheme = (theme: ThemeMode) => {
    const updatedSettings = {
      ...settings,
      theme,
    }

    setSettings(updatedSettings)

    try {
      localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
    } catch (error) {
      console.error('Could not save theme preference:', error)
      setMessage('Unable to save theme preference.')
    }
  }

  // Change primary color
  // const handlePrimaryColor = (color: string) => {
  //   setSettings((prev) => ({
  //     ...prev,
  //     primaryColor: color,
  //   }))
  // }

  // Change and immediately save primary color
  const handlePrimaryColor = (color: string) => {
    const updatedSettings = {
      ...settings,
      primaryColor: color,
    }

    // Update UI immediately
    setSettings(updatedSettings)

    // Save selected color in localStorage
    try {
      localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
    } catch (error) {
      console.error('Could not save primary color:', error)
      setMessage('Unable to save primary color.')
    }
  }

  // Reusable Primary Color selector
  // const renderColorOptions = (large = false) => (
  //   <div className="flex flex-wrap gap-3">
  //     {colorOptions.map((color) => (
  //       <button
  //         key={color}
  //         type="button"
  //         aria-label={`Select color ${color}`}
  //         aria-pressed={settings.primaryColor === color}
  //         onClick={() => handlePrimaryColor(color)}
  //         className={`rounded-full border-2 transition ${large ? 'h-9 w-9' : 'h-9 w-9'} ${
  //           settings.primaryColor === color
  //             ? 'border-[var(--primary-color)] ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
  //             : 'border-white dark:border-slate-700'
  //         }`}
  //         style={{ backgroundColor: color }}
  //       />
  //     ))}
  //   </div>
  // )

  // Reusable Primary Color selector
  const renderColorOptions = () => (
    <div className="flex flex-wrap items-center gap-4">
      {colorOptions.map((color) => {
        const isSelected = settings.primaryColor === color

        return (
          <button
            key={color}
            type="button"
            aria-label={`Select primary color ${color}`}
            aria-pressed={isSelected}
            title={`Select ${color}`}
            onClick={() => handlePrimaryColor(color)}
            className={`flex h-11 w-11 items-center justify-center rounded-full
            transition-all duration-200 hover:scale-110
            ${
              isSelected
                ? 'ring-2 ring-[var(--primary-color)] ring-offset-2 dark:ring-offset-slate-900'
                : 'hover:ring-2 hover:ring-slate-300 hover:ring-offset-2 dark:hover:ring-slate-600'
            }`}
            style={{ backgroundColor: color }}
          >
            {isSelected && <span className="text-lg font-bold text-white">✓</span>}
          </button>
        )
      })}
    </div>
  )

  // Reusable Theme Mode selector
  const renderThemeOptions = () => (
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
          type="button"
          onClick={() => handleTheme(mode)}
          className={`flex flex-col items-center gap-2 rounded-lg border p-3 text-sm font-medium transition ${
            settings.theme === mode
              ? 'border-[var(--primary-color)] bg-[var(--primary-color-soft)] text-[var(--primary-color)]'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Icon size={21} />
          {label}
        </button>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen space-y-5 bg-slate-50 p-4 text-slate-900 md:p-6 dark:bg-slate-950 dark:text-slate-100">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
            Admin <span className="mx-2">›</span> Settings
          </p>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--primary-color-soft)] p-3 text-[var(--primary-color)]">
              <SettingsIcon size={29} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Manage your application preferences and system configuration
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Reset
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-[var(--primary-color)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-90"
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
          // className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300"
          className="flex items-center justify-between rounded-lg border border-[var(--primary-color)] bg-[var(--primary-color-soft)] px-4 py-3 text-sm text-slate-800 dark:text-slate-100"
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

            {/* Help card */}
            {/* <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-slate-700 dark:bg-slate-900"> */}
            <div className="flex items-center gap-3 rounded-xl border border-[var(--primary-color)] bg-[var(--primary-color-soft)] p-4 dark:border-slate-700">
              <div className="rounded-full bg-white p-3 text-[var(--primary-color)] dark:bg-slate-800">
                <Headphones size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Need Help?</h3>

                <p className="text-xs text-slate-500 dark:text-slate-400">Contact Support</p>
              </div>

              <ChevronRight className="text-[var(--primary-color)]" size={20} />
            </div>
          </div>

          {/* Right settings column */}
          <div className="space-y-5">
            {/* General settings */}
            <SettingsCard
              title="General Settings"
              description="Configure basic application settings"
              // icon={<SettingsIcon size={22} />}
              icon={<SettingsIcon size={22} className="text-[var(--primary-color)]" />}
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
                  <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Default Language
                  </label>

                  <select
                    value={settings.general.language}
                    onChange={(e) => updateGeneral('language', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Odia</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Time Zone
                  </label>

                  <select
                    value={settings.general.timezone}
                    onChange={(e) => updateGeneral('timezone', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option>IST (UTC +05:30)</option>
                    <option>UTC</option>
                  </select>
                </div>
              </div>
            </SettingsCard>

            {/* Notifications and security */}
            <div className="grid gap-5 xl:grid-cols-2">
              {/* Notification preferences */}
              <SettingsCard
                title="Notification Preferences"
                description="Choose what notifications you want to receive"
                // icon={<Bell size={23} />}
                icon={<Bell size={22} className="text-[var(--primary-color)]" />}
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

              {/* Security settings */}
              <SettingsCard
                title="Security Settings"
                description="Keep your account secure"
                // icon={<ShieldCheck size={23} />}
                icon={<ShieldCheck size={22} className="text-[var(--primary-color)]" />}
              >
                <button
                  onClick={showPasswordMessage}
                  className="mb-3 flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left hover:bg-[var(--primary-color-soft)] dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-3">
                    <LockKeyhole className="text-[var(--primary-color)]" size={23} />

                    <span>
                      <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                        Change Password
                      </span>

                      <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                        Update your password regularly
                      </span>
                    </span>
                  </span>

                  <ChevronRight className="text-[var(--primary-color)]" />
                </button>

                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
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
              {/* Appearance settings */}
              <SettingsCard
                title="Appearance Settings"
                description="Customize the look and feel"
                // icon={<Palette size={23} />}
                icon={<Palette size={22} className="text-[var(--primary-color)]" />}
              >
                <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Theme Mode
                </p>

                {renderThemeOptions()}

                <div className="mt-5">
                  <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Primary Color
                  </p>

                  {renderColorOptions()}
                </div>

                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  {/* Your selected theme and color are applied immediately. Click Save Changes to store
                  your preference. */}
                  Theme changes are saved automatically. Click Save Changes to store your other
                  settings and primary color preference.
                </p>
              </SettingsCard>

              <SystemInformation />
            </div>

            {/* Recent activity */}
            <RecentActivity activities={activities} onViewAll={() => navigate('/audit-logs')} />
          </div>
        </div>
      )}

      {/* Notifications tab */}
      {activeTab === 'notifications' && (
        <SettingsCard
          title="Notification Preferences"
          description="Manage the notifications received by the DOSTH admin."
          // icon={<Bell size={23} />}
          icon={<Bell size={22} className="text-[var(--primary-color)]" />}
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
          // icon={<ShieldCheck size={23} />}
          icon={<ShieldCheck size={22} className="text-primary" />}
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

          <div className="mt-5 rounded-lg border border-slate-200 p-4 dark:border-slate-700">
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">
              Password Management
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Password updates must be processed through the authenticated backend.
            </p>

            <button
              onClick={showPasswordMessage}
              className="mt-3 rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-semibold text-white hover:brightness-90"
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
          // icon={<Palette size={23} />}
          icon={<Palette size={22} className="text-primary" />}
        >
          <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
            Theme Mode
          </p>

          {renderThemeOptions()}

          <p className="mb-3 mt-6 text-sm font-semibold text-slate-800 dark:text-slate-200">
            Primary Color
          </p>
          {/* {renderColorOptions(true)} */}
          {renderColorOptions()}
        </SettingsCard>
      )}

      {/* System logs tab */}
      {activeTab === 'system-logs' && (
        <SettingsCard
          title="System Logs"
          description="Live administrative and system activity from backend audit logs."
          // icon={<FileText size={23} />}
          icon={<FileText size={22} className="text-primary" />}
        >
          {loadingActivities ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading audit records...
            </p>
          ) : activities.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No recent system activity recorded.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {activities.map((activity) => (
                <div key={activity.id} className="py-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {activity.title}
                    </p>

                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {activity.time}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-700">
            <button
              onClick={() => navigate('/audit-logs')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-color)] hover:underline"
            >
              View Full Audit Logs &rarr;
            </button>
          </div>
        </SettingsCard>
      )}

      {/* Profile edit dialog */}
      {showProfileEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl dark:border dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Edit Admin Profile
              </h2>

              <button
                onClick={() => setShowProfileEditor(false)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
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
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowProfileEditor(false)
                  setMessage('Profile changes are ready. Click Save Changes to store them.')
                }}
                className="rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-semibold text-white hover:brightness-90"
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
