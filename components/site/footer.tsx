import Image from 'next/image'
import { ArrowRight, AtSign, Code2, Users } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { APP_URL } from '@/lib/app-url'

const columns = [
  { title: 'Product', links: ['Platform', 'Models', 'Pricing', 'Changelog'] },
  { title: 'Developers', links: ['Documentation', 'API reference', 'SDKs', 'Status'] },
  { title: 'Company', links: ['About', 'Careers', 'Customers', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
]

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="relative overflow-hidden rounded-xl bg-inverse px-7 py-10 text-inverse-foreground md:px-12 md:py-12">
          <div className="bg-grid absolute inset-0 opacity-10 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="flex max-w-xl flex-col gap-3">
              <h2 className="text-2xl font-semibold text-balance md:text-3xl">Build on every model, starting today.</h2>
              <p className="text-sm leading-relaxed opacity-75">2 million free tokens. No credit card. Production-ready in minutes.</p>
            </div>
            <Link
              href={`${APP_URL}/signup`}
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-background px-5 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
            >
              Get started
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              The control plane for production AI. Built in Berlin, San Francisco, and Montréal.
            </p>
            <div className="flex gap-2">
              {[
                { icon: AtSign, label: 'Kyloot on X' },
                { icon: Code2, label: 'Kyloot on GitHub' },
                { icon: Users, label: 'Kyloot on LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h3 className="font-sans text-sm font-semibold tracking-normal">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-7 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>© 2026 Kyloot. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-highlight" aria-hidden="true" />
            All systems operational
          </p>
        </div>

        <div className="site-footer__parent mt-8 flex flex-col items-center justify-center gap-3 pt-8 text-center">
          <span className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">A company by</span>
          <div className="site-footer__parent-logo relative h-[92px] w-[164px] sm:h-[108px] sm:w-[192px]">
            <Image
              src="/brand/photo_2026-12-20_16-57-46.jpg"
              alt="Open Star Labs"
              fill
              sizes="(max-width: 640px) 164px, 192px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
