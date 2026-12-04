'use client'

import type { MouseEventHandler } from 'react'

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import {
  Bookmark01Icon,
  FavouriteIcon,
  FingerAccessIcon,
  Fire02Icon,
  Logout01Icon,
  PlusSignCircleIcon,
  SunMoonIcon,
  Task01Icon,
  UserAdd02Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import LoginDialog from '@/components/auth/LoginDialog'
import SwitchDarkMode2 from '@/components/common/site/SwitchDarkMode2'
import Avatar from '@/libs/design/Avatar'
import ButtonCircle from '@/libs/design/ButtonCircle'
import { Divider } from '@/libs/design/divider'
import { Link } from '@/libs/design/link'
import SpinLoading from '@/libs/design/spin-loading'
import { useAuth } from '@/libs/hooks/use-auth'

interface MappedUser {
  name: string
  email: string
  avatar: string
  handle: string
  location: string
  bio: string
}

interface Props {
  className?: string
}

export default function AvatarDropdown({ className }: Props) {
  const { user, isLoading, signOut } = useAuth()
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  if (isLoading) {
    return (
      <Wrapper className={className}>
        <div className="flex justify-between">
          <span>loading profile... </span>
          <SpinLoading size={24} />
        </div>
      </Wrapper>
    )
  }

  const mappedUser: MappedUser | null = user
    ? {
        name: user.full_name,
        email: user.username,
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        handle: user.username,
        location: `@${user.username}`,
        bio: user.bio,
      }
    : null

  const isLoggedIn = !!mappedUser

  const handleLoginClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsLoginOpen(true)
  }

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault()
    void signOut()
  }

  return (
    <Wrapper
      className={className}
      mappedUser={mappedUser}
      loginDialog={isLoginOpen ? <LoginDialog onClose={() => setIsLoginOpen(false)} /> : null}
    >
      {isLoggedIn ? (
        <>
          <div className="relative flex items-center gap-x-3">
            <Avatar
              alt=""
              src={mappedUser.avatar}
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />

            <div className="grow">
              <h4 className="font-semibold">
                {mappedUser.name}

                <Link
                  href={`/author/${mappedUser.handle}`}
                  className="absolute inset-0"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </h4>

              <p className="text-xs/6">{mappedUser.location}</p>
            </div>
          </div>

          <Divider />

          <MenuItem href="/author/john-doe" icon={UserIcon} label="My Account" />
          <MenuItem href="/dashboard/posts" icon={Task01Icon} label="My Posts" />
          <MenuItem href={`/author/${mappedUser.handle}?tab=favorites`} icon={FavouriteIcon} label="Favorites" />
          <MenuItem href="/submission" prefetch={false} icon={PlusSignCircleIcon} label="Submission" />
        </>
      ) : (
        <>
          <MenuItem href="/signup" icon={UserAdd02Icon} label="Sign up" />
          <MenuItem href="#" onClick={handleLoginClick} icon={FingerAccessIcon} label="Login" />
          <MenuItem href="/submission" icon={PlusSignCircleIcon} label="Create" />
          <MenuItem href="/reading-list" icon={Bookmark01Icon} label="Reading list" />
        </>
      )}

      <Divider />

      <div className="focus-visible:ring-opacity-50 -m-3 flex items-center justify-between rounded-lg p-2 hover:bg-neutral-100 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 dark:hover:bg-neutral-700">
        <div className="flex items-center">
          <MenuIcon icon={SunMoonIcon} />
          <p className="ms-4 text-sm font-medium">Dark theme</p>
        </div>

        <SwitchDarkMode2 />
      </div>

      <MenuItem href="#" icon={Fire02Icon} label="Help" />

      {isLoggedIn && <MenuItem href="#" onClick={handleLogout} icon={Logout01Icon} label="Log out" />}
    </Wrapper>
  )
}

interface WrapperProps {
  children?: React.ReactNode
  className?: string
  mappedUser?: MappedUser | null
  loginDialog?: React.ReactNode
}

function Wrapper({ children, className, mappedUser, loginDialog }: WrapperProps) {
  return (
    <div className={className}>
      <Popover>
        <PopoverButton as={ButtonCircle} className="relative" plain aria-label="Account menu">
          {mappedUser ? (
            <Avatar
              alt=""
              src={mappedUser.avatar}
              width={32}
              height={32}
              className="size-8 rounded-full object-cover"
            />
          ) : (
            <HugeiconsIcon icon={UserIcon} size={24} strokeWidth={1.5} />
          )}
        </PopoverButton>

        <PopoverPanel
          transition
          anchor={{
            to: 'bottom end',
            gap: 16,
          }}
          className={`z-40 ${mappedUser ? 'w-80' : 'w-60'} rounded-3xl shadow-lg ring-1 ring-black/5 transition duration-200 ease-in-out data-closed:translate-y-1 data-closed:opacity-0`}
        >
          <div className="relative flex flex-col gap-y-6 bg-white px-6 py-7 dark:bg-neutral-800">{children}</div>
        </PopoverPanel>
      </Popover>
      {loginDialog}
    </div>
  )
}
function MenuIcon({ icon }: { icon: typeof UserIcon }) {
  return (
    <div className="flex shrink-0 items-center justify-center text-neutral-500 dark:text-neutral-300">
      <HugeiconsIcon icon={icon} size={24} strokeWidth={1.5} />
    </div>
  )
}

function MenuItem({
  href,
  label,
  icon,
  prefetch,
  onClick,
}: {
  href: string
  label: string
  icon: typeof UserIcon
  prefetch?: boolean | 'auto'
  onClick?: MouseEventHandler<HTMLAnchorElement>
}) {
  return (
    <Link
      href={href}
      className="-m-3 flex items-center gap-x-4 rounded-lg p-2 transition duration-150 ease-in-out hover:bg-neutral-100 focus:outline-hidden focus-visible:ring-3 focus-visible:ring-orange-500/50 dark:hover:bg-neutral-700"
      prefetch={prefetch}
      onClick={onClick}
    >
      <MenuIcon icon={icon} />
      <p className="text-sm font-medium">{label}</p>
    </Link>
  )
}
