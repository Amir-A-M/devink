import { HTTPError } from 'ky'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import 'server-only'

import { authAvailable } from '@/config/auth'
import { isBackendUnavailable } from '@/libs/api/error'
import { serverApi } from '@/libs/api/server'
import { tryCatch } from '@/libs/utils/try-catch'

import type { ProfileResponse } from './types'

export const TOKEN_COOKIE = 'token'
export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 30,
} as const

export const getUser = cache(async () => {
  if (!authAvailable) return { data: null, error: null }

  const { data, error } = await tryCatch(
    serverApi.get('/accounts/profile/private', { cache: 'no-store' }).json<ProfileResponse>()
  )

  if (error instanceof HTTPError && error.response.status === 401) {
    return { data: null, error: null }
  }

  return { data, error }
})

export async function requireUser() {
  const { data: user, error } = await getUser()

  if (isBackendUnavailable(error)) return null
  if (error) throw error
  if (!user) {
    const returnPath = await buildRedirectWithNext('/login')
    redirect(returnPath)
  }

  return user
}

async function buildRedirectWithNext(path = '/login') {
  const returnPath = (await headers()).get('x-devink-return-path')
  return returnPath ? `${path}?${new URLSearchParams({ next: returnPath })}` : path
}
