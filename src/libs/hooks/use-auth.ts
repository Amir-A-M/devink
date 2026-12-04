'use client'
import { useRouter } from 'next/navigation'
import { use } from 'react'
import { toast } from 'sonner'
import useSWR from 'swr'

import type { ProfileResponse } from '@/libs/data-layer/auth/types'

import { isBackendUnavailable } from '@/libs/api/error'
import { getProfile, logout } from '@/libs/data-layer/auth/client'
import { swrKeys } from '@/libs/data-layer/cacheKeys'
import { AuthAvailabilityContext } from '@/libs/providers/auth-availability'
import { tryCatch } from '@/libs/utils/try-catch'

export function useAuth() {
  const authAvailable = use(AuthAvailabilityContext)
  const router = useRouter()
  const {
    data: user,
    error: profileError,
    isLoading,
    mutate,
  } = useSWR<ProfileResponse | null>(authAvailable ? swrKeys.user : null, getProfile, {
    shouldRetryOnError: false,
  })

  const signOut = async () => {
    const { error } = await tryCatch(logout())

    if (error) {
      toast.error('Failed to sign out. Please try again.')
      return
    }
    await mutate(null, { revalidate: false })
    toast.success('Logged out successfully', {
      description: 'Redirecting you to login page...',
    })
    router.replace('/login')
    router.refresh()
  }

  const serviceUnavailable = isBackendUnavailable(profileError)
  const retryProfile = () => {
    void mutate().catch(() => undefined)
  }

  return { user, isLoading, isAuthenticated: !!user, authAvailable, serviceUnavailable, retryProfile, signOut }
}
