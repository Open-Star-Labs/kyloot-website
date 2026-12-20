import { Activity, GitBranch, Globe2, KeyRound, LockKeyhole, MessagesSquare } from 'lucide-react'
import { SectionHeading } from './section-heading'

const features = [
  {
    icon: GitBranch,
    title: 'Intelligent routing',
    body: 'Send each request to the best model for its cost, latency, and quality targets — with automatic fallbacks when a provider degrades.',
  },
  {
    icon: Activity,
    title: 'Live observability',
    body: 'Trace every prompt, token, and millisecond. Spot regressions before your users do.',
  },
  {
    icon: LockKeyhole,
    title: 'Enterprise security',
    body: 'SSO, scoped keys, audit logs, and zero data retention by default.',
  },
  {
    icon: MessagesSquare,
    title: 'Team workspace',
    body: 'A shared chat workspace to compare models side by side and keep conversation history in one place.',
  },
  {
    icon: KeyRound,
    title: 'Scoped API keys',
    body: 'Issue keys per environment with granular scopes, budgets, and instant revocation.',
  },
  {
    icon: Globe2,
    title: 'Global edge',
    body: 'Requests terminate at the nearest of 18 regions for consistently low latency worldwide.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Platform"
          title="The infrastructure layer your AI products deserve"
          description="Everything between your app and the model — handled, measured, and secured."
        />

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <article className="group relative flex flex-col justify-between gap-8 overflow-hidden rounded-xl bg-inverse p-7 text-inverse-foreground md:col-span-2 md:row-span-2">
            <div className="flex flex-col gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-highlight text-highlight-foreground">
                <GitBranch className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-2 text-xl font-semibold md:text-2xl">{features[0].title}</h3>
              <p className="max-w-md text-sm leading-relaxed opacity-70">{features[0].body}</p>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-current/10 bg-current/5 p-5 font-mono text-[12px] leading-relaxed">
              <code>
                <span className="opacity-50">{'// One endpoint. Any model.'}</span>
                {'\n'}
                <span className="text-brand-orange">const</span>
                {' res = '}
                <span className="text-brand-orange">await</span>
                {' kyloot.chat({\n  model: '}
                <span className="text-[#d6d3ca]">{"'auto'"}</span>
                {',\n  optimize: '}
                <span className="text-[#d6d3ca]">{"'latency'"}</span>
                {',\n  fallback: ['}
                <span className="text-[#d6d3ca]">{"'gpt-5.2'"}</span>
                {', '}
                <span className="text-[#d6d3ca]">{"'gemini-3.5-flash'"}</span>
                {'],\n  messages,\n})'}
              </code>
            </pre>
          </article>

          {features.slice(1).map(({ icon: Icon, title, body }, i) => (
            <article
              key={title}
              className={`group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-foreground/5 ${i >= 2 ? 'md:col-span-1' : ''}`}
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors group-hover:bg-highlight group-hover:text-highlight-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-1 text-base font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
