// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   ServiceConfiguration,
//   ServiceConfigurationDraftRequest,
//   PublishServiceConfigurationRequest,
// } from '../types/serviceConfiguration.types'

// type Id = string | number

// function unwrapResponse<T>(response: unknown): T {
//   if (response && typeof response === 'object' && 'data' in response) {
//     const data = (response as { data: unknown }).data

//     if (data && typeof data === 'object' && 'data' in data) {
//       return (data as { data: T }).data
//     }

//     return data as T
//   }

//   return response as T
// }

// export async function fetchCategoryTasks(categoryId: Id): Promise<unknown> {
//   const response = await axiosClient.get(ENDPOINTS.categories.tasks(categoryId))
//   return unwrapResponse<unknown>(response)
// }

// export async function fetchServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
// ): Promise<ServiceConfiguration> {
//   const response = await axiosClient.get(ENDPOINTS.serviceConfigurations.detail(categoryId, taskId))
//   return unwrapResponse<ServiceConfiguration>(response)
// }

// export async function createServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.createDraft(categoryId, taskId),
//     payload,
//   )
//   return unwrapResponse<ServiceConfiguration>(response)
// }

// export async function updateServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   revision: number,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   const response = await axiosClient.put(
//     ENDPOINTS.serviceConfigurations.editDraft(categoryId, taskId, revision),
//     payload,
//   )
//   return unwrapResponse<ServiceConfiguration>(response)
// }

// export async function publishServiceConfigurationRevision(
//   categoryId: Id,
//   taskId: Id,
//   revision: number,
//   payload: PublishServiceConfigurationRequest,
// ): Promise<unknown> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.publish(categoryId, taskId, revision),
//     payload,
//   )
//   return unwrapResponse<unknown>(response)
// }

// export async function deactivateServiceConfiguration(categoryId: Id, taskId: Id): Promise<unknown> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.deactivate(categoryId, taskId),
//   )
//   return unwrapResponse<unknown>(response)
// }

// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   DeactivateServiceConfigurationRequest,
//   PublishServiceConfigurationRequest,
//   ServiceConfiguration,
//   ServiceConfigurationDetailResponse,
//   ServiceConfigurationDraftRequest,
// } from '../types/serviceConfiguration.types'

// type Id = string | number

// function unwrapResponse<T>(response: unknown): T {
//   if (!response || typeof response !== 'object') {
//     return response as T
//   }

//   if ('data' in response) {
//     const data = (response as { data: unknown }).data

//     if (
//       data &&
//       typeof data === 'object' &&
//       'data' in data
//     ) {
//       return (data as { data: T }).data
//     }

//     return data as T
//   }

//   return response as T
// }

// /**
//  * GET /api/v1/admin/service-configurations
//  */
// export async function fetchServiceConfigurations(): Promise<unknown> {
//   const response = await axiosClient.get(
//     ENDPOINTS.serviceConfigurations.list,
//   )

//   return unwrapResponse<unknown>(response)
// }

// /**
//  * GET /api/v1/admin/categories/{categoryId}/tasks
//  */
// export async function fetchCategoryTasks(
//   categoryId: Id,
// ): Promise<unknown> {
//   const response = await axiosClient.get(
//     ENDPOINTS.categories.tasks(categoryId),
//   )

//   return unwrapResponse<unknown>(response)
// }

// /**
//  * GET /api/v1/admin/service-configurations/{categoryId}/{taskId}
//  *
//  * The backend detail response contains:
//  * {
//  *   configuration: {...},
//  *   revisions: [...]
//  * }
//  */
// export async function fetchServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
// ): Promise<ServiceConfigurationDetailResponse> {
//   const response = await axiosClient.get(
//     ENDPOINTS.serviceConfigurations.detail(categoryId, taskId),
//   )

//   const result = unwrapResponse<unknown>(response)

//   if (
//     result &&
//     typeof result === 'object' &&
//     'configuration' in result
//   ) {
//     const detail = result as ServiceConfigurationDetailResponse

