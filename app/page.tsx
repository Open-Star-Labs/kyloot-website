import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Navbar } from '@/components/site/navbar'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="status" className="bg-surface py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Project status</p>
            <h2 className="mt-4 text-2xl font-semibold md:text-3xl">KYLOOT is in development</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              This website introduces the KYLOOT project. Product features, model availability, integrations, and launch plans are still being developed and may change. The app preview is currently access-restricted while development continues. Product features, model availability, and connected services will be announced when they are ready.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
