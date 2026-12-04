import { SWRConfig } from 'swr'

import BackendUnavailableNotice from '@/components/auth/BackendUnavailableNotice'
import LoginDialog from '@/components/auth/LoginDialog'
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'
import { requireUser } from '@/libs/data-layer/auth/server'
import { swrKeys } from '@/libs/data-layer/cacheKeys'
import '@/styles/_tiptap-keyframe-animations.scss'
import '@/styles/_tiptap-variables.scss'

const Page = async () => {
  const user = await requireUser()
  if (!user) return <BackendUnavailableNotice />

  return (
    <SWRConfig value={{ fallback: { [swrKeys.user]: user } }}>
      <h1 className="sr-only">Submit an article to Devink</h1>
      <SimpleEditor />
      <LoginDialog />
    </SWRConfig>
  )
}

export default Page
