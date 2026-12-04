'use client'

import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import type { FormField } from '@/libs/design/FormField'

import { register } from '@/libs/data-layer/auth/client'
import { useAuthForm } from '@/libs/hooks/use-auth-form'
import { getString } from '@/libs/utils/common'

import AuthForm from './AuthForm'

const FIELDS: FormField[] = [
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'example@example.com' },
  { name: 'username', label: 'Username', type: 'text', autoComplete: 'username', placeholder: 'example' },
  { name: 'full_name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  {
    name: 'password_confirmation',
    label: 'Password confirmation',
    type: 'password',
    autoComplete: 'new-password',
    className: '-mt-2',
  },
]

export default function SignUpForm() {
  const router = useRouter()
  const { errors, errorMessage, pending, onSubmit } = useAuthForm({
    request: (formData) =>
      register({
        username: getString(formData, 'username'),
        full_name: getString(formData, 'full_name'),
        email: getString(formData, 'email'),
        password: getString(formData, 'password'),
        password_confirmation: getString(formData, 'password_confirmation'),
      }),
    onSuccess() {
      toast.success('Registered successfully', {
        description:
          'We sent a verification link to your email address. Please check your inbox (and spam folder) to verify your account.',
        duration: 4000,
      })
      router.replace('/dashboard')
      return undefined
    },
  })

  return (
    <AuthForm
      fields={FIELDS}
      errors={errors}
      errorMessage={errorMessage}
      onSubmit={onSubmit}
      submitButton={{
        pending,
        pendingLabel: 'Creating account…',
        label: 'Continue',
      }}
    />
  )
}
