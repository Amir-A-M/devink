import type { ReactNode, Ref, SubmitEventHandler } from 'react'

import clsx from 'clsx'

import type { FieldErrors, FormField } from '@/libs/design/FormField'

import ButtonPrimary from '@/libs/design/ButtonPrimary'
import { FieldList } from '@/libs/design/FormField'

interface AuthFormProps {
  children?: ReactNode
  className?: string
  fields: FormField[]
  errors: FieldErrors
  errorMessage?: string
  onSubmit: SubmitEventHandler<HTMLFormElement>
  ref?: Ref<HTMLFormElement>
  submitButton?: {
    className?: string
    pending: boolean
    pendingLabel: string
    label: ReactNode
  }
}

export default function AuthForm({
  children,
  className,
  fields,
  errors,
  errorMessage,
  onSubmit,
  submitButton,
  ref,
}: AuthFormProps) {
  return (
    <form ref={ref} onSubmit={onSubmit} className={clsx('grid grid-cols-1 gap-3', className)}>
      <FieldList fields={fields} errors={errors} />

      {errorMessage && Object.keys(errors).length === 0 && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {submitButton && (
        <ButtonPrimary type="submit" disabled={submitButton.pending} className={submitButton.className}>
          {submitButton.pending ? submitButton.pendingLabel : submitButton.label}
        </ButtonPrimary>
      )}
      {children}
    </form>
  )
}
