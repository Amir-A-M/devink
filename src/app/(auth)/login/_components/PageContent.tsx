import Link from 'next/link'

import BackendUnavailableNotice from '@/components/auth/BackendUnavailableNotice'
import LoginForm from '@/components/auth/LoginForm'
import Logo from '@/components/common/site/Logo'
import { authAvailable } from '@/config/auth'

const Page = () => {
  return (
    <div className="container">
      <h1 className="sr-only">Log in to Devink</h1>
      <div className="my-16 flex justify-center">
        <Logo variant="withText" />
      </div>

      <div className="mx-auto max-w-md space-y-6">
        {authAvailable ? (
          <>
            <LoginForm />

            <div className="block text-center text-sm text-neutral-700 dark:text-neutral-300">
              New user? {` `}
              <Link href="/signup" className="font-medium underline">
                Create an account
              </Link>
            </div>
          </>
        ) : (
          <BackendUnavailableNotice preview />
        )}
      </div>
    </div>
  )
}

export default Page
