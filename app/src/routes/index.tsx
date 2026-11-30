import { Link, createFileRoute } from '@tanstack/react-router'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ExploratoryProjects } from '../components/ExploratoryProjects'
import { buildPageMeta } from '~/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    buildPageMeta({
      title: 'Glenn Svanberg – jag älskar att testa saker',
      description:
        'Glenn Svanberg älskar att testa ny teknik och nya sätt att göra saker. Appar, experiment och blogg.',
      path: '/',
    }),
  component: Home,
})

function Home() {
  const heroRef = useRef<HTMLElement>(null);

  const featuredPosts = useQuery(api.posts.listFeatured) ?? [];

  // Hero parallax: hero content fades/lifts faster than scroll,
  // background layers drift slower — creates depth.
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroContentY = useTransform(heroProgress, [0, 1], ["0%", "35%"]);
  const heroContentOpacity = useTransform(heroProgress, [0, 0.7], [1, 0]);
  const heroContentScale = useTransform(heroProgress, [0, 1], [1, 0.92]);
  const heroTitleY = useTransform(heroProgress, [0, 1], ["0%", "60%"]);
  const heroBgY = useTransform(heroProgress, [0, 1], ["0%", "20%"]);
  const heroBlobAY = useTransform(heroProgress, [0, 1], ["0%", "45%"]);
  const heroBlobBY = useTransform(heroProgress, [0, 1], ["0%", "-25%"]);
  const heroGhostX = useTransform(heroProgress, [0, 1], ["0%", "-12%"]);
  const scrollCueOpacity = useTransform(heroProgress, [0, 0.25], [1, 0]);

  return (
    <main className="min-h-screen flex flex-col items-center bg-[var(--background)]">
      {/* Hero Section with layered parallax */}
      <section ref={heroRef} className="h-[110vh] w-full flex flex-col items-center justify-center relative px-4 text-center overflow-hidden">
        {/* Layer 1 (slowest): aurora blobs */}
        <motion.div style={{ y: heroBlobAY }} className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full bg-emerald-500/10 blur-[120px]" />
        </motion.div>
        <motion.div style={{ y: heroBlobBY }} className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute bottom-0 -left-32 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-teal-400/5 blur-[100px]" />
          <div className="absolute top-1/4 -right-32 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-emerald-300/5 blur-[100px]" />
        </motion.div>
        {/* Layer 2: grid that drifts slightly */}
        <motion.div
          style={{ y: heroBgY }}
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-[0.15] [background-image:linear-gradient(to_right,rgba(57,255,20,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(57,255,20,0.25)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]"
        />
        {/* Layer 3: giant ghost text drifting horizontally */}
        <motion.div
          style={{ x: heroGhostX }}
          aria-hidden
          className="absolute top-[8%] left-0 whitespace-nowrap text-[18vw] font-black uppercase leading-none text-white/[0.025] pointer-events-none select-none"
        >
          Bygger · Testar · Spånar · Bygger · Testar · Spånar
        </motion.div>

        {/* Foreground content (fastest): lifts + fades on scroll */}
        <motion.div style={{ y: heroContentY, opacity: heroContentOpacity, scale: heroContentScale }} className="relative z-10 flex flex-col items-center">
          <motion.h1 className="flex flex-col items-center">
            <motion.span style={{ y: heroTitleY }} className="text-7xl md:text-[9rem] font-black tracking-tighter uppercase text-white mb-6">
              Glenn <span className="block md:inline">Svanberg</span>
            </motion.span>
            <span className="max-w-3xl text-lg md:text-2xl text-foreground/90 font-medium leading-snug normal-case tracking-normal border-b border-primary/30 pb-5">
              Jag älskar att testa saker.
            </span>
          </motion.h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-muted/80 font-light leading-relaxed">
            Glenn Svanberg testar ny teknik och nya sätt att göra saker på — och
            hur det kan göras smartare. Här under finns experimenten.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/about"
              trackaton-on-click="hero-about"
              data-umami-event="hero-about"
              className="inline-flex items-center rounded-md bg-emerald-400 px-4 py-2 font-mono text-xs uppercase tracking-widest text-black hover:bg-emerald-300 transition-colors"
            >
              Om mig
            </Link>
            <Link
              to="/blog"
              trackaton-on-click="hero-blog"
              data-umami-event="hero-blog"
              className="inline-flex items-center rounded-md border border-primary/30 px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted hover:border-emerald-400 hover:text-emerald-400 transition-colors"
            >
              Blogg
            </Link>
          </div>
        </motion.div>

        {/* Scroll cue that fades out immediately on scroll */}
        <motion.div style={{ opacity: scrollCueOpacity }} className="absolute bottom-24 z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted/70">Scrolla</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border border-primary/30 flex justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-emerald-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* Projects */}
      <ExploratoryProjects
        posts={featuredPosts}
      />
    </main>
  )
}