//     return {
//       configuration: detail.configuration ?? null,
//       revisions: Array.isArray(detail.revisions)
//         ? detail.revisions
//         : [],
//     }
//   }

//   // Compatibility for a backend response that returns the
//   // configuration directly instead of the detail wrapper.
//   return {
//     configuration: result as ServiceConfiguration,
//     revisions: [],
//   }
// }

// /**
//  * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/drafts
//  */
// export async function createServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.createDraft(
//       categoryId,
//       taskId,
//     ),
//     payload,
//   )

//   const result = unwrapResponse<unknown>(response)

//   if (
//     result &&
//     typeof result === 'object' &&
//     'configuration' in result
//   ) {
//     return (result as { configuration: ServiceConfiguration })
//       .configuration
//   }

//   return result as ServiceConfiguration
// }

// /**
//  * PUT /api/v1/admin/service-configurations/{categoryId}/{taskId}/drafts/{revision}
//  */
// export async function updateServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   revision: number,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   const response = await axiosClient.put(
//     ENDPOINTS.serviceConfigurations.editDraft(
//       categoryId,
//       taskId,
//       revision,
//     ),
//     payload,
//   )

//   const result = unwrapResponse<unknown>(response)

//   if (
//     result &&
//     typeof result === 'object' &&
//     'configuration' in result
//   ) {
//     return (result as { configuration: ServiceConfiguration })
//       .configuration
//   }

//   return result as ServiceConfiguration
// }

// /**
//  * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/revisions/{revision}/publish
//  */
// export async function publishServiceConfigurationRevision(
//   categoryId: Id,
//   taskId: Id,
//   revision: number,
//   payload: PublishServiceConfigurationRequest,
// ): Promise<unknown> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.publish(
//       categoryId,
//       taskId,
//       revision,
//     ),
//     payload,
//   )

//   return unwrapResponse<unknown>(response)
// }

// /**
//  * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/deactivate
//  *
//  * Backend requires { expectedVersion } in the request body.
//  */
// export async function deactivateServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
//   payload: DeactivateServiceConfigurationRequest,
// ): Promise<unknown> {
//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.deactivate(
//       categoryId,
//       taskId,
//     ),
//     payload,
//   )

//   return unwrapResponse<unknown>(response)
// }



import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  CategoryOption,
  DeactivateServiceConfigurationRequest,
  PublishServiceConfigurationRequest,
  ServiceConfiguration,
  ServiceConfigurationDetailResponse,
  ServiceConfigurationDraftRequest,
  ServiceConfigurationRevision,
  TaskOption,
} from '../types/serviceConfiguration.types'

type ApiRecord = Record<string, unknown>

/* -------------------------------------------------------------------------- */
/* Response Helpers                                                           */
/* -------------------------------------------------------------------------- */

function isRecord(value: unknown): value is ApiRecord {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
}

function unwrapResponse(response: unknown): unknown {
  let result = response

  for (let index = 0; index < 5; index += 1) {
    if (!isRecord(result) || !('data' in result)) {
      break
    }

    result = result.data
  }

  return result
}

function unwrapResult(response: unknown): unknown {
  let result = unwrapResponse(response)

  for (let index = 0; index < 5; index += 1) {
    if (!isRecord(result) || !('result' in result)) {
      break
    }

    result = result.result
  }

  return result
}

function validateId(
  value: string | number,
  fieldName: string,
): void {
  if (
    value === undefined ||
    value === null ||
    String(value).trim() === ''
  ) {
    throw new Error(`A valid ${fieldName} is required.`)
  }
}

function validateRevision(
  revision: number | string,
): number {
  const parsedRevision = Number(revision)

  if (
    revision === undefined ||
    revision === null ||
    String(revision).trim() === '' ||
    !Number.isSafeInteger(parsedRevision) ||
    parsedRevision < 0
  ) {
    throw new Error('A valid revision number is required.')
  }

  return parsedRevision
}

