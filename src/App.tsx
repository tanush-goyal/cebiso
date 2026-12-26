import { MotionConfig } from "motion/react"
import { useEffect } from "react"
import logo from "@/assets/logo.webp"
import { AudienceTabs } from "@/components/audience-tabs"
import { ContactForm } from "@/components/contact-form"
import { RecordFlow } from "@/components/record-flow"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DotPattern } from "@/components/ui/dot-pattern"

export function App() {
  // The browser looks for the linked section before React has drawn it, so scroll there ourselves
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="absolute top-3 left-3 -translate-y-20 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0">
        Skip to content
      </a>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <img src={logo} alt="Cebiso" width={705} height={192} className="h-7 w-auto min-[380px]:h-9 sm:h-11" />
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-3">
          <Button asChild variant="ghost" className="px-3 text-base sm:px-4"><a href="#about">About us</a></Button>
          <Button asChild className="px-4 text-base sm:px-5"><a href="#contact">Contact</a></Button>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative isolate px-5 pt-14 pb-16 text-center sm:px-8 md:pt-16 md:pb-20">
          <DotPattern
            width={28}
            height={28}
            className="-z-10 text-border [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black)]"
          />
          <h1 className="mx-auto max-w-4xl text-5xl leading-none sm:text-6xl md:text-7xl lg:text-8xl lg:leading-[.95]">One record that both sides can trust</h1>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">
            Cebiso captures contributions through the year, so reviews take managers less time and treat employees fairly. Launching soon.
          </p>
          <Button asChild size="lg" className="mt-9 h-12 px-7 text-base"><a href="#contact">Get in touch</a></Button>
          <div className="mt-14 md:mt-16"><RecordFlow /></div>
        </section>

        <section aria-label="What Cebiso does" className="bg-secondary px-5 py-14 sm:px-8 md:py-20">
          <AudienceTabs />
        </section>

        <section id="about" aria-labelledby="about-title" className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-5xl">
            <h2 id="about-title" className="text-xl">About us</h2>
            <p className="mt-6 max-w-4xl text-3xl leading-tight font-medium tracking-tight text-pretty md:text-5xl md:leading-[1.15]">
              Cebiso is a performance management startup, built by a team of industry experts and brilliant minds.
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We’re in stealth mode while we build, and we’ll launch soon. If you’d like to join the team or hear more, send us a message.
            </p>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-primary px-5 py-16 text-primary-foreground sm:px-8 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 id="contact-title" className="text-4xl leading-tight md:text-6xl md:leading-none">Join us or get in touch</h2>
              <p className="mt-5 max-w-sm text-lg leading-relaxed">Tell us a little about yourself and what you have in mind.</p>
            </div>
            <Card className="border-0 shadow-none">
              <CardContent><ContactForm endpoint={import.meta.env.VITE_FORM_ENDPOINT} /></CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-10 sm:px-8">
        <img src={logo} alt="Cebiso" width={705} height={192} className="h-8 w-auto" />
        <p className="text-muted-foreground">Performance management, launching soon</p>
      </footer>
    </MotionConfig>
  )
}
