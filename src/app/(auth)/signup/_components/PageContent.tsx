import Link from 'next/link'

import SignUpForm from '@/components/auth/SignUpForm'
import Logo from '@/components/common/site/Logo'

const Page = () => {
  return (
    <div className="container">
      <h1 className="sr-only">Create your Devink account</h1>
      <div className="my-14 flex justify-center">
        <Logo variant="withText" />
      </div>

      <div className="mx-auto max-w-md space-y-7">
        <SignUpForm />

        <div className="block text-center text-sm text-neutral-700 dark:text-neutral-300">
          Already have an account? {` `}
          <Link href="/login" className="font-medium underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Page
