import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { AtSign, Github, Linkedin, Phone, Twitter } from 'lucide-react'
import type { QueryClient } from '@tanstack/react-query'
import appCss from '~/styles/app.css?url'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_ROBOTS,
  SITE_NAME,
  absoluteUrl,
  personJsonLd,
  webSiteJsonLd,
} from '~/lib/seo'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'theme-color',
        content: '#000000',
      },
      {
        title: SITE_NAME,
      },
      {
        name: 'description',
        content: DEFAULT_DESCRIPTION,
      },
      {
        name: 'robots',
        content: DEFAULT_ROBOTS,
      },
      {
        property: 'og:locale',
        content: 'sv_SE',
      },
      {
        property: 'og:site_name',
        content: SITE_NAME,
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: SITE_NAME,
        href: absoluteUrl('/rss.xml'),
      },
    ],
  }),
  notFoundComponent: () => <div>Sidan hittades inte</div>,
  component: RootComponent,
})

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.4,
  })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)] origin-left z-[60]"
    />
  )
}

function RootComponent() {
  return (
    <RootDocument>
      <ScrollProgressBar />
      <div className="flex flex-col min-h-screen">
        <header className="border-b border-primary/10 bg-[var(--background)] text-[var(--foreground)] px-4 py-3 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link
              to="/"
              trackaton-on-click="nav-home"
              data-umami-event="nav-home"
              className="font-mono uppercase tracking-widest text-sm hover:text-emerald-400 transition-colors"
            >
              Glenn Svanberg
            </Link>
            <nav className="flex items-center gap-6">
              <Link
                to="/about"
                trackaton-on-click="nav-about"
                data-umami-event="nav-about"
                className="font-mono uppercase tracking-widest text-sm text-muted hover:text-emerald-400 transition-colors"
              >
                Om
              </Link>
              <Link
                to="/blog"
                trackaton-on-click="nav-blog"
                data-umami-event="nav-blog"
                className="font-mono uppercase tracking-widest text-sm text-muted hover:text-emerald-400 transition-colors"
              >
                Blog
              </Link>
            </nav>
          </div>
        </header>
        <div className="flex-1">
          <Outlet />
        </div>
        <footer className="border-t border-primary/10 bg-[var(--background)]">
          <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="font-mono uppercase tracking-widest text-xs text-muted">
                  Kontakt
                </p>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                  Bygg något coolt
                </h2>
                <nav className="flex items-center gap-5 pt-2">
                  <Link
                    to="/about"
                    trackaton-on-click="footer-about"
                    data-umami-event="footer-about"
                    className="font-mono uppercase tracking-widest text-xs text-muted hover:text-emerald-400 transition-colors"
                  >
                    Om
                  </Link>
                  <Link
                    to="/blog"
                    trackaton-on-click="footer-blog"
                    data-umami-event="footer-blog"
                    className="font-mono uppercase tracking-widest text-xs text-muted hover:text-emerald-400 transition-colors"
                  >
                    Blogg
                  </Link>
                </nav>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:glenn@inventing.se"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  <AtSign className="h-4 w-4" />
                  glenn@inventing.se
                </a>
                <a
                  href="tel:+46735029113"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +46 735 029 113
                </a>
                <a
                  href="https://x.com/GlennSvanberg"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  <Twitter className="h-4 w-4" />
                  @GlennSvanberg
                </a>
                <a
                  href="https://www.linkedin.com/in/glenn-svanberg"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/GlennSvanberg"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <head>
        <meta
          name="google-site-verification"
          content="2ExHAhWJb7V-X99Ywj7kbUOq0F3ntivTe_TToxdXXCc"
        />
        <script
          src="https://www.trackaton.com/track.js"
          data-website-id="jd72ctkphffch0p4g19c0jcehh827hjz"
          data-endpoint="https://resolute-orca-949.convex.site/api/e"
          async
        />
        <script
          defer
          src="https://umami.glennsvanberg.se/script.js"
          data-website-id="06778fb4-8016-450e-8468-c756d0e38128"
        />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
