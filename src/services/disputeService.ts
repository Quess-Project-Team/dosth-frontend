import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  DisputeDetailResponse,
  DisputePageResponse,
  UpdateDisputePayload,
} from '../types/dispute.types'

// export interface QueryDisputesParams {
//   page?: number
//   size?: number
//   status?: string[]
//   raisedByRole?: string
//   bookingId?: number
//   createdFrom?: string
//   createdTo?: string
//   sortBy?: string
//   direction?: 'ASC' | 'DESC'
// }

export interface QueryDisputesParams {
  page?: number
  size?: number
  status?: string[]
  category?: string
  raisedByRole?: string
  bookingId?: number
  createdFrom?: string
  createdTo?: string
  sortBy?: string
  direction?: 'ASC' | 'DESC'
}

export async function getDisputes(params?: QueryDisputesParams): Promise<DisputePageResponse> {
  const queryParams: Record<string, unknown> = {
    page: params?.page ?? 0,
    size: params?.size ?? 50,
  }
  // if (params?.status && params.status.length === 1) queryParams.status = params.status[0]
  // else if (params?.status && params.status.length > 1) queryParams.status = params.status
  // if (params?.raisedByRole && params.raisedByRole !== 'ALL')
  //   queryParams.raisedByRole = params.raisedByRole

  if (params?.status && params.status.length === 1) queryParams.status = params.status[0]
  else if (params?.status && params.status.length > 1) queryParams.status = params.status

  if (params?.category && params.category !== 'ALL') queryParams.category = params.category

  if (params?.raisedByRole && params.raisedByRole !== 'ALL')
    queryParams.raisedByRole = params.raisedByRole

  if (params?.bookingId) queryParams.bookingId = params.bookingId
  if (params?.createdFrom) queryParams.createdFrom = params.createdFrom
  if (params?.createdTo) queryParams.createdTo = params.createdTo
  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get<DisputePageResponse>(ENDPOINTS.disputes.list, {
    params: queryParams,
  })
  return response.data
}

export async function getDispute(id: string | number): Promise<DisputeDetailResponse> {
  const response = await axiosClient.get<DisputeDetailResponse>(ENDPOINTS.disputes.detail(id))
  return response.data
}

export async function updateDispute(
  id: string | number,
  payload: UpdateDisputePayload,
): Promise<DisputeDetailResponse> {
  const response = await axiosClient.patch<DisputeDetailResponse>(
    ENDPOINTS.disputes.update(id),
    payload,
  )
  return response.data
}