function validateExpectedVersion(
  expectedVersion: number,
): void {
  if (
    !Number.isSafeInteger(expectedVersion) ||
    expectedVersion < 0
  ) {
    throw new Error(
      'A valid backend expectedVersion is required.',
    )
  }
}

/* -------------------------------------------------------------------------- */
/* Array Extraction                                                           */
/* -------------------------------------------------------------------------- */

function extractArray<T>(
  response: unknown,
  possibleKeys: string[],
  responseName: string,
): T[] {
  const result = unwrapResult(response)

  if (Array.isArray(result)) {
    return result as T[]
  }

  if (!isRecord(result)) {
    throw new Error(
      `Invalid ${responseName} response from the server.`,
    )
  }

  for (const key of possibleKeys) {
    const value = result[key]

    if (Array.isArray(value)) {
      return value as T[]
    }
  }

  throw new Error(
    `The server returned an invalid ${responseName} list.`,
  )
}

/* -------------------------------------------------------------------------- */
/* Configuration Extraction                                                  */
/* -------------------------------------------------------------------------- */

function extractConfiguration(
  response: unknown,
): ServiceConfiguration {
  const result = unwrapResult(response)

  if (!isRecord(result)) {
    throw new Error(
      'Invalid service configuration response from the server.',
    )
  }

  if (
    'configuration' in result &&
    !isRecord(result.configuration)
  ) {
    throw new Error(
      'The server did not return a valid configuration.',
    )
  }

  const configuration = isRecord(result.configuration)
    ? result.configuration
    : result

  if (Object.keys(configuration).length === 0) {
    throw new Error(
      'The server returned an empty service configuration.',
    )
  }

  return configuration as unknown as ServiceConfiguration
}

/* -------------------------------------------------------------------------- */
/* Configuration Detail Extraction                                           */
/* -------------------------------------------------------------------------- */

function extractConfigurationDetail(
  response: unknown,
): ServiceConfigurationDetailResponse {
  const result = unwrapResult(response)

  if (!isRecord(result)) {
    throw new Error(
      'Invalid service configuration detail response.',
    )
  }

  const rawConfiguration = result.configuration

  let configuration: ServiceConfiguration | null = null

  if (isRecord(rawConfiguration)) {
    configuration =
      rawConfiguration as unknown as ServiceConfiguration
  }

  const revisions: ServiceConfigurationRevision[] =
    Array.isArray(result.revisions)
      ? (result.revisions as ServiceConfigurationRevision[])
      : []

  return {
    configuration,
    revisions,
  }
}

/* -------------------------------------------------------------------------- */
/* Fetch Service Configurations                                               */
/* -------------------------------------------------------------------------- */

/**
 * GET /api/v1/admin/service-configurations
 *
 * Fetches all service configurations.
 */
export async function fetchServiceConfigurations(): Promise<
  ServiceConfiguration[]
> {
  const response = await axiosClient.get(
    ENDPOINTS.serviceConfigurations.list,
  )

  return extractArray<ServiceConfiguration>(
    response,
    [
      'configurations',
      'items',
      'content',
      'results',
    ],
    'service configuration',
  )
}

/* -------------------------------------------------------------------------- */
/* Fetch Categories                                                          */
/* -------------------------------------------------------------------------- */

/**
 * GET /api/v1/admin/categories
 *
 * Fetches available categories.
 */
export async function fetchConfigurationCategories(): Promise<
  CategoryOption[]
> {
  const response = await axiosClient.get(
    ENDPOINTS.categories.list,
  )

  return extractArray<CategoryOption>(
    response,
    [
      'categories',
      'items',
      'content',
      'results',
    ],
    'category',
  )
}

/* -------------------------------------------------------------------------- */
/* Fetch Category Tasks                                                       */
/* -------------------------------------------------------------------------- */

/**
 * GET /api/v1/admin/categories/{categoryId}/tasks
 *
 * Fetches tasks belonging to a category.
 */
