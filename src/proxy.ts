import type { NextRequest } from 'next/server'

import { NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-devink-return-path', request.nextUrl.pathname + request.nextUrl.search)

  return NextResponse.next({ request: { headers: requestHeaders } })
}
