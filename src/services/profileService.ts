// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// export interface AdminProfile {
//   userId: number
//   username: string
//   role: string
//   accountStatus: string
//   totpEnabled: boolean
//   createdAt: string
//   updatedAt: string
//   tokenExpiresAt?: string | null
//   mustChangePassword: boolean
// }

// export async function getAdminProfile(): Promise<AdminProfile> {
//   const response = await axiosClient.get<AdminProfile>(ENDPOINTS.auth.me)
//   return response.data
// }

import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

// Admin profile interface
export interface AdminProfile {
  userId: number
  username: string
  role: string
  accountStatus: string
  totpEnabled: boolean
  createdAt: string
  updatedAt: string
  tokenExpiresAt?: string | null
  mustChangePassword: boolean

  // New profile picture fields
  hasProfilePicture: boolean
  profilePictureVersion: string
}

// Profile picture upload response
export interface ProfilePictureResponse {
  hasProfilePicture: boolean
  profilePictureVersion: string
  profilePictureUrl: string
  mediaType: string
  sizeBytes: number
  updatedAt: string
}

// Common profile picture endpoint
// const PROFILE_PICTURE_ENDPOINT =
// '/api/v1/admin/auth/me/profile-picture'

// Profile picture API endpoint
const PROFILE_PICTURE_ENDPOINT = ENDPOINTS.auth.profilePicture

// 1. Get admin profile
export async function getAdminProfile(): Promise<AdminProfile> {
  const response = await axiosClient.get<AdminProfile>(ENDPOINTS.auth.me)

  return response.data
}

// 2. Upload or replace profile picture
export async function uploadProfilePicture(file: File): Promise<ProfilePictureResponse> {
  const formData = new FormData()

  formData.append('file', file)

  const response = await axiosClient.put<ProfilePictureResponse>(PROFILE_PICTURE_ENDPOINT, formData)

  return response.data
}

// 3. Remove profile picture
export async function removeProfilePicture(): Promise<void> {
  await axiosClient.delete(PROFILE_PICTURE_ENDPOINT)
}

// 4. Fetch profile picture as an image blob
export async function getProfilePicture(): Promise<Blob> {
  const response = await axiosClient.get<Blob>(PROFILE_PICTURE_ENDPOINT, {
    responseType: 'blob',
  })

  return response.data
}

// 5. Check profile picture using HEAD request
export async function checkProfilePicture() {
  const response = await axiosClient.head(PROFILE_PICTURE_ENDPOINT)

  return {
    status: response.status,
    etag: response.headers.etag,
    contentType: response.headers['content-type'],
    lastModified: response.headers['last-modified'],
  }
}
