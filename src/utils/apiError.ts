import axios from 'axios'

interface BackendFieldError {
  field?: unknown
  message?: unknown
}

interface BackendErrorData {
  message?: unknown
  fieldErrors?: unknown
}

export function getApiErrorMessage(
  err: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (axios.isAxiosError<BackendErrorData>(err)) {
    if (!err.response) {
      return 'Cannot reach the server. Check your connection.'
    }

    const data = err.response.data
    if (data && typeof data === 'object') {
      if (Array.isArray(data.fieldErrors) && data.fieldErrors.length > 0) {
        const fieldMessages = data.fieldErrors
          .map((item: unknown) =>
            item &&
            typeof item === 'object' &&
            typeof (item as BackendFieldError).message === 'string'
              ? ((item as BackendFieldError).message as string).trim()
              : '',
          )
          .filter((msg) => msg.length > 0)
          .slice(0, 3)

        if (fieldMessages.length > 0) {
          return fieldMessages.join('; ')
        }
      }

      if (typeof data.message === 'string' && data.message.trim().length > 0) {
        return data.message.trim()
      }
    }
  }

  return fallback
}
