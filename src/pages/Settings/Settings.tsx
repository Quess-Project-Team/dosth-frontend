// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { Settings as SettingsIcon, Save } from 'lucide-react'

// import type {
//   AppSettings,
//   SettingsTab,
//   ActivityItem,
//   ThemeMode,
// } from '../../types/settings.types'

// import {
//   getAdminProfile,
//   getProfilePicture,
//   uploadProfilePicture,
//   removeProfilePicture,
// } from '../../services/profileService'

// import { fetchAuditLogs } from '../../services/auditLogService'

// import SettingsTabs from '../../components/settings/SettingsTabs'
// import SettingsInput from '../../components/settings/SettingsInput'

// import GeneralSettings from './sections/GeneralSettings'
// import NotificationSettings from './sections/NotificationSettings'
// import SecuritySettings from './sections/SecuritySettings'
// import AppearanceSettings from './sections/AppearanceSettings'
// import ActivitySettings from './sections/ActivitySettings'
// import AboutSettings from './sections/AboutSettings'
// import HelpSettings from './sections/HelpSettings'

// const defaultSettings: AppSettings = {
//   profile: {
//     name: 'Priya Sharma',
//     email: 'priya.sharma@dosth.com',
//     phone: '+91 98765 43210',
//     location: 'Bhubaneswar, Odisha',
//     role: 'Admin - DOSTH Application',
//   },

//   general: {
//     applicationName: 'MyDosth',
//     tagline: 'Together for a Better Community',
//     language: 'English',
//     timezone: 'IST (UTC +05:30)',
//   },

//   notifications: {
//     newBookings: true,
//     kycRequests: true,
//     paymentUpdates: true,
//     disputeUpdates: false,
//     emailNotifications: true,
//   },

//   security: {
//     twoFactorAuthentication: false,
//     loginAlerts: true,
//   },

//   theme: 'light',
//   primaryColor: '#2563EB',
// }

// const applyPrimaryColor = (color: string) => {
//   const root = document.documentElement

//   root.style.setProperty('--primary-color', color)

//   root.style.setProperty(
//     '--primary-color-hover',
//     `color-mix(in srgb, ${color} 85%, black)`,
//   )

//   root.style.setProperty(
//     '--primary-color-soft',
//     `color-mix(in srgb, ${color} 12%, transparent)`,
//   )
// }

// const Settings = () => {
//   const navigate = useNavigate()

//   const [activeTab, setActiveTab] = useState<SettingsTab>('general')

//   const [settings, setSettings] = useState<AppSettings>(() => {
//     try {
//       const saved = localStorage.getItem('dosth-settings')

//       if (saved) {
//         const parsed = JSON.parse(saved) as Partial<AppSettings>

//         return {
//           ...defaultSettings,
//           ...parsed,
//           profile: {
//             ...defaultSettings.profile,
//             ...parsed.profile,
//           },
//           general: {
//             ...defaultSettings.general,
//             ...parsed.general,
//           },
//           notifications: {
//             ...defaultSettings.notifications,
//             ...parsed.notifications,
//           },
//           security: {
//             ...defaultSettings.security,
//             ...parsed.security,
//           },
//         }
//       }
//     } catch (error) {
//       console.error('Could not load saved settings:', error)
//     }

//     return defaultSettings
//   })

//   const [activities, setActivities] = useState<ActivityItem[]>([])
//   const [loadingActivities, setLoadingActivities] = useState(false)

//   const [message, setMessage] = useState('')
//   const [showProfileEditor, setShowProfileEditor] = useState(false)

//   // Profile picture states
//   const [hasProfilePicture, setHasProfilePicture] = useState(false)
//   const [profilePictureVersion, setProfilePictureVersion] = useState('')
//   const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(null)

//   // Load saved primary colour immediately
//   useEffect(() => {
//     applyPrimaryColor(settings.primaryColor || '#2563EB')
//   }, [settings.primaryColor])