export async function fetchCategoryTasks(
  categoryId: string | number,
): Promise<TaskOption[]> {
  validateId(categoryId, 'category ID')

  const response = await axiosClient.get(
    ENDPOINTS.categories.tasks(categoryId),
  )

  return extractArray<TaskOption>(
    response,
    [
      'tasks',
      'items',
      'content',
      'results',
    ],
    'task',
  )
}

/* -------------------------------------------------------------------------- */
/* Fetch Configuration Detail                                                */
/* -------------------------------------------------------------------------- */

/**
 * GET /api/v1/admin/service-configurations/{categoryId}/{taskId}
 *
 * Expected backend response:
 *
 * {
 *   configuration: { ... },
 *   revisions: [ ... ]
 * }
 */
export async function fetchServiceConfiguration(
  categoryId: string | number,
  taskId: string | number,
): Promise<ServiceConfigurationDetailResponse> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const response = await axiosClient.get(
    ENDPOINTS.serviceConfigurations.detail(
      categoryId,
      taskId,
    ),
  )

  return extractConfigurationDetail(response)
}

/* -------------------------------------------------------------------------- */
/* Create Configuration Draft                                                */
/* -------------------------------------------------------------------------- */

/**
 * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/drafts
 *
 * Creates a new configuration draft.
 */
export async function createServiceConfigurationDraft(
  categoryId: string | number,
  taskId: string | number,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  if (!payload) {
    throw new Error(
      'Service configuration draft data is required.',
    )
  }

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.createDraft(
      categoryId,
      taskId,
    ),
    payload,
  )

  return extractConfiguration(response)
}

/* -------------------------------------------------------------------------- */
/* Update Configuration Draft                                                */
/* -------------------------------------------------------------------------- */

/**
 * PUT /api/v1/admin/service-configurations/{categoryId}/{taskId}/drafts/{revision}
 *
 * Updates an existing configuration draft.
 */
export async function updateServiceConfigurationDraft(
  categoryId: string | number,
  taskId: string | number,
  revision: number | string,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const parsedRevision = validateRevision(revision)

  if (!payload) {
    throw new Error(
      'Service configuration draft data is required.',
    )
  }

  const response = await axiosClient.put(
    ENDPOINTS.serviceConfigurations.editDraft(
      categoryId,
      taskId,
      parsedRevision,
    ),
    payload,
  )

  return extractConfiguration(response)
}

/* -------------------------------------------------------------------------- */
/* Publish Configuration                                                      */
/* -------------------------------------------------------------------------- */

/**
 * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/revisions/{revision}/publish
 *
 * Publishes a configuration revision.
 *
 * expectedVersion must come from the backend.
 */
export async function publishServiceConfiguration(
  categoryId: string | number,
  taskId: string | number,
  revision: number | string,
  payload: PublishServiceConfigurationRequest,
): Promise<unknown> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const parsedRevision = validateRevision(revision)

  if (!payload) {
    throw new Error(
      'Publish configuration data is required.',
    )
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.publish(
      categoryId,
      taskId,
      parsedRevision,
    ),
    {
      expectedVersion: payload.expectedVersion,
    },
  )

  return unwrapResponse(response)
}

/* -------------------------------------------------------------------------- */
/* Deactivate Configuration                                                   */
/* -------------------------------------------------------------------------- */

/**
 * POST /api/v1/admin/service-configurations/{categoryId}/{taskId}/deactivate
 *
 * Deactivates a configuration.
 *
 * expectedVersion must come from the backend.
 */
export async function deactivateServiceConfiguration(
  categoryId: string | number,
  taskId: string | number,
  payload: DeactivateServiceConfigurationRequest,
): Promise<unknown> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  if (!payload) {
    throw new Error(
      'Deactivate configuration data is required.',
    )
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.deactivate(
      categoryId,
      taskId,
    ),
    {
      expectedVersion: payload.expectedVersion,
    },
  )

  return unwrapResponse(response)
}