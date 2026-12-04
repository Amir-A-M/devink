'use client'

import type { FormField } from '@/libs/design/FormField'

import { forgotPassword } from '@/libs/data-layer/auth/client'
import { useAuthForm } from '@/libs/hooks/use-auth-form'
import { getString } from '@/libs/utils/common'

import AuthForm from './AuthForm'

const FIELDS: FormField[] = [
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'example@example.com',
    required: true,
  },
]

export default function ForgotPasswordForm() {
  const { errors, errorMessage, pending, confirmation, clearFeedback, onSubmit } = useAuthForm({
    request: (formData) => forgotPassword(getString(formData, 'email')),
    onSuccess: ({ message }) => ({ message }),
  })

  if (confirmation)
    return (
      <div className="-mt-4 flex flex-col items-center gap-4 pb-4">
        <p
          role="status"
          className="rounded-2xl bg-primary-50 px-5 py-4 text-sm/6 text-primary-900 dark:bg-primary-900/30 dark:text-primary-100"
        >
          {confirmation.message}
        </p>
        <button
          type="button"
          onClick={clearFeedback}
          className="text-sm/6 font-medium text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
        >
          Try another address
        </button>
      </div>
    )

  return (
    <AuthForm
      fields={FIELDS}
      errors={errors}
      errorMessage={errorMessage}
      onSubmit={onSubmit}
      submitButton={{
        pending,
        pendingLabel: 'Sending reset link...',
        label: 'Send reset link',
      }}
    />
  )
}
