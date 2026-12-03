'use client'

import ky from 'ky'
import { mutate } from 'swr'

import { swrKeys } from '@/libs/data-layer/cacheKeys'

export const api = ky.create({
  prefix: '/api',
  credentials: 'same-origin',
  headers: {
    Accept: 'application/json',
  },
  hooks: {
    afterResponse: [
      async ({ response }) => {
        if (response.status === 401) {
          await mutate(swrKeys.user, null, { revalidate: false })
        }
      },
    ],
  },
})
