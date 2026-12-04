'use client'

import { ArrowLeftRight, CircleCheck, CircleMinus, CircleX, Globe, PanelsTopLeft, Server } from 'lucide-react'

import { Button } from '@/libs/design/Button'
import ButtonPrimary from '@/libs/design/ButtonPrimary'
import { backendUnavailable } from '@/messages/auth'

const services = [
  { name: 'Browser', icon: PanelsTopLeft, working: true },
  { name: 'Frontend', icon: Globe, working: true },
  { name: 'Backend', icon: Server, working: false },
]

interface Props {
  preview?: boolean
  onRetry?: () => void
  onGoHome?: () => void
}

export default function BackendUnavailableNotice({ preview = false, onRetry, onGoHome }: Props) {
  const backendStatus = preview
    ? { icon: CircleMinus, label: 'Not configured', color: 'text-neutral-600 dark:text-neutral-300' }
    : { icon: CircleX, label: 'Unavailable', color: 'text-red-700 dark:text-red-400' }

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-8 text-center">
      <p role="status" className="text-xl font-semibold">
        {preview ? 'Sign-in is unavailable in this preview.' : 'The backend is temporarily unavailable'}
      </p>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
        {preview ? 'This preview has no backend configured. You can still browse Devink.' : backendUnavailable}
      </p>

      <ul aria-label="Connection status" className="my-7 grid grid-cols-3 gap-1">
        {services.map(({ name, icon: Icon, working }, index) => {
          const status = working
            ? { icon: CircleCheck, label: 'Working', color: 'text-green-700 dark:text-green-400' }
            : backendStatus
          const StatusIcon = status.icon

          return (
            <li key={name} className="relative min-w-0">
              <Icon aria-hidden="true" className="mx-auto size-9 text-neutral-500 dark:text-neutral-400" />
              {index < services.length - 1 && (
                <ArrowLeftRight aria-hidden="true" className="absolute -inset-e-2.5 top-2.5 size-4 text-neutral-400" />
              )}
              <span className="mt-2 block text-sm font-medium">{name}</span>
              <span className={`mt-1 flex flex-wrap items-center justify-center gap-1 text-xs ${status.color}`}>
                <StatusIcon aria-hidden="true" className="size-3.5 shrink-0" />
                {status.label}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-wrap justify-center gap-3">
        {!preview && (
          <ButtonPrimary type="button" onClick={onRetry ?? (() => window.location.reload())}>
            Try again
          </ButtonPrimary>
        )}
        <Button href="/" onClick={onGoHome} outline>
          Go back home
        </Button>
      </div>
    </div>
  )
}