//   // Load admin profile and audit logs
//   useEffect(() => {
//     let isMounted = true

//     getAdminProfile()
//       .then((profile) => {
//         if (!isMounted) return

//         setSettings((prev) => ({
//           ...prev,
//           profile: {
//             ...prev.profile,
//             name: profile.username || prev.profile.name,
//             role: `Admin (${profile.role || 'ROLE_ADMIN'})`,
//           },
//           security: {
//             ...prev.security,
//             twoFactorAuthentication: profile.totpEnabled,
//           },
//         }))

//         // Load profile picture information
//         setHasProfilePicture(profile.hasProfilePicture ?? false)
//         setProfilePictureVersion(profile.profilePictureVersion || '')
//       })
//       .catch((err) => {
//         console.warn('Could not load live admin profile:', err)
//       })

//     setLoadingActivities(true)

//     fetchAuditLogs({ size: 10 })
//       .then((res) => {
//         if (!isMounted) return

//         if (res.logs && res.logs.length > 0) {
//           setActivities(
//             res.logs.map((item, idx) => ({
//               id: Number(item.id) || idx + 1,
//               title: item.actionLabel,
//               description: item.description,
//               time: new Date(item.timestamp).toLocaleString(),
//             })),
//           )
//         }
//       })
//       .catch((err) => {
//         console.warn('Could not load audit activity:', err)
//       })
//       .finally(() => {
//         if (isMounted) {
//           setLoadingActivities(false)
//         }
//       })

//     return () => {
//       isMounted = false
//     }
//   }, [])

//   // Load profile picture from backend
//   useEffect(() => {
//     let isMounted = true
//     let objectUrl: string | null = null

//     const loadPicture = async () => {
//       if (!hasProfilePicture) {
//         setProfilePictureUrl(null)
//         return
//       }

//       try {
//         const blob = await getProfilePicture()

//         if (!isMounted) return

//         objectUrl = URL.createObjectURL(blob)
//         setProfilePictureUrl(objectUrl)
//       } catch (error) {
//         console.error('Could not load profile picture:', error)

//         if (isMounted) {
//           setProfilePictureUrl(null)
//         }
//       }
//     }

//     loadPicture()

//     return () => {
//       isMounted = false

//       if (objectUrl) {
//         URL.revokeObjectURL(objectUrl)
//       }
//     }
//   }, [hasProfilePicture, profilePictureVersion])

//   // Apply Light, Dark, or Auto theme
//   useEffect(() => {
//     const root = document.documentElement
//     const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

//     const applyTheme = () => {
//       const shouldUseDark =
//         settings.theme === 'dark' ||
//         (settings.theme === 'auto' && mediaQuery.matches)

//       root.classList.toggle('dark', shouldUseDark)
//     }

//     applyTheme()

//     if (settings.theme === 'auto') {
//       mediaQuery.addEventListener('change', applyTheme)
//     }

//     return () => {
//       mediaQuery.removeEventListener('change', applyTheme)
//     }
//   }, [settings.theme])

//   // Update profile
//   const updateProfile = (
//     field: keyof AppSettings['profile'],
//     value: string,
//   ) => {
//     setSettings((prev) => ({
//       ...prev,
//       profile: {
//         ...prev.profile,
//         [field]: value,
//       },
//     }))
//   }

//   // Update general settings
//   const updateGeneral = (
//     field: keyof AppSettings['general'],
//     value: string,
//   ) => {
//     setSettings((prev) => ({
//       ...prev,
//       general: {
//         ...prev.general,
//         [field]: value,
//       },
//     }))
//   }

//   // Update notification settings
//   const updateNotification = (
//     field: keyof AppSettings['notifications'],
//     value: boolean,
//   ) => {
//     setSettings((prev) => ({
//       ...prev,
//       notifications: {
//         ...prev.notifications,
//         [field]: value,
//       },
//     }))
//   }

