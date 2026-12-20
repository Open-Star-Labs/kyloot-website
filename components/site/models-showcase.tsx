import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Meter, ProviderMark } from '@/components/provider-mark'
import { MODELS } from '@/lib/models'
import { SectionHeading } from './section-heading'

export function ModelsShowcase() {
  return (
    <section id="models" className="scroll-mt-20 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Models"
          title="The frontier, on tap"
          description="Switch between leading models with a single parameter. New releases land on Kyloot the day they ship."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {MODELS.map((m) => (
            <li key={m.id} className="group flex flex-col gap-5 bg-card p-6 transition-colors hover:bg-surface">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ProviderMark provider={m.provider} />
                  <div>
                    <h3 className="font-semibold">{m.name}</h3>
                    <p className="text-sm text-muted-foreground">{m.provider}</p>
                  </div>
                </div>
                <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                  {m.tier}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{m.description}</p>
              <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-border pt-5 text-xs">
                <div className="flex flex-col gap-1.5">
                  <dt className="text-muted-foreground">Context</dt>
                  <dd className="font-mono text-sm font-medium">{m.context}</dd>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className="text-muted-foreground">Speed</dt>
                  <dd><Meter value={m.speed} label="Speed" /></dd>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className="text-muted-foreground">Intelligence</dt>
                  <dd><Meter value={m.intelligence} label="Intelligence" /></dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href="/dashboard/models"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-highlight hover:underline"
          >
            Compare all models in the console
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
