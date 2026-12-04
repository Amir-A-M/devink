'use client'

import type { ReactNode } from 'react'

import { createContext } from 'react'

export const AuthAvailabilityContext = createContext(false)
AuthAvailabilityContext.displayName = 'AuthAvailabilityContext'

export function AuthAvailabilityProvider({ available, children }: { available: boolean; children: ReactNode }) {
  return <AuthAvailabilityContext value={available}>{children}</AuthAvailabilityContext>
}
