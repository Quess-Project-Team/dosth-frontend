// import { useRef, useState } from 'react'
// import {
//   Camera,
//   Mail,
//   Phone,
//   MapPin,
//   Pencil,
//   Upload,
//   Trash2,
//   Loader2,
// } from 'lucide-react'

// import type { AdminProfile } from '../../types/settings.types'

// interface Props {
//   profile: AdminProfile
//   onEdit: () => void
//   profilePictureUrl: string | null
//   hasProfilePicture: boolean
//   onUpload: (file: File) => Promise<void>
//   onRemove: () => Promise<void>
// }

// const ProfileCard = ({
//   profile,
//   onEdit,
//   profilePictureUrl,
//   hasProfilePicture,
//   onUpload,
//   onRemove,
// }: Props) => {
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const initials = profile.name
//     .split(' ')
//     .filter(Boolean)
//     .map((part) => part[0])
//     .join('')
//     .slice(0, 2)
//     .toUpperCase()

//   // Open image picker
//   const handleChoosePhoto = () => {
//     setMenuOpen(false)
//     setError('')
//     fileInputRef.current?.click()
//   }

//   // Validate and upload image
//   const handleFileChange = async (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0]

//     if (!file) return

//     // Validate image type
//     if (!['image/png', 'image/jpeg'].includes(file.type)) {
//       setError('Please select a PNG or JPEG image.')
//       event.target.value = ''
//       return
//     }

//     // Validate file size (5 MB maximum)
//     if (file.size > 5 * 1024 * 1024) {
//       setError('Image size must not exceed 5 MB.')
//       event.target.value = ''
//       return
//     }

//     // Validate image dimensions
//     try {
//       const image = await createImageBitmap(file)

//       const isValidDimensions =
//         image.width <= 4096 && image.height <= 4096

//       image.close()

//       if (!isValidDimensions) {
//         setError(
//           'Image dimensions must not exceed 4096 × 4096 pixels.'
//         )
//         event.target.value = ''
//         return
//       }
//     } catch {
//       setError('Invalid image file. Please select a valid image.')
//       event.target.value = ''
//       return
//     }

//     setLoading(true)
//     setError('')

//     try {
//       await onUpload(file)
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : 'Unable to upload profile picture.'
//       )
//     } finally {
//       setLoading(false)
//       event.target.value = ''
//     }
//   }

//   // Remove profile picture
//   const handleRemovePhoto = async () => {
//     setMenuOpen(false)
//     setLoading(true)
//     setError('')

//     try {
//       await onRemove()
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : 'Unable to remove profile picture.'
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <section
//       className="
//         overflow-hidden rounded-2xl
//         border border-[#E9E5F2] bg-white
//         shadow-sm transition-all duration-200
//         hover:shadow-md
//         dark:border-[#39354F] dark:bg-[#211F32]
//       "
//     >
//       {/* Profile Header */}
//       <div
//         className="
//           relative h-32 overflow-visible
//           bg-gradient-to-r from-[#5145A5]
//           via-[#7664C5] to-[#A99BF5]
//         "
//       >
//         <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/20" />

//         <div className="pointer-events-none absolute right-12 top-12 h-28 w-28 rounded-full border border-white/20" />

//         <span
//           className="
//             absolute left-5 top-5 rounded-full
//             border border-white/25 bg-white/15
//             px-3 py-1.5 text-xs font-semibold
//             text-white backdrop-blur-sm
//           "
//         >
//           Admin Profile
//         </span>

//         {/* Profile Avatar */}
//         <div
//           className="
//             absolute -bottom-11 left-1/2 z-20
//             flex h-24 w-24 -translate-x-1/2
//             items-center justify-center rounded-full
//             border-[5px] border-white
//             bg-[#5145A5] text-3xl font-bold text-white
//             shadow-lg dark:border-[#211F32]
//           "
//         >
//           {profilePictureUrl ? (
//             <img
//               src={profilePictureUrl}
//               alt="Admin profile"
//               className="h-full w-full rounded-full object-cover"
//             />
//           ) : (
//             <span>{initials || 'AD'}</span>
//           )}

