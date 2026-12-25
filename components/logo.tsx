import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const PUBLIC_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const BRAND_LOGO = `${PUBLIC_BASE_PATH}/brand/kylot-horizontal-color-2048.png`

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-block size-7 shrink-0 overflow-hidden rounded-lg bg-white', className)}>
      <Image src={BRAND_LOGO} alt="" fill sizes="28px" className="object-cover object-left" />
    </span>
  )
}

export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link href={href} aria-label="KYLOOT home" className={cn('inline-flex items-center rounded-lg bg-white px-2 py-1', className)}>
      <span className="relative block h-7 w-[132px] shrink-0 sm:w-[146px]">
        <Image src={BRAND_LOGO} alt="KYLOOT" fill priority sizes="(max-width: 640px) 132px, 146px" className="object-contain" />
      </span>
    </Link>
  )
}