//   // Update security settings
//   const updateSecurity = (
//     field: keyof AppSettings['security'],
//     value: boolean,
//   ) => {
//     setSettings((prev) => ({
//       ...prev,
//       security: {
//         ...prev.security,
//         [field]: value,
//       },
//     }))
//   }

//   // Upload or replace profile picture
//   const handleProfilePictureUpload = async (file: File) => {
//     try {
//       const response = await uploadProfilePicture(file)

//       setHasProfilePicture(response.hasProfilePicture)
//       setProfilePictureVersion(response.profilePictureVersion)

//       setMessage('Profile picture updated successfully!')
//     } catch (error) {
//       console.error('Profile picture upload failed:', error)
//       setMessage('Profile picture upload failed. Please try again.')
//       throw error
//     }
//   }

//   // Remove profile picture
//   const handleProfilePictureRemove = async () => {
//     try {
//       await removeProfilePicture()

//       setHasProfilePicture(false)
//       setProfilePictureVersion('')
//       setProfilePictureUrl(null)

//       setMessage('Profile picture removed successfully!')
//     } catch (error) {
//       console.error('Profile picture removal failed:', error)
//       setMessage('Could not remove profile picture.')
//       throw error
//     }
//   }

//   // Save all settings
//   const handleSave = () => {
//     try {
//       localStorage.setItem('dosth-settings', JSON.stringify(settings))
//       setMessage('Settings saved successfully!')
//     } catch (error) {
//       console.error('Could not save settings:', error)
//       setMessage('Unable to save settings.')
//     }
//   }

//   // Reset settings
//   const handleReset = () => {
//     setSettings(defaultSettings)
//     applyPrimaryColor(defaultSettings.primaryColor)

//     try {
//       localStorage.removeItem('dosth-settings')
//       setMessage('Settings restored to default values.')
//     } catch (error) {
//       console.error('Could not reset settings:', error)
//       setMessage('Unable to reset settings.')
//     }
//   }

//   // Change active settings tab
//   const openTab = (tab: SettingsTab) => {
//     setActiveTab(tab)
//   }

//   // Open existing Change Password page
//   const handlePasswordChange = () => {
//     navigate('/change-password')
//   }

//   // Change theme and save immediately
//   const handleTheme = (theme: ThemeMode) => {
//     const updatedSettings = {
//       ...settings,
//       theme,
//     }

//     setSettings(updatedSettings)

//     try {
//       localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
//     } catch (error) {
//       console.error('Could not save theme preference:', error)
//       setMessage('Unable to save theme preference.')
//     }
//   }

//   // Change primary colour and save immediately
//   const handlePrimaryColor = (color: string) => {
//     // Apply colour immediately to the whole application
//     applyPrimaryColor(color)

//     const updatedSettings = {
//       ...settings,
//       primaryColor: color,
//     }

//     setSettings(updatedSettings)

//     try {
//       localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
//       setMessage('Primary colour updated successfully!')
//     } catch (error) {
//       console.error('Could not save primary color:', error)
//       setMessage('Unable to save primary color.')
//     }
//   }

//   return (
//     <div
//       className="
//         min-h-screen space-y-6
//         bg-[#F6F5FA] p-4 text-[#25243A]
//         md:p-6
//         dark:bg-[#151422] dark:text-[#F2F0FA]
//       "
//     >
//       {/* Settings Header */}
//       <div
//         className="
//           relative overflow-hidden rounded-2xl
//           border border-[#E9E5F2]
//           bg-gradient-to-r from-white via-[#F5F2FC] to-[#E5DFFA]
//           p-5 shadow-sm
//           dark:border-[#39354F]
//           dark:bg-gradient-to-r dark:from-[#211F32]
//           dark:via-[#292541] dark:to-[#393354]
//         "
//       >
//         <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <p className="mb-2 text-xs font-medium text-[#77748D] dark:text-[#AAA5C0]">
//               Admin <span className="mx-2">›</span> Settings
//             </p>