//           {/* Camera Button */}
//           <button
//             type="button"
//             onClick={() => setMenuOpen((previous) => !previous)}
//             disabled={loading}
//             aria-label="Profile picture options"
//             aria-expanded={menuOpen}
//             className="
//               absolute bottom-0 right-0 z-30
//               flex h-8 w-8 items-center justify-center
//               rounded-full border-[3px] border-white
//               bg-[#A99BF5] text-white shadow-sm
//               transition hover:bg-[#5145A5]
//               disabled:cursor-not-allowed disabled:opacity-60
//               dark:border-[#211F32]
//             "
//           >
//             {loading ? (
//               <Loader2 size={14} className="animate-spin" />
//             ) : (
//               <Camera size={14} />
//             )}
//           </button>

//           {/* Upload / Remove Menu */}
//           {menuOpen && !loading && (
//             <div
//               className="
//                 absolute left-1/2 top-full z-50 mt-3
//                 w-48 -translate-x-1/2
//                 overflow-hidden rounded-xl
//                 border border-[#E9E5F2] bg-white
//                 py-1 shadow-xl
//                 dark:border-[#39354F] dark:bg-[#211F32]
//               "
//             >
//               <button
//                 type="button"
//                 onClick={handleChoosePhoto}
//                 className="
//                   flex w-full items-center gap-3 px-4 py-3
//                   text-left text-sm font-medium
//                   text-[#25243A] hover:bg-[#F6F5FA]
//                   dark:text-[#F2F0FA] dark:hover:bg-[#302B48]
//                 "
//               >
//                 <Upload size={16} className="text-[#5145A5]" />
//                 {hasProfilePicture ? 'Change Photo' : 'Upload Photo'}
//               </button>

//               {hasProfilePicture && (
//                 <button
//                   type="button"
//                   onClick={handleRemovePhoto}
//                   className="
//                     flex w-full items-center gap-3 px-4 py-3
//                     text-left text-sm font-medium
//                     text-red-600 hover:bg-red-50
//                     dark:hover:bg-red-950/30
//                   "
//                 >
//                   <Trash2 size={16} />
//                   Remove Photo
//                 </button>
//               )}
//             </div>
//           )}

//           {/* Hidden File Input */}
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept="image/png,image/jpeg"
//             className="hidden"
//             onChange={handleFileChange}
//           />
//         </div>
//       </div>

//       {/* Profile Details */}
//       <div className="px-5 pb-5 pt-16 text-center">
//         <h2 className="break-words text-xl font-bold text-[#25243A] dark:text-[#F2F0FA]">
//           {profile.name}
//         </h2>

//         <span
//           className="
//             mt-2 inline-flex rounded-full
//             border border-[#E9E5F2]
//             bg-[#F6F5FA] px-4 py-1.5
//             text-xs font-semibold text-[#5145A5]
//             dark:border-[#39354F] dark:bg-[#2B2840]
//             dark:text-[#A99BF5]
//           "
//         >
//           {profile.role}
//         </span>

//         {/* Error Message */}
//         {error && (
//           <p
//             role="alert"
//             className="mt-3 text-xs font-medium text-red-600"
//           >
//             {error}
//           </p>
//         )}

//         <div className="my-5 border-t border-[#E9E5F2] dark:border-[#39354F]" />

//         {/* Contact Information */}
//         <div className="space-y-2 text-left">
//           {/* Email */}
//           <div
//             className="
//               flex min-w-0 items-center gap-3
//               rounded-xl p-3 transition-colors
//               hover:bg-[#F6F5FA]
//               dark:hover:bg-[#2B2840]
//             "
//           >
//             <span
//               className="
//                 flex h-10 w-10 shrink-0 items-center
//                 justify-center rounded-xl
//                 bg-[#F0EDFA] text-[#5145A5]
//                 dark:bg-[#302B48] dark:text-[#A99BF5]
//               "
//             >
//               <Mail size={17} />
//             </span>

