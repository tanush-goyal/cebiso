import { MotionConfig } from "motion/react"
import { useEffect } from "react"
import logo from "@/assets/logo.webp"
import { ContactForm } from "@/components/contact-form"
import { JoiningMark } from "@/components/joining-mark"
import { Questions } from "@/components/questions"
import { TwoSides } from "@/components/two-sides"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { TextAnimate } from "@/components/ui/text-animate"
import { WorkMarquee } from "@/components/work-marquee"
import { YearRecord } from "@/components/year-record"

const wide = "mx-auto max-w-7xl"
const heading = "text-[clamp(1.9rem,3.6vw+1.2rem,4.75rem)] leading-[.98]"
const rise = { inView: true, direction: "up", offset: 24, blur: "0px" } as const

export function App() {
  // The browser looks for the linked section before React has drawn it, so scroll there ourselves
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="absolute top-3 left-3 z-10 -translate-y-20 rounded-full bg-primary px-5 py-3 text-primary-foreground focus:translate-y-0">
        Skip to content
      </a>

      <div className="bg-muted px-5 sm:px-8">
        <header className={`${wide} flex items-center justify-between py-5`}>
          <img src={logo} alt="Cebiso" width={700} height={191} className="h-6 w-auto min-[380px]:h-9 sm:h-11" />
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" className="hidden px-4 text-base md:inline-flex"><a href="#how">How it works</a></Button>
            <Button asChild variant="ghost" className="h-11 px-2 text-base min-[380px]:px-3 sm:px-4"><a href="#about">About us</a></Button>
            <Button asChild variant="ghost" className="hidden px-4 text-base md:inline-flex"><a href="#questions">Questions</a></Button>
            <Button asChild className="h-11 px-3 text-base min-[380px]:px-4 sm:px-6"><a href="#contact">Contact us</a></Button>
          </nav>
        </header>
      </div>

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="bg-muted px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24">
          <div className={wide}>
            <TextAnimate as="h1" by="line" animation="slideUp" startOnView={false} duration={0.24} className="text-[clamp(1.7rem,9.3vw,7.75rem)] leading-[.95] tracking-[-0.045em]">
              {"Performance reviews\nyou can stand behind"}
            </TextAnimate>
            <div className="mt-8 flex flex-col items-start gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-2xl text-xl leading-relaxed text-pretty md:text-2xl md:leading-normal">
                Cebiso is performance management software. It records each person’s work through the year, so managers don’t have to gather it and employees get a fair review.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button asChild size="lg" className="h-14 px-8 text-lg"><a href="#contact">Contact us</a></Button>
                <p className="text-lg">Launching soon</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" aria-label="How it works" className="on-teal bg-primary px-5 py-16 text-primary-foreground sm:px-8 md:py-24">
          <YearRecord headingClass={heading} />
        </section>

        <section className="overflow-hidden py-20 md:py-32">
          <div className="px-5 pb-12 sm:px-8 md:pb-16">
            <div className={`${wide} grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16`}>
            <BlurFade {...rise}><h2 className={heading}>March matters as much as December</h2></BlurFade>
            <BlurFade {...rise} delay={0.08}>
              <p className="text-lg leading-relaxed">
                By review time, good work from early in the year is easy to forget. Cebiso captures it as the year goes on, so all twelve months count.
              </p>
            </BlurFade>
            </div>
          </div>
          <WorkMarquee />
        </section>

        <section aria-labelledby="sides-title">
          <h2 id="sides-title" className="sr-only">What managers and employees get</h2>
          <TwoSides />
        </section>

        <section id="about" aria-labelledby="about-title" className="overflow-hidden px-5 py-20 sm:px-8 md:py-32">
          <div className={`${wide} grid items-center gap-12 md:grid-cols-2 lg:gap-24`}>
            <JoiningMark className="w-3/5 overflow-visible md:w-full" />
            <div>
              <BlurFade {...rise}><h2 id="about-title" className={heading}>Built by industry experts</h2></BlurFade>
              <BlurFade {...rise} delay={0.08} className="mt-8 max-w-lg space-y-5 text-lg leading-relaxed">
                <p>Cebiso is a performance management startup. Our team brings together industry experts and brilliant minds with one goal: reviews that are easier to run and fair to the people in them.</p>
                <p>We’re in stealth mode while we build, and we’ll launch soon. If you’d like to join the team or hear more, we’d be glad to talk.</p>
              </BlurFade>
            </div>
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-title" className="bg-muted px-5 py-20 sm:px-8 md:py-28">
          <div className={`${wide} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
            <BlurFade {...rise}><h2 id="questions-title" className={heading}>Straight answers</h2></BlurFade>
            <BlurFade {...rise} delay={0.08}><Questions /></BlurFade>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-coral px-5 py-20 sm:px-8 md:py-28">
          <div className={`${wide} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
            <BlurFade {...rise}>
              <h2 id="contact-title" className={heading}>Talk to us before launch</h2>
              <p className="mt-6 max-w-md text-xl leading-relaxed">Tell us who you are and whether you’d like to join the team or learn more about Cebiso.</p>
            </BlurFade>
            <BlurFade {...rise} delay={0.08} className="bg-card p-6 sm:p-10">
              <ContactForm endpoint={import.meta.env.VITE_FORM_ENDPOINT} />
            </BlurFade>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden bg-primary px-5 pt-14 text-primary-foreground sm:px-8 md:pt-20">
        <div className={wide}>
          <p className="text-lg">Performance management software, launching soon.</p>
          <p aria-hidden="true" className="-mb-[.16em] text-[clamp(6rem,30vw,27rem)] leading-[.95] font-bold tracking-[-0.06em] text-secondary">Cebiso</p>
        </div>
      </footer>
    </MotionConfig>
  )
}
