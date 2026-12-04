import type { FC } from 'react'

import { redirect } from 'next/navigation'

import BackendUnavailableNotice from '@/components/auth/BackendUnavailableNotice'
import { isBackendUnavailable } from '@/libs/api/error'
import { getUser } from '@/libs/data-layer/auth/server'

interface Props {
  children?: React.ReactNode
}

const Layout: FC<Props> = async ({ children }) => {
  const { data: user, error } = await getUser()

  if (user) redirect('/dashboard')
  const serviceUnavailable = isBackendUnavailable(error)
  if (error && !serviceUnavailable) throw error

  return (
    <div className="flex min-h-dvh flex-col justify-center pb-[10dvh]">
      {serviceUnavailable ? <BackendUnavailableNotice /> : children}
    </div>
  )
}

export default Layout
