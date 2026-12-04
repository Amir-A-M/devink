import Link from 'next/link'

import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm'
import Logo from '@/components/common/site/Logo'

const Page = () => {
  return (
    <div className="container">
      <h1 className="sr-only">Reset your Devink password</h1>
      <div className="my-14 flex justify-center">
        <Logo variant="withText" />
      </div>

      <div className="mx-auto max-w-md space-y-7">
        <ForgotPasswordForm />

        <div className="block text-center text-sm text-neutral-700 dark:text-neutral-300">
          New user? {` `}
          <Link href="/signup" className="font-medium underline">
            Create an account
          </Link>
          {`  or  `}
          <Link href="/login" className="font-medium underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Page
