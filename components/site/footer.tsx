import Image from 'next/image'
import { Logo } from '@/components/logo'

const PUBLIC_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <Logo />
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            KYLOOT is a project in development by Open Star Labs.
          </p>
          <div className="site-footer__parent mt-4 flex flex-col items-center justify-center gap-3 text-center">
            <span className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">Open Star Labs</span>
            <div className="site-footer__parent-logo relative h-[92px] w-[164px] sm:h-[108px] sm:w-[192px]">
              <Image
                src={`${PUBLIC_BASE_PATH}/brand/photo_2026-12-20_16-57-46.jpg`}
                alt="Open Star Labs logo"
                fill
                sizes="(max-width: 640px) 164px, 192px"
                className="object-contain"
              />
            </div>
          </div>
          <p className="border-t border-border pt-6 text-xs text-muted-foreground">
            Open Star Labs · KYLOOT
          </p>
        </div>
      </div>
    </footer>
  )
}
