'use client'

import { mutate } from 'swr'

import { siteConfig } from '@/config/site'
import { api } from '@/libs/api/client'
import { swrKeys } from '@/libs/data-layer/cacheKeys'

import type {
  LoginPayload,
  LoginResponse,
  ProfileResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
} from './types'

import { LOGIN_PATH, REGISTER_PATH } from './paths'

export const getProfile = () => api.get('accounts/profile/private').json<ProfileResponse>()

export async function login(payload: LoginPayload) {
  const response = await api.post(LOGIN_PATH, { json: payload }).json<LoginResponse>()
  const profile = await getProfile()
  await mutate(swrKeys.user, profile, { revalidate: false })
  return response
}

export const register = (payload: RegisterPayload) =>
  api.post(REGISTER_PATH, { json: payload }).json<RegisterResponse>()

export const forgotPassword = (email: string) =>
  api.post('accounts/auth/forgot-password', { json: { email } }).json<{ message: string }>()

export const resetPassword = (payload: ResetPasswordPayload) =>
  api.post('/accounts/auth/reset-password', { json: payload }).json<ResetPasswordResponse>()

export const logout = () => api.post('accounts/auth/logout').json()

export function parseReturnPath(next: string | null) {
  if (!next?.startsWith('/') || next.startsWith('//')) return null

  const origin = siteConfig.url

  try {
    const url = new URL(next, origin)
    if (url.origin !== origin || url.pathname.startsWith('//')) return null

    return url.pathname + url.search + url.hash
  } catch {
    return null
  }
}
