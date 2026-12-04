'use client'

import type { SubmitEvent } from 'react'

import { useState } from 'react'

import type { FieldErrors } from '@/libs/design/FormField'

import { getValidationErrors, isBackendUnavailable } from '@/libs/api/error'
import { tryCatch } from '@/libs/utils/try-catch'

interface AuthFormOptions<T> {
  request: (formData: FormData) => Promise<T>
  onSuccess: (data: T) => { message: string } | undefined
}

export function useAuthForm<T>({ request, onSuccess }: AuthFormOptions<T>) {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [feedback, setFeedback] = useState<{
    status: 'error' | 'success' | 'unavailable'
    message: string
  }>()
  const [pending, setPending] = useState(false)

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrors({})
    setFeedback(undefined)
    setPending(true)

    const formData = new FormData(event.currentTarget)
    const { error, data } = await tryCatch(request(formData))

    setPending(false)

    if (error) {
      const validation = getValidationErrors(error)
      if (validation) {
        setErrors(validation.errors)
        return
      }

      setFeedback({
        status: isBackendUnavailable(error) ? 'unavailable' : 'error',
        message: error.message || 'Something went wrong',
      })
      return
    }

    const confirmation = onSuccess(data)
    if (confirmation) setFeedback({ status: 'success', message: confirmation.message })
  }

  return {
    errors,
    pending,
    backendUnavailable: feedback?.status === 'unavailable',
    errorMessage: feedback?.status === 'success' ? undefined : feedback?.message,
    confirmation: feedback?.status === 'success' ? feedback : undefined,
    clearFeedback: () => setFeedback(undefined),
    onSubmit,
  }
}
