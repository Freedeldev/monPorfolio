import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { BackgroundFX } from './components/portfolio/BackgroundFX'
import { ContactSection } from './components/portfolio/ContactSection'
import { FooterPremium } from './components/portfolio/FooterPremium'
import { JourneySection } from './components/portfolio/JourneySection'
import { LoadingScreen } from './components/portfolio/LoadingScreen'
import { Navbar } from './components/portfolio/Navbar'
import { ProjectShowcase } from './components/portfolio/ProjectShowcase'
import { SectionHeader } from './components/portfolio/SectionHeader'
import { SkillMatrix } from './components/portfolio/SkillMatrix'
import { TerminalWindow } from './components/portfolio/TerminalWindow'
import { TypewriterRoles } from './components/TypewriterRoles'
import { portfolio } from './data/portfolio'
import { navItemId } from './utils/nav'

const sectionIds = portfolio.nav.map((item) => navItemId(item.href))
const defaultSection = sectionIds[0] ?? 'home'
const statIcons: LucideIcon[] = [BriefcaseBusiness, Cloud, Award, Terminal]

function AboutSection() {
  return (
    <section id="about" className="section-band">
      <SectionHeader
        eyebrow="À propos"
        title="Un développeur web avec une vraie culture système en construction."
        description="Je construis mon profil autour d’un principe simple : livrer des produits web propres tout en comprenant l’infrastructure qui les fait tourner."
      />

      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          className="space-y-5 text-base leading-8 text-zinc-600 dark:text-zinc-400"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>
            Je m’appelle {portfolio.identity.fullName}, étudiant en{' '}
            {portfolio.identity.education} à la {portfolio.identity.school}. Mon
            socle actuel combine développement web, PHP, React, bases de données,
            Linux et fondamentaux réseaux.
          </p>
          <p>
            Mon objectif professionnel est clair : devenir un ingénieur cloud et
            cybersécurité capable de créer, déployer, surveiller et sécuriser des
            applications web fiables.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {portfolio.githubStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-zinc-950/10 bg-white/65 p-4 dark:border-white/10 dark:bg-white/[0.045]"
              >
                <p className="text-xs font-black uppercase text-zinc-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-sm font-bold text-zinc-950 dark:text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {portfolio.aboutHighlights.map((highlight, index) => {
            const icons = [Sparkles, Terminal, ShieldCheck]
            const HighlightIcon = icons[index] ?? Sparkles

            return (
              <motion.article
                key={highlight.title}
                className="glass-card p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <HighlightIcon className="h-5 w-5 text-cyan-500 dark:text-cyan-300" />
                <h3 className="mt-4 text-lg font-black text-zinc-950 dark:text-white">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {highlight.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HeroSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-sm font-black text-emerald-700 dark:text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]" />
            Available for freelance
          </span>
          <span className="rounded-md border border-zinc-950/10 bg-white/70 px-3 py-1.5 text-sm font-bold text-zinc-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300">
            Bénin · Cloud & Cybersécurité
          </span>
        </div>

        <p className="font-mono text-sm font-bold uppercase text-sky-600 dark:text-cyan-300">
          {portfolio.identity.handle}
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.02] text-zinc-950 dark:text-white sm:text-6xl lg:text-7xl">
          {portfolio.identity.displayName}
        </h1>
        <TypewriterRoles phrases={portfolio.roles} />
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400 sm:text-xl">
          {portfolio.identity.slogan} {portfolio.identity.intro}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button className="button-primary" type="button" onClick={() => onNavigate('projects')}>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            Voir mes projets
          </button>
          <button className="button-secondary" type="button" onClick={() => onNavigate('contact')}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            Me contacter
          </button>
          <a className="button-ghost" href={portfolio.socials[0]?.url} target="_blank" rel="noreferrer">
            <Code2 className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="Technologies principales">
          {portfolio.techBadges.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-950/10 bg-white/55 px-3 py-1.5 text-sm font-bold text-zinc-700 dark:border-white/10 dark:bg-white/[0.055] dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      <TerminalWindow />

      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
        {portfolio.stats.map((stat, index) => {
          const StatIcon = statIcons[index] ?? Award

          return (
            <motion.article
              key={stat.label}
              className="glass-card p-4"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.45 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <StatIcon className="h-5 w-5 text-sky-500 dark:text-cyan-300" />
              <strong className="mt-4 block text-2xl font-black text-zinc-950 dark:text-white">
                {stat.value}
              </strong>
              <span className="mt-1 block text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </span>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState(defaultSection)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('freedel-theme') === 'light' ? 'light' : 'dark'
  })

  const goToSection = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
    setActiveSection(id)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('freedel-theme', theme)
  }, [theme])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && sectionIds.includes(hash)) {
      window.requestAnimationFrame(() => goToSection(hash))
    }
  }, [goToSection])

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const top = visible[0]?.target.id
        if (top) setActiveSection(top)
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.12, 0.3, 0.55] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <AnimatePresence>{loading ? <LoadingScreen /> : null}</AnimatePresence>
      <BackgroundFX />
      <Navbar
        items={portfolio.nav}
        activeId={activeSection}
        theme={theme}
        onSelect={goToSection}
        onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection onNavigate={goToSection} />
        <AboutSection />
        <SkillMatrix skills={portfolio.skills} />
        <ProjectShowcase projects={portfolio.projects} onContact={() => goToSection('contact')} />
        <JourneySection steps={portfolio.journey} />
        <ContactSection
          contact={portfolio.contact}
          displayName={portfolio.identity.displayName}
          location={portfolio.identity.location}
          socials={portfolio.socials}
        />
      </main>

      <FooterPremium
        nav={portfolio.nav}
        email={portfolio.contact.email}
        headline={portfolio.identity.headline}
        socials={portfolio.socials}
        onNavigate={goToSection}
      />
    </>
  )
}

export default App
