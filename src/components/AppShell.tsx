'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { useT } from '@/components/I18nProvider'
import { LangToggle } from '@/components/LangToggle'
import { NotificationBell } from '@/components/NotificationBell'
import type { Role } from '@/lib/types'
import { ROLE_LINKS } from '@/lib/nav'
import type { CurrentUser } from '@/server/auth/session'

export type NavItem = {
  href: string
  label: string
}

const ROLE_HOME: Record<Role, string> = {
  CUSTOMER: '/customer',
  STAFF: '/staff',
  MANAGER: '/manager',
}

type AppShellUser = Pick<CurrentUser, 'name' | 'role'>

export function AppShell({
  user,
  nav = [],
  children,
}: {
  user: AppShellUser | null
  nav?: NavItem[]
  children: ReactNode
}) {
  const t = useT()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)

  const role = user?.role === 'MANAGER' && pathname.startsWith('/staff')
    ? 'STAFF'
    : user?.role
  const rail = role === 'MANAGER'
  const roleNav = role
    ? [
        { href: ROLE_HOME[role], label: t(`nav.${role.toLowerCase()}`) },
        ...ROLE_LINKS[role].map((link) => ({ href: link.href, label: t(link.labelKey) })),
        ...(user?.role === 'MANAGER' && role === 'STAFF'
          ? [{ href: '/manager', label: t('nav.manager') }]
          : []),
      ]
    : [
        { href: '/login', label: t('nav.login') },
        { href: '/register', label: t('nav.register') },
      ]
  const navItems = [...roleNav, ...nav]
  const activeHref = navItems
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  async function handleLogout() {
    setLoggingOut(true)
    setLogoutError(null)
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' })
      if (!response.ok) throw new Error('Logout failed')
      window.location.assign('/login')
    } catch {
      // fetch rejected (offline, DNS failure, etc.) rather than resolving
      setLogoutError(t('common.networkError'))
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className={cn('parking-shell', rail && 'parking-shell--rail')}>
      <header className="parking-header">
        <div className="parking-header-inner">
          <Link href="/" className="parking-brand">
            <span className="parking-mark" aria-hidden="true">P</span>
            {t('app.name')}
          </Link>
          <div className="parking-tools">
            <LangToggle />
            {user?.role === 'CUSTOMER' ? <NotificationBell /> : null}
            {user ? (
              <Button size="sm" variant="outline" onClick={handleLogout} disabled={loggingOut}>
                {t('nav.logout')}
              </Button>
            ) : null}
            <Button
              size="sm"
              variant="outline"
              className="parking-menu"
              aria-controls="parking-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {t('nav.menu')}
            </Button>
          </div>
          {logoutError ? <span role="alert" className="text-sm text-destructive">{logoutError}</span> : null}
        </div>
      </header>
      <div className="parking-workspace">
        <nav id="parking-navigation" className={cn('parking-nav', menuOpen && 'parking-nav--open')} aria-label={t('nav.menu')}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? (pathname === item.href ? 'page' : 'location') : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <main className="parking-main">{children}</main>
      </div>
    </div>
  )
}
