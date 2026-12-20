import { Features } from '@/components/site/features'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { ModelsShowcase } from '@/components/site/models-showcase'
import { Navbar } from '@/components/site/navbar'
import { Pricing } from '@/components/site/pricing'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ModelsShowcase />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
