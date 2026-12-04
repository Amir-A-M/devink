'use client'

import { useRef } from 'react'
import { toast } from 'sonner'

import type { FormField } from '@/libs/design/FormField'

import AuthForm from '@/components/auth/AuthForm'
import { resetPassword } from '@/libs/data-layer/auth/client'
import { useAuth } from '@/libs/hooks/use-auth'
import { useAuthForm } from '@/libs/hooks/use-auth-form'
import { getString } from '@/libs/utils/common'

export default function DashboardEditProfile() {
  const { user } = useAuth()

  return user ? <ChangePasswordForm username={user.username} /> : null
}

function ChangePasswordForm({ username }: { username: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const { errors, errorMessage, pending, onSubmit } = useAuthForm({
    request: (formData) =>
      resetPassword({
        email: username,
        password: getString(formData, 'password'),
        password_confirmation: getString(formData, 'password_confirmation'),
      }),
    onSuccess() {
      formRef.current?.reset()
      toast.success('Password updated')
      return undefined
    },
  })
  const FIELDS: FormField[] = [
    {
      name: 'email',
      label: 'Email address',
      type: 'email',
      autoComplete: 'email',
      placeholder: 'example@example.com',
      value: username, // TODO: use email
      disabled: true,
    },
    { name: 'password', label: 'New password', type: 'password', autoComplete: 'new-password' },
    {
      name: 'password_confirmation',
      label: 'Confirm new password',
      type: 'password',
      autoComplete: 'new-password',
      className: '-mt-2',
    },
  ]

  return (
    <div className="max-w-xl rounded-xl md:border md:border-neutral-200 md:p-6 dark:md:border-neutral-700">
      <h2 className="mb-6 text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">Change password</h2>
      <AuthForm
        ref={formRef}
        fields={FIELDS}
        errors={errors}
        errorMessage={errorMessage}
        onSubmit={onSubmit}
        submitButton={{
          className: 'w-fit',
          pending,
          pendingLabel: 'Changing password...',
          label: 'Set password',
        }}
      />
    </div>
  )
}
