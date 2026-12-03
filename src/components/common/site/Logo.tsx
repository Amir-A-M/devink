import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import logo from '@/assets/logo/devink-logo-s.png'
import logoText from '@/assets/logo/devink-logo-text-s.png'

const variants = {
  symbol: {
    src: logo,
    width: 56,
    height: 56,
    size: 'size-12 sm:size-14',
  },
  withText: {
    src: logoText,
    width: 244,
    height: 64,
    size: 'max-w-52',
  },
}

interface Props extends React.SVGProps<SVGSVGElement> {
  variant?: 'symbol' | 'withText'
  className?: string
  size?: string
}

const Logo: React.FC<Props> = ({ className, size, variant = 'symbol' }) => {
  const { size: vSize, ...vImgProps } = variants[variant]

  return (
    <Link
      href="/"
      aria-label="Devink — home"
      className={clsx('inline-block shrink-0 text-primary-600 dark:text-primary-500', className, size ?? vSize)}
    >
      <Image className="w-full dark:invert" alt="Devink logo" preload {...vImgProps} />
    </Link>
  )
}

export default Logo