//             <div className="min-w-0 flex-1">
//               <p className="text-[10px] font-semibold uppercase tracking-wider text-[#89869F] dark:text-[#AAA5C0]">
//                 Email Address
//               </p>
//               <p className="mt-0.5 break-all text-sm font-medium text-[#25243A] dark:text-[#F2F0FA]">
//                 {profile.email || 'Not available'}
//               </p>
//             </div>
//           </div>

//           {/* Phone */}
//           <div
//             className="
//               flex min-w-0 items-center gap-3
//               rounded-xl p-3 transition-colors
//               hover:bg-[#F6F5FA]
//               dark:hover:bg-[#2B2840]
//             "
//           >
//             <span
//               className="
//                 flex h-10 w-10 shrink-0 items-center
//                 justify-center rounded-xl
//                 bg-[#F0EDFA] text-[#5145A5]
//                 dark:bg-[#302B48] dark:text-[#A99BF5]
//               "
//             >
//               <Phone size={17} />
//             </span>

//             <div className="min-w-0 flex-1">
//               <p className="text-[10px] font-semibold uppercase tracking-wider text-[#89869F] dark:text-[#AAA5C0]">
//                 Phone Number
//               </p>
//               <p className="mt-0.5 text-sm font-medium text-[#25243A] dark:text-[#F2F0FA]">
//                 {profile.phone || 'Not available'}
//               </p>
//             </div>
//           </div>

//           {/* Location */}
//           <div
//             className="
//               flex min-w-0 items-center gap-3
//               rounded-xl p-3 transition-colors
//               hover:bg-[#F6F5FA]
//               dark:hover:bg-[#2B2840]
//             "
//           >
//             <span
//               className="
//                 flex h-10 w-10 shrink-0 items-center
//                 justify-center rounded-xl
//                 bg-[#F0EDFA] text-[#5145A5]
//                 dark:bg-[#302B48] dark:text-[#A99BF5]
//               "
//             >
//               <MapPin size={17} />
//             </span>

//             <div className="min-w-0 flex-1">
//               <p className="text-[10px] font-semibold uppercase tracking-wider text-[#89869F] dark:text-[#AAA5C0]">
//                 Location
//               </p>
//               <p className="mt-0.5 text-sm font-medium text-[#25243A] dark:text-[#F2F0FA]">
//                 {profile.location || 'Not available'}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Edit Profile Button */}
//         <button
//           onClick={onEdit}
//           type="button"
//           className="
//             mt-5 flex w-full items-center justify-center
//             gap-2 rounded-xl bg-[#5145A5]
//             px-4 py-3 text-sm font-semibold text-white
//             shadow-sm transition-all duration-200
//             hover:bg-[#403681] hover:shadow-md
//             active:scale-[0.98]
//             focus:outline-none focus:ring-2
//             focus:ring-[#A99BF5] focus:ring-offset-2
//             dark:focus:ring-offset-[#211F32]
//           "
//         >
//           <Pencil size={16} />
//           Edit Profile
//         </button>
//       </div>
//     </section>
//   )
// }

// export default ProfileCard

import { useRef, useState } from 'react'
import { Camera, Mail, Phone, MapPin, Pencil, Upload, Trash2, Loader2 } from 'lucide-react'

import type { AdminProfile } from '../../types/settings.types'

interface Props {
  profile: AdminProfile
  onEdit: () => void
  profilePictureUrl: string | null
  hasProfilePicture: boolean
  onUpload: (file: File) => Promise<void>
  onRemove: () => Promise<void>
}

