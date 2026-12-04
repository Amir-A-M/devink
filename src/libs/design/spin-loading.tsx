import { Loading03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { cn } from '../utils/tiptap-utils'

interface Props {
  size?: number
  className?: string
}

export default function SpinLoading({ size, className }: Props) {
  return (
    <HugeiconsIcon
      icon={Loading03Icon}
      size={size ?? 48}
      className={cn('animate-spin', className)}
      aria-hidden="true"
    />
  )
}
