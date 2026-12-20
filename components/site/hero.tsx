import { ArrowRight, Gauge, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { APP_URL } from '@/lib/app-url'
import { NeuralOrb } from './neural-orb'

const providers = ['Anthropic', 'OpenAI', 'Google', 'Mistral', 'DeepSeek']

export function Hero() {
  return (
    <section className="site-hero relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-16 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-20 lg:pb-20">
        <div className="flex flex-col items-start gap-6">
          <Link
            href="#models"
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-3 pl-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-highlight px-2 py-0.5 text-xs font-semibold text-highlight-foreground">
              New
            </span>
            Claude Sonnet 5.5 and GPT-5.2 now live
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <h1
            className="animate-fade-up max-w-[620px] text-[28px] leading-[1.16] font-semibold text-balance sm:text-[32px] lg:text-[36px]"
            style={{ animationDelay: '80ms' }}
          >
            Every frontier model. <span className="text-gradient">One quiet control plane.</span>
          </h1>

          <p
            className="animate-fade-up max-w-xl text-[15px] leading-[1.8] text-pretty text-muted-foreground"
            style={{ animationDelay: '160ms' }}
          >
            Kyloot brings together the world&apos;s leading AI models behind a single API and workspace — with intelligent
            routing, real-time observability, and enterprise security your team doesn&apos;t have to build.
          </p>

          <div className="animate-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <Link
              href={`${APP_URL}/signup`}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-inverse px-5 text-sm font-medium text-inverse-foreground transition-all hover:-translate-y-0.5"
            >
              Get started free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href={`${APP_URL}/dashboard`}
              className="inline-flex h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent"
            >
              Explore the console
            </Link>
          </div>

          <dl
            className="animate-fade-up mt-1 flex flex-wrap gap-x-7 gap-y-3 text-xs text-muted-foreground"
            style={{ animationDelay: '320ms' }}
          >
            <div className="flex items-center gap-2">
              <Zap className="size-4 text-highlight" aria-hidden="true" />
              <dt className="sr-only">Latency</dt>
              <dd>Sub-200ms routing</dd>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-foreground/65" aria-hidden="true" />
              <dt className="sr-only">Compliance</dt>
              <dd>SOC 2 Type II</dd>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="size-4 text-foreground/65" aria-hidden="true" />
              <dt className="sr-only">Uptime</dt>
              <dd>99.99% uptime SLA</dd>
            </div>
          </dl>
        </div>

        <div className="site-hero__visual relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden">
          <NeuralOrb className="animate-fade-up opacity-80" />

          <div
            className="site-hero__floating-card animate-float absolute top-[14%] left-[4%] hidden p-3 sm:block"
            aria-hidden="true"
          >
            <p className="text-xs text-muted-foreground">Routed to</p>
            <p className="font-mono text-sm font-medium">claude-sonnet-5.5</p>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-highlight" />
              142 tok/s · 184ms
            </div>
          </div>

          <div
            className="site-hero__floating-card animate-float absolute right-[4%] bottom-[12%] hidden w-52 p-3 sm:block"
            style={{ animationDelay: '-3s' }}
            aria-hidden="true"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Cost saved this month</span>
              <span className="font-medium text-highlight">-38%</span>
            </div>
            <div className="mt-2.5 flex h-8 items-end gap-1">
              {[40, 55, 35, 70, 50, 85, 62, 92].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-foreground/70" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-14 md:px-8">
        <p className="text-center text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          One API for models from
        </p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {providers.map((p) => (
            <li key={p} className="font-heading text-base font-semibold text-foreground/45 transition-colors hover:text-foreground">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