//             <div className="flex items-center gap-3">
//               <div
//                 className="rounded-xl border border-[var(--primary-color-soft)] p-3"
//                 style={{
//                   color: 'var(--primary-color)',
//                   backgroundColor: 'var(--primary-color-soft)',
//                 }}
//               >
//                 <SettingsIcon size={28} />
//               </div>

//               <div>
//                 <h1 className="text-2xl font-bold text-[#25243A] dark:text-[#F2F0FA]">
//                   Settings
//                 </h1>

//                 <p className="mt-1 text-sm text-[#77748D] dark:text-[#AAA5C0]">
//                   Manage your application preferences and system configuration
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={handleReset}
//               className="
//                 rounded-xl border border-[#E9E5F2]
//                 bg-white px-4 py-2.5 text-sm font-semibold
//                 text-[#77748D] transition hover:bg-[#F6F5FA]
//                 dark:border-[#39354F] dark:bg-[#211F32]
//                 dark:text-[#AAA5C0] dark:hover:bg-[#302B49]
//               "
//             >
//               Reset
//             </button>

//             <button
//               type="button"
//               onClick={handleSave}
//               className="
//                 flex items-center gap-2 rounded-xl
//                 px-5 py-2.5 text-sm font-semibold text-white
//                 shadow-sm transition hover:brightness-90 hover:shadow-md
//               "
//               style={{ backgroundColor: 'var(--primary-color)' }}
//             >
//               <Save size={17} />
//               Save Changes
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Feedback message */}
//       {message && (
//         <div
//           role="status"
//           className="
//             flex items-center justify-between gap-3
//             rounded-xl border px-4 py-3 text-sm
//           "
//           style={{
//             borderColor: 'var(--primary-color)',
//             backgroundColor: 'var(--primary-color-soft)',
//             color: 'var(--primary-color)',
//           }}
//         >
//           {message}

//           <button
//             type="button"
//             onClick={() => setMessage('')}
//             className="shrink-0 font-semibold hover:underline"
//           >
//             Dismiss
//           </button>
//         </div>
//       )}

//       {/* Settings navigation */}
//       <SettingsTabs activeTab={activeTab} onChange={setActiveTab} />

//       {/* General Settings */}
//       {activeTab === 'general' && (
//         <GeneralSettings
//           profile={settings.profile}
//           general={settings.general}
//           onEditProfile={() => setShowProfileEditor(true)}
//           onUpdateGeneral={updateGeneral}
//           onPassword={handlePasswordChange}
//           onActivity={() => openTab('activity')}
//           onSystem={() => openTab('about')}
//           profilePictureUrl={profilePictureUrl}
//           hasProfilePicture={hasProfilePicture}
//           onUploadProfilePicture={handleProfilePictureUpload}
//           onRemoveProfilePicture={handleProfilePictureRemove}
//         />
//       )}

//       {/* Notification Settings */}
//       {activeTab === 'notifications' && (
//         <NotificationSettings
//           notifications={settings.notifications}
//           onUpdate={updateNotification}
//         />
//       )}

//       {/* Security Settings */}
//       {activeTab === 'security' && (
//         <SecuritySettings
//           security={settings.security}
//           onUpdate={updateSecurity}
//           onPassword={handlePasswordChange}
//         />
//       )}

//       {/* Appearance Settings */}
//       {activeTab === 'appearance' && (
//         <AppearanceSettings
//           theme={settings.theme}
//           primaryColor={settings.primaryColor}
//           onThemeChange={handleTheme}
//           onColorChange={handlePrimaryColor}
//         />
//       )}

//       {/* Activity Settings */}
//       {activeTab === 'activity' && (
//         <ActivitySettings
//           activities={activities}
//           loading={loadingActivities}
//           onViewAll={() => navigate('/audit-logs')}
//         />
//       )}

