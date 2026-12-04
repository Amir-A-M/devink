'use client'

import { useSyncExternalStore } from 'react'

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark-mode'){document.documentElement.classList.add('dark')}}catch(e){}})()`

const subscribe = () => () => undefined
const getClientSnapshot = () => false
const getServerSnapshot = () => true

export default function ThemeScript() {
  // Match the server HTML during hydration, then omit the script on client renders.
  const renderScript = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  return renderScript ? <script dangerouslySetInnerHTML={{ __html: themeScript }} /> : null
}
