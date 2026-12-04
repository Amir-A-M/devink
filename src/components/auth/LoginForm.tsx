'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useRef } from 'react'
import { toast } from 'sonner'

import type { FormField } from '@/libs/design/FormField'

import { login, parseReturnPath } from '@/libs/data-layer/auth/client'
import { useAuthForm } from '@/libs/hooks/use-auth-form'
import { getString } from '@/libs/utils/common'

import AuthForm from './AuthForm'
import BackendUnavailableNotice from './BackendUnavailableNotice'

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
  const router = useRouter()
  const searchParams = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)

  const { backendUnavailable, errors, errorMessage, pending, onSubmit } = useAuthForm({
    request(formData) {
      return login({
        email: getString(formData, 'email'),
        password: getString(formData, 'password'),
      })
    },
    onSuccess() {
      toast.success('Logged in successfully', { duration: 3000 })

      if (inPlace) {
        onSuccess?.()
      } else {
        router.replace(parseReturnPath(searchParams.get('next')) ?? '/dashboard')
      }
      return undefined
    },
  })

  return (
    <AuthForm
      ref={formRef}
      fields={FIELDS}
      errors={errors}
      errorMessage={backendUnavailable ? undefined : errorMessage}
      onSubmit={onSubmit}
      submitButton={backendUnavailable ? undefined : { pending, pendingLabel: 'Logging in...', label: 'Login' }}
    >
      {backendUnavailable && <BackendUnavailableNotice onRetry={() => formRef.current?.requestSubmit()} />}
    </AuthForm>
  )
}
