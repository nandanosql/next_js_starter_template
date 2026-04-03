import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
      <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center mx-auto">
        <Link
          href="https://twitter.com/nandan"
          className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium"
          target="_blank"
        >
          Follow along on Twitter
        </Link>
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          An example app built using <span className="text-primary">Next.js 15 App Router</span>.
        </h1>
        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          I'm building a web app with Next.js 15 and open sourcing everything. Follow
          along as we figure this out together.
        </p>
        <div className="space-x-4 mt-4">
          <Button render={<Link href="/dashboard" />} nativeButton={false} size="lg" className="rounded-full text-primary-foreground font-semibold px-8 hover:opacity-90">
            Get Started
          </Button>
          <Button render={<Link href="https://github.com" target="_blank" rel="noreferrer" />} nativeButton={false} size="lg" variant="outline" className="rounded-full px-8">
            GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}
