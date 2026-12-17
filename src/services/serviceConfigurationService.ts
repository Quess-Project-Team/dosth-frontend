import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  ServiceConfiguration,
  ServiceConfigurationDraftRequest,
  PublishServiceConfigurationRequest,
} from '../types/serviceConfiguration.types'

type Id = string | number

function unwrapResponse<T>(response: unknown): T {
  if (response && typeof response === 'object' && 'data' in response) {
    const data = (response as { data: unknown }).data

    if (data && typeof data === 'object' && 'data' in data) {
      return (data as { data: T }).data
    }

    return data as T
  }

  return response as T
}

export async function fetchCategoryTasks(categoryId: Id): Promise<unknown> {
  const response = await axiosClient.get(ENDPOINTS.categories.tasks(categoryId))
  return unwrapResponse<unknown>(response)
}

export async function fetchServiceConfiguration(
  categoryId: Id,
  taskId: Id,
): Promise<ServiceConfiguration> {
  const response = await axiosClient.get(ENDPOINTS.serviceConfigurations.detail(categoryId, taskId))
  return unwrapResponse<ServiceConfiguration>(response)
}

export async function createServiceConfigurationDraft(
  categoryId: Id,
  taskId: Id,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.createDraft(categoryId, taskId),
    payload,
  )
  return unwrapResponse<ServiceConfiguration>(response)
}

export async function updateServiceConfigurationDraft(
  categoryId: Id,
  taskId: Id,
  revision: number,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  const response = await axiosClient.put(
    ENDPOINTS.serviceConfigurations.editDraft(categoryId, taskId, revision),
    payload,
  )
  return unwrapResponse<ServiceConfiguration>(response)
}

export async function publishServiceConfigurationRevision(
  categoryId: Id,
  taskId: Id,
  revision: number,
  payload: PublishServiceConfigurationRequest,
): Promise<unknown> {
  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.publish(categoryId, taskId, revision),
    payload,
  )
  return unwrapResponse<unknown>(response)
}

export async function deactivateServiceConfiguration(categoryId: Id, taskId: Id): Promise<unknown> {
  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.deactivate(categoryId, taskId),
  )
  return unwrapResponse<unknown>(response)
}
