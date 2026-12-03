'use client'

import type { SubmitEvent } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useRef, useState } from 'react'
import { toast } from 'sonner'

import type { FieldErrors, FormField } from '@/libs/design/FormField'

import BackendUnavailableNotice from '@/components/auth/BackendUnavailableNotice'
import { getValidationErrors, isBackendUnavailable } from '@/libs/api/error'
import { login, parseReturnPath } from '@/libs/data-layer/auth/client'
import ButtonPrimary from '@/libs/design/ButtonPrimary'
import { FieldList } from '@/libs/design/FormField'
import { getString } from '@/libs/utils/common'
import { tryCatch } from '@/libs/utils/try-catch'

const FIELDS: FormField[] = [
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'example@example.com' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'current-password',
    labelAction: {
      href: '/forgot-password',
      label: 'Forgot password?',
    },
  },
]

interface Props {
  inPlace?: boolean
  onSuccess?: () => void
}

export default function LoginForm(props: Props) {
  return (
    <Suspense fallback={null}>
      <LoginFormFields {...props} />
    </Suspense>
  )
}

function LoginFormFields({ inPlace = false, onSuccess }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [serviceUnavailable, setServiceUnavailable] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const router = useRouter()
  const searchParams = useSearchParams()

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})
    setMessage('')
    setServiceUnavailable(false)
    setPending(true)

    const fd = new FormData(e.currentTarget)

    const { error } = await tryCatch(
      login({
        email: getString(fd, 'email'),
        password: getString(fd, 'password'),
      })
    )

    setPending(false)

    if (error) {
      const validation = getValidationErrors(error)
      if (validation) {
        setErrors(validation.errors)
        return
      }

      if (isBackendUnavailable(error)) {
        setServiceUnavailable(true)
        return
      }

      setMessage(error.message || 'Something went wrong')
      return
    }

    toast.success('Logged in successfully', {
      duration: 3000,
    })

    if (inPlace) {
      onSuccess?.()
    } else {
      router.replace(parseReturnPath(searchParams.get('next')) ?? '/dashboard')
    }
  }

  const hasFieldErrors = Object.keys(errors).length > 0

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid grid-cols-1 gap-3">
      <FieldList fields={FIELDS} errors={errors} />

      {message && !hasFieldErrors && (
        <p role="alert" className="text-sm text-red-600">
          {message}
        </p>
      )}

      {serviceUnavailable ? (
        <BackendUnavailableNotice onRetry={() => formRef.current?.requestSubmit()} />
      ) : (
        <ButtonPrimary type="submit" disabled={pending}>
          {pending ? 'Logging in...' : 'Login'}
        </ButtonPrimary>
      )}
    </form>
  )
}