//       {/* About Settings */}
//       {activeTab === 'about' && <AboutSettings />}

//       {/* Help Settings */}
//       {activeTab === 'help' && <HelpSettings />}

//       {/* Profile edit dialog */}
//       {showProfileEditor && (
//         <div
//           className="
//             fixed inset-0 z-50 flex items-center justify-center
//             bg-[#151422]/50 p-4 backdrop-blur-sm
//           "
//         >
//           <div
//             className="
//               w-full max-w-lg rounded-2xl
//               border border-[#E9E5F2] bg-white p-6 shadow-2xl
//               dark:border-[#39354F] dark:bg-[#211F32]
//             "
//           >
//             <div className="mb-5 flex items-center justify-between">
//               <div>
//                 <h2 className="text-lg font-bold text-[#25243A] dark:text-[#F2F0FA]">
//                   Edit Admin Profile
//                 </h2>

//                 <p className="mt-1 text-xs text-[#77748D] dark:text-[#AAA5C0]">
//                   Update your administrator profile details.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowProfileEditor(false)}
//                 className="
//                   flex h-9 w-9 items-center justify-center
//                   rounded-lg text-[#77748D] transition
//                   hover:bg-[#F6F5FA]
//                   dark:text-[#AAA5C0] dark:hover:bg-[#302B49]
//                 "
//                 aria-label="Close profile editor"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="space-y-4">
//               <SettingsInput
//                 label="Full Name"
//                 value={settings.profile.name}
//                 onChange={(value) => updateProfile('name', value)}
//               />

//               <SettingsInput
//                 label="Email"
//                 type="email"
//                 value={settings.profile.email}
//                 onChange={(value) => updateProfile('email', value)}
//               />

//               <SettingsInput
//                 label="Phone"
//                 value={settings.profile.phone}
//                 onChange={(value) => updateProfile('phone', value)}
//               />

//               <SettingsInput
//                 label="Location"
//                 value={settings.profile.location}
//                 onChange={(value) => updateProfile('location', value)}
//               />
//             </div>

//             <div className="mt-6 flex justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={() => setShowProfileEditor(false)}
//                 className="
//                   rounded-xl border border-[#E9E5F2]
//                   px-4 py-2 text-sm font-semibold
//                   text-[#77748D] transition
//                   hover:bg-[#F6F5FA]
//                   dark:border-[#39354F] dark:text-[#AAA5C0]
//                   dark:hover:bg-[#302B49]
//                 "
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowProfileEditor(false)
//                   setMessage(
//                     'Profile changes are ready. Click Save Changes to store them.',
//                   )
//                 }}
//                 className="
//                   rounded-xl px-5 py-2 text-sm font-semibold
//                   text-white transition hover:brightness-90
//                 "
//                 style={{ backgroundColor: 'var(--primary-color)' }}
//               >
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Settings

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Settings as SettingsIcon, Save, X } from 'lucide-react'

import type { AppSettings, SettingsTab, ActivityItem, ThemeMode } from '../../types/settings.types'

