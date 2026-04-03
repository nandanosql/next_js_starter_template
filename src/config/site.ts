export const siteConfig = {
  name: "Bluebird SaaS",
  description:
    "A clean, production-ready SaaS starter template powered by Next.js and shadcn/ui.",
  url: "https://bluebird-saas.com",
  links: {
    twitter: "https://twitter.com/nandan",
    github: "https://github.com/nandan/bluebird",
  },
  nav: [
    {
      title: "Features",
      href: "/#features",
    },
    {
      title: "Pricing",
      href: "/#pricing",
    },
    {
      title: "Dashboard",
      href: "/dashboard",
    },
  ],
}

export type SiteConfig = typeof siteConfig