const ProfileCard = ({
  profile,
  onEdit,
  profilePictureUrl,
  hasProfilePicture,
  onUpload,
  onRemove,
}: Props) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fileInputRef = useRef<HTMLInputElement>(null)

  const initials = (profile.name || '')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  // Open image picker
  const handleChoosePhoto = () => {
    setMenuOpen(false)
    setError('')
    fileInputRef.current?.click()
  }

  // Validate and upload image
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      setError('Please select a PNG or JPEG image.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5 MB.')
      event.target.value = ''
      return
    }

    try {
      const image = await createImageBitmap(file)

      const isValidDimensions = image.width <= 4096 && image.height <= 4096

      image.close()

      if (!isValidDimensions) {
        setError('Image dimensions must not exceed 4096 × 4096 pixels.')
        event.target.value = ''
        return
      }
    } catch {
      setError('Invalid image file. Please select a valid image.')
      event.target.value = ''
      return
    }

    setLoading(true)
    setError('')

    try {
      await onUpload(file)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload profile picture.')
    } finally {
      setLoading(false)
      event.target.value = ''
    }
  }

  // Remove profile picture
  const handleRemovePhoto = async () => {
    setMenuOpen(false)
    setLoading(true)
    setError('')

    try {
      await onRemove()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to remove profile picture.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="
      overflow-visible rounded-2xl
      border border-slate-200 bg-white
      shadow-sm transition-shadow duration-200
      hover:shadow-md
      dark:border-slate-800 dark:bg-slate-900
    "
    >
      {/* Profile Header */}
      <div
        className="
    relative h-32 overflow-visible rounded-t-2xl
    bg-slate-100 dark:bg-slate-800
  "

        style={{
          background: `linear-gradient(120deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 65%, #172554))`,
        }}
      >
        {/* Decorative shapes */}
        {/* <div
  className="
    pointer-events-none absolute -right-5 -top-10
    h-36 w-36 rounded-full border border-white/15
  "
/>

<div
  className="
    pointer-events-none absolute right-16 top-14
    h-24 w-24 rounded-full border border-white/15
  "
/> */}

        {/* Decorative shapes - clipped inside header only */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-2xl">
          <div
            className="
      absolute -right-5 -top-10
      h-36 w-36 rounded-full
      border border-white/15
    "
          />

          <div
            className="
      absolute right-16 top-14
      h-24 w-24 rounded-full
      border border-white/15
    "
          />
        </div>

        <span
          className="
          absolute left-5 top-5 inline-flex items-center
          rounded-full border border-white/25
          bg-white/15 px-3 py-1.5
          text-xs font-semibold text-white backdrop-blur-sm
        "
        >
          Admin Profile
        </span>

        {/* Profile Avatar */}
        <div
          className="
          absolute -bottom-11 left-1/2 z-20
          flex h-24 w-24 -translate-x-1/2
          items-center justify-center rounded-full
          border-[5px] border-white
          bg-[var(--primary-color)]
          text-3xl font-bold text-white shadow-lg
          dark:border-slate-900
        "
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Admin profile"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <span>{initials || 'AD'}</span>
          )}

          {/* Camera Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            disabled={loading}
            aria-label="Profile picture options"
            aria-expanded={menuOpen}
            className="
              absolute bottom-0 right-0 z-30
              flex h-8 w-8 items-center justify-center
              rounded-full border-[3px] border-white
              bg-[var(--primary-color)] text-white
              shadow-sm transition hover:brightness-90
              disabled:cursor-not-allowed disabled:opacity-60
              dark:border-slate-900
            "
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
          </button>

          {/* Upload / Remove Menu */}
          {menuOpen && !loading && (
            <div
              className="
              absolute left-1/2 top-full z-50 mt-3
              w-48 -translate-x-1/2
              overflow-hidden rounded-xl
              border border-slate-200 bg-white py-1
              shadow-xl dark:border-slate-700 dark:bg-slate-800
            "
            >
              <button
                type="button"
                onClick={handleChoosePhoto}
                className="
                  flex w-full items-center gap-3 px-4 py-3
                  text-left text-sm font-medium
                  text-slate-700 transition hover:bg-slate-50
                  dark:text-slate-200 dark:hover:bg-slate-700
                "
              >
                <Upload size={16} className="text-[var(--primary-color)]" />
                {hasProfilePicture ? 'Change Photo' : 'Upload Photo'}
              </button>

              {hasProfilePicture && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="
                    flex w-full items-center gap-3 px-4 py-3
                    text-left text-sm font-medium
                    text-red-600 transition hover:bg-red-50
                    dark:text-red-400 dark:hover:bg-red-950/30
                  "
                >
                  <Trash2 size={16} />
                  Remove Photo
                </button>
              )}
            </div>
          )}

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* Profile Details */}
      <div className="px-5 pb-5 pt-16 text-center">
        <h2
          className="
          break-words text-xl font-bold
          text-slate-900 dark:text-white
        "
        >
          {profile.name || 'Admin'}
        </h2>

        <span
          className="
          mt-2 inline-flex max-w-full items-center
          rounded-full border border-slate-200
          bg-slate-50 px-4 py-1.5
          text-xs font-semibold text-[var(--primary-color)]
          dark:border-slate-700 dark:bg-slate-800
        "
        >
          <span className="truncate">{profile.role || 'Administrator'}</span>
        </span>

        {/* Error Message */}
        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <div
          className="
          my-5 border-t border-slate-100
          dark:border-slate-800
        "
        />

        {/* Contact Information */}
        <div className="space-y-2 text-left">
          {/* Email */}
          <div
            className="
            flex min-w-0 items-center gap-3
            rounded-xl p-3 transition-colors
            hover:bg-slate-50 dark:hover:bg-slate-800
          "
          >
            <span
              className="
              flex h-10 w-10 shrink-0 items-center
              justify-center rounded-xl
              bg-primary-soft text-[var(--primary-color)]
            "
            >
              <Mail size={17} />
            </span>

            <div className="min-w-0 flex-1">
              <p
                className="
                text-[10px] font-semibold uppercase
                tracking-wider text-slate-400
              "
              >
                Email Address
              </p>

              <p
                className="
                mt-0.5 break-all text-sm font-medium
                text-slate-800 dark:text-slate-200
              "
              >
                {profile.email || 'Not available'}
              </p>
            </div>
          </div>

          {/* Phone */}
          <div
            className="
            flex min-w-0 items-center gap-3
            rounded-xl p-3 transition-colors
            hover:bg-slate-50 dark:hover:bg-slate-800
          "
          >
            <span
              className="
              flex h-10 w-10 shrink-0 items-center
              justify-center rounded-xl
              bg-primary-soft text-[var(--primary-color)]
            "
            >
              <Phone size={17} />
            </span>

            <div className="min-w-0 flex-1">
              <p
                className="
                text-[10px] font-semibold uppercase
                tracking-wider text-slate-400
              "
              >
                Phone Number
              </p>

              <p
                className="
                mt-0.5 text-sm font-medium
                text-slate-800 dark:text-slate-200
              "
              >
                {profile.phone || 'Not available'}
              </p>
            </div>
          </div>

          {/* Location */}
          <div
            className="
            flex min-w-0 items-center gap-3
            rounded-xl p-3 transition-colors
            hover:bg-slate-50 dark:hover:bg-slate-800
          "
          >
            <span
              className="
              flex h-10 w-10 shrink-0 items-center
              justify-center rounded-xl
              bg-primary-soft text-[var(--primary-color)]
            "
            >
              <MapPin size={17} />
            </span>

            <div className="min-w-0 flex-1">
              <p
                className="
                text-[10px] font-semibold uppercase
                tracking-wider text-slate-400
              "
              >
                Location
              </p>

              <p
                className="
                mt-0.5 text-sm font-medium
                text-slate-800 dark:text-slate-200
              "
              >
                {profile.location || 'Not available'}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Profile Button */}
        <button
          onClick={onEdit}
          type="button"
          className="
            mt-5 flex w-full items-center justify-center
            gap-2 rounded-xl
            bg-[var(--primary-color)]
            px-4 py-3 text-sm font-semibold text-white
            shadow-sm transition-all duration-200
            hover:brightness-95 hover:shadow-md
            active:scale-[0.98]
            focus:outline-none focus:ring-2
            focus:ring-[var(--primary-color)]
            focus:ring-offset-2
            dark:focus:ring-offset-slate-900
          "
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>
    </section>
  )
}

export default ProfileCard