import {
  getAdminProfile,
  getProfilePicture,
  uploadProfilePicture,
  removeProfilePicture,
} from '../../services/profileService'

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

  // general: {
  //   applicationName: 'MyDosth',
  //   tagline: 'Together for a Better Community',
  //   language: 'English',
  //   timezone: 'IST (UTC +05:30)',
  // },

  general: {
    applicationName: 'MyDosth',
    tagline: 'Together for a Better Community',
    language: 'English',
    timezone: 'Asia/Kolkata',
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

const applyPrimaryColor = (color: string) => {
  const root = document.documentElement

  root.style.setProperty('--primary-color', color)

  root.style.setProperty('--primary-color-hover', `color-mix(in srgb, ${color} 85%, black)`)

  root.style.setProperty('--primary-color-soft', `color-mix(in srgb, ${color} 12%, transparent)`)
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
          // general: {
          //   ...defaultSettings.general,
          //   ...parsed.general,
          // },

          general: {
            ...defaultSettings.general,
            ...parsed.general,
            timezone: parsed.general?.timezone === 'UTC' ? 'UTC' : 'Asia/Kolkata',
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

  // Profile picture states
  const [hasProfilePicture, setHasProfilePicture] = useState(false)
  const [profilePictureVersion, setProfilePictureVersion] = useState('')
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(null)

  // Apply saved primary colour globally
  useEffect(() => {
    applyPrimaryColor(settings.primaryColor || '#2563EB')
  }, [settings.primaryColor])

  // Load admin profile and audit logs
  useEffect(() => {
    let isMounted = true

    getAdminProfile()
      .then((profile) => {
        if (!isMounted) return

        setSettings((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            name: profile.username || prev.profile.name,
            role: `Admin (${profile.role || 'ROLE_ADMIN'})`,
          },
          security: {
            ...prev.security,
            twoFactorAuthentication: profile.totpEnabled,
          },
        }))

        setHasProfilePicture(profile.hasProfilePicture ?? false)
        setProfilePictureVersion(profile.profilePictureVersion || '')
      })
      .catch((err) => {
        console.warn('Could not load live admin profile:', err)
      })

    setLoadingActivities(true)

    fetchAuditLogs({ size: 10 })
      .then((res) => {
        if (!isMounted) return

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
        if (isMounted) {
          setLoadingActivities(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  // Load profile picture from backend
  useEffect(() => {
    let isMounted = true
    let objectUrl: string | null = null

    const loadPicture = async () => {
      if (!hasProfilePicture) {
        setProfilePictureUrl(null)
        return
      }

      try {
        const blob = await getProfilePicture()

        if (!isMounted) return

        objectUrl = URL.createObjectURL(blob)
        setProfilePictureUrl(objectUrl)
      } catch (error) {
        console.error('Could not load profile picture:', error)

        if (isMounted) {
          setProfilePictureUrl(null)
        }
      }
    }

    loadPicture()

    return () => {
      isMounted = false

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [hasProfilePicture, profilePictureVersion])

  // Apply Light, Dark, or Auto theme globally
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
  // const updateGeneral = (field: keyof AppSettings['general'], value: string) => {
  //   setSettings((prev) => ({
  //     ...prev,
  //     general: {
  //       ...prev.general,
  //       [field]: value,
  //     },
  //   }))
  // }

  // Update general settings
  // const updateGeneral = (
  //   field: keyof AppSettings['general'],
  //   value: string,
  // ) => {
  //   setSettings((prev) => {
  //     const updatedSettings = {
  //       ...prev,
  //       general: {
  //         ...prev.general,
  //         [field]: value,
  //       },
  //     }

  //     if (field === 'timezone') {
  //       try {
  //         localStorage.setItem(
  //           'dosth-settings',
  //           JSON.stringify(updatedSettings),
  //         )

  //         window.dispatchEvent(new Event('dosth-settings-updated'))
  //       } catch (error) {
  //         console.error('Could not save timezone:', error)
  //       }
  //     }

  //     return updatedSettings
  //   })
  // }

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

  // Upload or replace profile picture
  const handleProfilePictureUpload = async (file: File) => {
    try {
      const response = await uploadProfilePicture(file)

      setHasProfilePicture(response.hasProfilePicture)
      setProfilePictureVersion(response.profilePictureVersion)

      setMessage('Profile picture updated successfully!')
    } catch (error) {
      console.error('Profile picture upload failed:', error)
      setMessage('Profile picture upload failed. Please try again.')
      throw error
    }
  }

  // Remove profile picture
  const handleProfilePictureRemove = async () => {
    try {
      await removeProfilePicture()

      setHasProfilePicture(false)
      setProfilePictureVersion('')
      setProfilePictureUrl(null)

      setMessage('Profile picture removed successfully!')
    } catch (error) {
      console.error('Profile picture removal failed:', error)
      setMessage('Could not remove profile picture.')
      throw error
    }
  }

  // Save all settings
  // const handleSave = () => {
  //   try {
  //     localStorage.setItem('dosth-settings', JSON.stringify(settings))
  //     setMessage('Settings saved successfully!')
  //   } catch (error) {
  //     console.error('Could not save settings:', error)
  //     setMessage('Unable to save settings.')
  //   }
  // }

  // const handleSave = () => {
  //   try {
  //     localStorage.setItem('dosth-settings', JSON.stringify(settings))

  //     window.dispatchEvent(new Event('dosth-settings-updated'))

  //     setMessage('Settings saved successfully!')
  //   } catch (error) {
  //     console.error('Could not save settings:', error)
  //     setMessage('Unable to save settings.')
  //   }
  // }

  const updateGeneral = (field: keyof AppSettings['general'], value: string) => {
    const updatedSettings = {
      ...settings,
      general: {
        ...settings.general,
        [field]: value,
      },
    }

    setSettings(updatedSettings)

    // Save timezone immediately
    if (field === 'timezone') {
      try {
        localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))

        window.dispatchEvent(new Event('dosth-settings-updated'))
      } catch (error) {
        console.error('Could not save timezone:', error)
      }
    }
  }

  // Reset settings
  // const handleReset = () => {
  //   setSettings(defaultSettings)
  //   applyPrimaryColor(defaultSettings.primaryColor)

  //   try {
  //     localStorage.removeItem('dosth-settings')
  //     setMessage('Settings restored to default values.')
  //   } catch (error) {
  //     console.error('Could not reset settings:', error)
  //     setMessage('Unable to reset settings.')
  //   }
  // }

  // Save all settings
  const handleSave = () => {
    try {
      localStorage.setItem('dosth-settings', JSON.stringify(settings))

      window.dispatchEvent(new Event('dosth-settings-updated'))

      setMessage('Settings saved successfully!')
    } catch (error) {
      console.error('Could not save settings:', error)
      setMessage('Unable to save settings.')
    }
  }

  const handleReset = () => {
    setSettings(defaultSettings)
    applyPrimaryColor(defaultSettings.primaryColor)

    try {
      localStorage.removeItem('dosth-settings')

      window.dispatchEvent(new Event('dosth-settings-updated'))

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

  // Open existing Change Password page
  const handlePasswordChange = () => {
    navigate('/change-password')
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

  // Change primary colour and save immediately
  const handlePrimaryColor = (color: string) => {
    applyPrimaryColor(color)

    const updatedSettings = {
      ...settings,
      primaryColor: color,
    }

    setSettings(updatedSettings)

    try {
      localStorage.setItem('dosth-settings', JSON.stringify(updatedSettings))
      setMessage('Primary colour updated successfully!')
    } catch (error) {
      console.error('Could not save primary color:', error)
      setMessage('Unable to save primary color.')
    }
  }

  return (
    <div
      className="
    admin-page-background min-h-screen
    space-y-6 p-4 text-slate-800
    transition-colors duration-200
    md:p-6
    dark:text-slate-100
  "
    >
      {/* Settings Header */}
      <div
        className="
        relative overflow-hidden rounded-2xl
        border border-slate-200 bg-white
        p-5 shadow-sm
        dark:border-slate-800 dark:bg-slate-900
      "
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {/* <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Admin <span className="mx-2">/</span> Settings
            </p> */}

            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  color: 'var(--primary-color)',
                  backgroundColor: 'var(--primary-color-soft)',
                }}
              >
                <SettingsIcon size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Settings
                </h1>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Manage your application preferences and system configuration.
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handleReset}
              className="
                flex-1 rounded-xl border border-slate-200
                bg-white px-4 py-2.5 text-sm font-semibold
                text-slate-600 transition
                hover:bg-slate-50
                dark:border-slate-700 dark:bg-slate-800
                dark:text-slate-300 dark:hover:bg-slate-700
                sm:flex-none
              "
            >
              Reset
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="
                flex flex-1 items-center justify-center gap-2
                rounded-xl px-5 py-2.5 text-sm font-semibold
                text-white shadow-sm transition
                hover:brightness-95 hover:shadow-md
                focus:outline-none focus:ring-2
                focus:ring-[var(--primary-color)]
                focus:ring-offset-2
                dark:focus:ring-offset-slate-900
                sm:flex-none
              "
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Message */}
      {message && (
        <div
          role="status"
          className="
            flex items-center justify-between gap-3
            rounded-xl border px-4 py-3 text-sm
          "
          style={{
            borderColor: 'var(--primary-color)',
            backgroundColor: 'var(--primary-color-soft)',
            color: 'var(--primary-color)',
          }}
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage('')}
            className="shrink-0 rounded-md p-1 transition hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Settings Navigation */}
      <div
        className="
        rounded-2xl border border-slate-200
        bg-white p-2 shadow-sm
        dark:border-slate-800 dark:bg-slate-900
      "
      >
        <SettingsTabs activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <GeneralSettings
          profile={settings.profile}
          general={settings.general}
          onEditProfile={() => setShowProfileEditor(true)}
          onUpdateGeneral={updateGeneral}
          onPassword={handlePasswordChange}
          onActivity={() => openTab('activity')}
          onSystem={() => openTab('about')}
          profilePictureUrl={profilePictureUrl}
          hasProfilePicture={hasProfilePicture}
          onUploadProfilePicture={handleProfilePictureUpload}
          onRemoveProfilePicture={handleProfilePictureRemove}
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
          onPassword={handlePasswordChange}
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

      {/* Profile Edit Dialog */}
      {showProfileEditor && (
        <div
          className="
            fixed inset-0 z-50 flex items-center
            justify-center bg-slate-950/60
            p-4 backdrop-blur-sm
          "
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowProfileEditor(false)
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-editor-title"
            className="
              w-full max-w-lg rounded-2xl
              border border-slate-200 bg-white
              p-5 shadow-2xl sm:p-6
              dark:border-slate-700 dark:bg-slate-900
            "
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <h2
                  id="profile-editor-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Edit Admin Profile
                </h2>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Update your administrator profile details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowProfileEditor(false)}
                className="
                  flex h-9 w-9 shrink-0 items-center
                  justify-center rounded-lg
                  text-slate-500 transition
                  hover:bg-slate-100 hover:text-slate-800
                  dark:text-slate-400 dark:hover:bg-slate-800
                  dark:hover:text-white
                "
                aria-label="Close profile editor"
              >
                <X size={19} />
              </button>
            </div>

            {/* Profile Fields */}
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

            {/* Modal Actions */}
            <div
              className="
              mt-6 flex flex-col-reverse gap-3
              border-t border-slate-100 pt-5
              sm:flex-row sm:justify-end
              dark:border-slate-800
            "
            >
              <button
                type="button"
                onClick={() => setShowProfileEditor(false)}
                className="
                  rounded-xl border border-slate-200
                  px-5 py-2.5 text-sm font-semibold
                  text-slate-600 transition
                  hover:bg-slate-50
                  dark:border-slate-700 dark:text-slate-300
                  dark:hover:bg-slate-800
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfileEditor(false)
                  setMessage('Profile changes are ready. Click Save Changes to store them.')
                }}
                className="
                  rounded-xl px-5 py-2.5
                  text-sm font-semibold text-white
                  transition hover:brightness-95
                  focus:outline-none focus:ring-2
                  focus:ring-[var(--primary-color)]
                  focus:ring-offset-2
                  dark:focus:ring-offset-slate-900
                "
                style={{ backgroundColor: 'var(--primary-color)' }}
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
