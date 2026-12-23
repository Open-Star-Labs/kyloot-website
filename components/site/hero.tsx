import { ArrowRight, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { APP_URL } from '@/lib/app-url'
import { NeuralOrb } from './neural-orb'

export function Hero() {
  return (
    <section id="about" className="site-hero relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-16 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-20 lg:pb-20">
        <div className="flex flex-col items-start gap-6">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-highlight" aria-hidden="true" />
            Welcome to KYLOOT
          </span>
          <h1 className="animate-fade-up max-w-[620px] text-[28px] leading-[1.16] font-semibold text-balance sm:text-[32px] lg:text-[36px]" style={{ animationDelay: '80ms' }}>
            KYLOOT<span className="text-gradient">.</span>
            <span className="mt-2 block text-foreground">One workspace for your AI workflow.</span>
          </h1>
          <p className="animate-fade-up max-w-xl text-[15px] leading-[1.8] text-pretty text-muted-foreground" style={{ animationDelay: '160ms' }}>
            Discover the KYLOOT workspace by Open Star Labs. The app is being prepared, and available models and connected services will be clearly identified as they become ready.
          </p>
          <div className="animate-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <Link href={APP_URL} target="_blank" rel="noreferrer" className="group inline-flex h-11 items-center gap-2 rounded-full bg-inverse px-5 text-sm font-medium text-inverse-foreground transition-all hover:-translate-y-0.5">
              Open KYLOOT app
              <ExternalLink className="size-4" aria-hidden="true" />
            </Link>
            <Link href="#status" className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent">
              Project status
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="site-hero__visual relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden">
          <NeuralOrb className="animate-fade-up opacity-80" />
        </div>
      </div>
    </section>
  )
}
