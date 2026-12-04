'use client'

import { XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

import BackendUnavailableNotice from '@/components/auth/BackendUnavailableNotice'
import LoginForm from '@/components/auth/LoginForm'
import Logo from '@/components/common/site/Logo'
import { Button } from '@/libs/design/Button'
import { Dialog, DialogBody } from '@/libs/design/dialog'
import { useAuth } from '@/libs/hooks/use-auth'

interface Props {
  onClose?: () => void
}

export default function LoginDialog({ onClose }: Props) {
  const { user, authAvailable, serviceUnavailable, retryProfile } = useAuth()

  if (user || (user === undefined && !onClose)) return null

  return (
    <Dialog open onClose={onClose ?? (() => undefined)} className="relative" aria-label="Log in to Devink">
      <div className="absolute inset-e-4 top-4">
        {onClose && (
          <Button plain type="button" onClick={onClose} aria-label="Close login dialog">
            <XMarkIcon aria-hidden="true" />
          </Button>
        )}
      </div>

      <DialogBody>
        <div className="my-14 flex justify-center">
          <Logo variant="withText" />
        </div>

        {authAvailable && !serviceUnavailable && (
          <>
            <LoginForm inPlace onSuccess={onClose} />

            <div className="mt-6 block text-center text-sm text-neutral-700 dark:text-neutral-300">
              New user? {` `}
              <Link href="/signup" className="font-medium underline">
                Create an account
              </Link>
            </div>
          </>
        )}
        {(!authAvailable || serviceUnavailable) && (
          <BackendUnavailableNotice preview={!authAvailable} onRetry={retryProfile} onGoHome={onClose} />
        )}
      </DialogBody>
    </Dialog>
  )
}
