import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Settings as SettingsIcon, Save } from 'lucide-react'

import type { AppSettings, SettingsTab, ActivityItem, ThemeMode } from '../../types/settings.types'

import { getAdminProfile } from '../../services/profileService'
import { fetchAuditLogs } from '../../services/auditLogService'

import SettingsTabs from '../../components/settings/SettingsTabs'
import SettingsInput from '../../components/settings/SettingsInput'

import GeneralSettings from './sections/GeneralSettings'
import NotificationSettings from './sections/NotificationSettings'
import SecuritySettings from './sections/SecuritySettings'
import AppearanceSettings from './sections/AppearanceSettings'
import ActivitySettings from './sections/ActivitySettings'
import AboutSettings from './sections/AboutSettings'
import HelpSettings from './sections/HelpSettings'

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

const Settings = () => {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<SettingsTab>('general')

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

  // Load admin profile and audit logs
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
        console.warn('Could not load live admin profile:', err)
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
        console.warn('Could not load audit activity:', err)
      })
      .finally(() => {
        setLoadingActivities(false)
      })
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

  // Apply selected primary color throughout the application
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
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }))
  }

  // Update general settings
  const updateGeneral = (field: keyof AppSettings['general'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        [field]: value,
      },
    }))
  }

  // Update notification settings
  const updateNotification = (field: keyof AppSettings['notifications'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value,
      },
    }))
  }

  // Update security settings
  const updateSecurity = (field: keyof AppSettings['security'], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        [field]: value,
      },
    }))
  }

  // Save all settings
  const handleSave = () => {
    try {
      localStorage.setItem('dosth-settings', JSON.stringify(settings))
      setMessage('Settings saved successfully!')
    } catch (error) {
      console.error('Could not save settings:', error)
      setMessage('Unable to save settings.')
    }
  }

  // Reset settings
  const handleReset = () => {
    setSettings(defaultSettings)

    try {
      localStorage.removeItem('dosth-settings')
      setMessage('Settings restored to default values.')
    } catch (error) {
      console.error('Could not reset settings:', error)
      setMessage('Unable to reset settings.')
    }
  }

  // Change active settings tab
  const openTab = (tab: SettingsTab) => {
    setActiveTab(tab)
  }

  // Password message
  const showPasswordMessage = () => {
    setMessage('Password change requires the backend password API.')
  }

  // Change theme and save immediately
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

  // Change primary color and save immediately
  const handlePrimaryColor = (color: string) => {
    const updatedSettings = {
      ...settings,
      primaryColor: color,
    }

    setSettings(updatedSettings)

    try {
      localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
    } catch (error) {
      console.error('Could not save primary color:', error)
      setMessage('Unable to save primary color.')
    }
  }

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
          className="flex items-center justify-between rounded-lg border border-[var(--primary-color)] bg-[var(--primary-color-soft)] px-4 py-3 text-sm text-slate-800 dark:text-slate-100"
        >
          {message}

          <button onClick={() => setMessage('')} className="font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Settings navigation */}
      <SettingsTabs activeTab={activeTab} onChange={setActiveTab} />

      {/* General Settings */}
      {activeTab === 'general' && (
        <GeneralSettings
          profile={settings.profile}
          general={settings.general}
          onEditProfile={() => setShowProfileEditor(true)}
          onUpdateGeneral={updateGeneral}
          onPassword={showPasswordMessage}
          onActivity={() => openTab('activity')}
          onSystem={() => openTab('about')}
        />
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <NotificationSettings
          notifications={settings.notifications}
          onUpdate={updateNotification}
        />
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <SecuritySettings
          security={settings.security}
          onUpdate={updateSecurity}
          onPassword={showPasswordMessage}
        />
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <AppearanceSettings
          theme={settings.theme}
          primaryColor={settings.primaryColor}
          onThemeChange={handleTheme}
          onColorChange={handlePrimaryColor}
        />
      )}

      {/* Activity Settings */}
      {activeTab === 'activity' && (
        <ActivitySettings
          activities={activities}
          loading={loadingActivities}
          onViewAll={() => navigate('/audit-logs')}
        />
      )}

      {/* About Settings */}
      {activeTab === 'about' && <AboutSettings />}

      {/* Help Settings */}
      {activeTab === 'help' && <HelpSettings />}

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
