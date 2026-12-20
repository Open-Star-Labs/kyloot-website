import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('mx-auto flex max-w-2xl flex-col items-center gap-3 text-center', className)}>
      <span className="text-[11px] font-semibold tracking-[0.16em] text-highlight uppercase">{eyebrow}</span>
      <h2 className="text-[28px] leading-[1.2] font-semibold text-balance md:text-[34px]">{title}</h2>
      {description && <p className="text-[15px] leading-[1.75] text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}
