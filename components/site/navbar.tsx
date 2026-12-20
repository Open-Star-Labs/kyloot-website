'use client'

import { ArrowRight, BookOpen, Boxes, CreditCard, Menu, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { APP_URL } from '@/lib/app-url'

const links = [
  { href: '#features', label: 'Platform', icon: Sparkles },
  { href: '#models', label: 'Models', icon: Boxes },
  { href: '#pricing', label: 'Pricing', icon: CreditCard },
  { href: `${APP_URL}/dashboard/api`, label: 'Docs', icon: BookOpen },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'site-navbar sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-border' : 'border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <Link
                href={href}
                className="group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Icon className="size-4 text-foreground/45 transition-colors group-hover:text-highlight" aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            href={`${APP_URL}/login`}
            className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Sign in
          </Link>
          <Link
            href={`${APP_URL}/signup`}
            className="group inline-flex items-center gap-1.5 rounded-full bg-inverse px-4 py-2 text-sm font-medium text-inverse-foreground transition-transform hover:-translate-y-px"
          >
            Get started
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="animate-page-in border-t border-border bg-background px-5 pb-6 md:hidden">
          <ul className="flex flex-col py-3">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-base text-foreground hover:bg-accent"
                >
                  <Icon className="size-5 text-foreground/60" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <Link href={`${APP_URL}/login`} className="rounded-full border border-border px-4 py-3 text-center text-sm font-medium">
              Sign in
            </Link>
            <Link
              href={`${APP_URL}/signup`}
              className="rounded-full bg-inverse px-4 py-3 text-center text-sm font-medium text-inverse-foreground"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
