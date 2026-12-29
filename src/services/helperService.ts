// import axios from 'axios'
// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'
// import type { AdminHelper, UpdateHelperPayload } from '../types/helper.types'
// import { mapHelperResponse, mapHelpersResponse } from './helperMapper'

// export function getHelperErrorMessage(error: unknown): string {
//   if (axios.isAxiosError(error)) {
//     const status = error.response?.status
//     const data = error.response?.data as Record<string, unknown> | string | undefined

//     let serverMessage = ''
//     if (typeof data === 'string') {
//       serverMessage = data
//     } else if (data && typeof data === 'object') {
//       serverMessage =
//         (typeof data.message === 'string' ? data.message : '') ||
//         (typeof data.error === 'string' ? data.error : '') ||
//         (typeof data.detail === 'string' ? data.detail : '')
//     }

//     if (status === 409) {
//       return 'This helper has an active booking, so the account cannot be deactivated yet.'
//     }

//     if (status === 400) {
//       return serverMessage || 'Invalid request. Please check the provided information.'
//     }

//     if (status === 403) {
//       return 'You do not have permission to perform this action. Administrator access is required.'
//     }

//     if (status === 404) {
//       return 'Helper not found. The record may have been removed.'
//     }

//     if (status === 500) {
//       return serverMessage || 'A server error occurred. Please try again later.'
//     }

//     if (!error.response && error.request) {
//       return 'Network error. Please check your internet connection or server availability.'
//     }

//     if (serverMessage) {
//       return serverMessage
//     }

//     if (error.message) {
//       return error.message
//     }
//   }

//   if (error instanceof Error) {
//     return error.message
//   }

//   return 'An unexpected error occurred. Please try again.'
// }

// export async function fetchHelpers(): Promise<AdminHelper[]> {
//   const response = await axiosClient.get(ENDPOINTS.helpers.list)
//   return mapHelpersResponse(response.data)
// }

// export async function fetchHelper(id: string | number): Promise<AdminHelper> {
//   const response = await axiosClient.get(ENDPOINTS.helpers.detail(id))
//   return mapHelperResponse(response.data)
// }

// export async function updateHelper(
//   id: string | number,
//   payload: UpdateHelperPayload,
// ): Promise<AdminHelper> {
//   const body: Record<string, string> = {}
//   if (payload.full_name !== undefined) {
//     body.full_name = payload.full_name
//   }
//   if (payload.photo_object_key !== undefined) {
//     body.photo_object_key = payload.photo_object_key
//   }

//   const response = await axiosClient.patch(ENDPOINTS.helpers.detail(id), body)
//   return mapHelperResponse(response.data)
// }

// export async function deactivateHelper(id: string | number): Promise<void> {
//   await axiosClient.delete(ENDPOINTS.helpers.detail(id))
// }

// import axios from 'axios'
// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'
// import type { AdminHelper } from '../types/helper.types'
// import { mapHelperResponse, mapHelpersResponse } from './helperMapper'

// export function getHelperErrorMessage(error: unknown): string {
//   if (axios.isAxiosError(error)) {
//     const status = error.response?.status
//     const data = error.response?.data as Record<string, unknown> | string | undefined

//     let serverMessage = ''

//     if (typeof data === 'string') {
//       serverMessage = data
//     } else if (data && typeof data === 'object') {
//       serverMessage =
//         (typeof data.message === 'string' ? data.message : '') ||
//         (typeof data.error === 'string' ? data.error : '') ||
//         (typeof data.detail === 'string' ? data.detail : '')
//     }

//     if (status === 409) {
//       return 'This helper has an active booking, so the account cannot be deactivated yet.'
//     }

//     if (status === 400) {
//       return serverMessage || 'Invalid request. Please check the provided information.'
//     }

//     if (status === 403) {
//       return 'You do not have permission to perform this action. Administrator access is required.'
//     }

//     if (status === 404) {
//       return 'Helper not found. The record may have been removed.'
//     }

//     if (status === 500) {
//       return serverMessage || 'A server error occurred. Please try again later.'
//     }

//     if (!error.response && error.request) {
//       return 'Network error. Please check your internet connection or server availability.'
//     }

//     if (serverMessage) {
//       return serverMessage
//     }

//     if (error.message) {
//       return error.message
//     }
//   }

//   if (error instanceof Error) {
//     return error.message
//   }

//   return 'An unexpected error occurred. Please try again.'
// }

// export async function fetchHelpers(): Promise<AdminHelper[]> {
//   const response = await axiosClient.get(ENDPOINTS.helpers.list)

//   return mapHelpersResponse(response.data)
// }

// export async function fetchHelper(id: string | number): Promise<AdminHelper> {
//   const response = await axiosClient.get(ENDPOINTS.helpers.detail(id))

//   return mapHelperResponse(response.data)
// }

// export async function deactivateHelper(id: string | number): Promise<void> {
//   await axiosClient.delete(ENDPOINTS.helpers.detail(id))
// }

import axios from 'axios'

import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { AdminHelper } from '../types/helper.types'

import { mapHelperResponse, mapHelpersResponse } from './helperMapper'

function getServerMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error
      ? error.message
      : 'An unexpected error occurred. Please try again.'
  }

  const data = error.response?.data as Record<string, unknown> | string | undefined

  if (typeof data === 'string') {
    return data
  }

  if (data && typeof data === 'object') {
    if (typeof data.message === 'string') {
      return data.message
    }

    if (typeof data.error === 'string') {
      return data.error
    }

    if (typeof data.detail === 'string') {
      return data.detail
    }
  }

  return error.message || ''
}

export function getHelperErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const serverMessage = getServerMessage(error)

    if (status === 400) {
      return serverMessage || 'Invalid request. Please check the helper account details.'
    }

    if (status === 401) {
      return 'Your session has expired. Please log in again.'
    }

    if (status === 403) {
      return (
        'You do not have permission to perform this action. ' + 'Administrator access is required.'
      )
    }

    if (status === 404) {
      return 'Helper not found. The record may have been removed.'
    }

    if (status === 409) {
      return serverMessage || 'The helper account cannot be updated because of a conflict.'
    }

    if (status === 429) {
      return serverMessage || 'Too many requests. Please wait and try again.'
    }

    if (status === 500 || status === 502 || status === 503 || status === 504) {
      return serverMessage || 'A server error occurred. Please try again later.'
    }

    if (!error.response && error.request) {
      return 'Network error. Please check your internet connection ' + 'or server availability.'
    }

    if (serverMessage) {
      return serverMessage
    }

    return 'Unable to complete the request. Please try again.'
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'An unexpected error occurred. Please try again.'
}

// Fetch all helpers
export async function fetchHelpers(): Promise<AdminHelper[]> {
  const response = await axiosClient.get<unknown>(ENDPOINTS.helpers.list)

  return mapHelpersResponse(response.data)
}

// Fetch one helper
export async function fetchHelper(id: string | number): Promise<AdminHelper> {
  const response = await axiosClient.get<unknown>(ENDPOINTS.helpers.detail(id))

  return mapHelperResponse(response.data)
}

// Deactivate helper
export async function deactivateHelper(id: string | number): Promise<void> {
  await axiosClient.delete(ENDPOINTS.helpers.detail(id))
}

// Reactivate helper
// Backend expects the Helper user ID in the URL.
// No request body is required.
export async function reactivateHelper(userId: string | number): Promise<AdminHelper> {
  const response = await axiosClient.patch<unknown>(ENDPOINTS.helpers.reactivate(userId))

  return mapHelperResponse(response.data)
}
