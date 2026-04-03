import { siteConfig } from "@/config/site"
import { Container } from "@/components/shared/Container"

export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-6 md:py-0">
      <Container className="flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built by{" "}
          <a
            href={siteConfig.links.twitter}
            target="_blank"
            rel="noreferrer"
            className="font-medium underline underline-offset-4 text-primary"
          >
            Nandan
          </a>
          . The source code is available on{" "}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium underline underline-offset-4 text-primary"
          >
            GitHub
          </a>
          .
        </p>
      </Container>
    </footer>
  )
}
