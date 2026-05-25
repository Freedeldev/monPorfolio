import { motion } from 'motion/react'
import { useEffect, useState, type FormEvent } from 'react'
import { FaIcon, Icon } from './components/FaIcon'
import { JourneyTimeline } from './components/JourneyTimeline'
import { ProfileSidebar } from './components/ProfileSidebar'
import { ProjectCard } from './components/ProjectCard'
import { SectionNav } from './components/SectionNav'
import { navItemId } from './utils/nav'
import { ScrollToTop } from './components/ScrollToTop'
import { SiteFooter } from './components/SiteFooter'
import { TerminalBlock } from './components/TerminalBlock'
import { SkillCard } from './components/SkillCard'
import { TypewriterRoles } from './components/TypewriterRoles'
import { Reveal, RevealScale } from './components/Reveal'
import { WhatsAppFab } from './components/WhatsAppFab'
import './App.css'
import { portfolio } from './data/portfolio'

const SECTION_IDS = portfolio.nav.map((item) => navItemId(item.href))
const DEFAULT_SECTION = SECTION_IDS[0] ?? 'home'

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </motion.div>
  )
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(DEFAULT_SECTION)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const savedTheme = window.localStorage.getItem('freedel-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })
  const [copied, setCopied] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  const goToSection = (id: string) => {
    setSidebarOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
      setActiveSection(id)
    }
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('freedel-theme', theme)
  }, [theme])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash || !SECTION_IDS.includes(hash)) return

    const target = document.getElementById(hash)
    if (!target) return

    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(hash)
    })
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    )

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const top = visible[0]?.target.id
        if (top && SECTION_IDS.includes(top)) {
          setActiveSection(top)
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.12, 0.35, 0.55] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [sidebarOpen])

  const copyHandle = async () => {
    await navigator.clipboard.writeText(portfolio.contact.handle)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subjectValue = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const subject = encodeURIComponent(
      subjectValue || 'Contact depuis le portfolio Freedel AVOCE',
    )
    const body = encodeURIComponent(
      [
        `Nom: ${name}`,
        `Email: ${email}`,
        '',
        message,
        '',
        `Portfolio: ${portfolio.identity.displayName}`,
      ].join('\n'),
    )

    window.location.href = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`
    setFormStatus('Email préparé.')
  }

  return (
    <div className="app-shell">
      <button
        className="mobile-sidebar-toggle"
        type="button"
        aria-label="Ouvrir le profil"
        onClick={() => setSidebarOpen(true)}
      >
        <FaIcon name="bars" />
      </button>

      {sidebarOpen ? (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Fermer le profil"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <div className="portfolio-layout">
        <aside className={`layout-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
          <button
            className="sidebar-close"
            type="button"
            aria-label="Fermer"
            onClick={() => setSidebarOpen(false)}
          >
            <FaIcon name="xmark" />
          </button>
          <ProfileSidebar onNavigate={goToSection} />
        </aside>

        <div className="main-panel">
          <SectionNav
            items={portfolio.nav}
            activeId={activeSection}
            onSelect={goToSection}
            theme={theme}
            onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          />

          <main className="main-content single-page">
            <section
              id="home"
              className="content-section hero-section hero-section--minimal page-anchor"
            >
              <motion.div
                className="hero-minimal"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="hero-badges">
                  <span className="status-badge">
                    <span className="status-dot" />
                    Disponible pour projets
                  </span>
                  <span className="world-badge">Bénin · Cloud & Cybersécurité</span>
                </div>

                <p className="hero-kicker">Salut, je suis</p>
                <h1>{portfolio.identity.displayName}</h1>
                <TypewriterRoles phrases={portfolio.roles} />
                <p className="hero-intro">{portfolio.identity.intro}</p>

                <div className="hero-actions">
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => goToSection('projects')}
                  >
                    Voir mes projets
                    <FaIcon name="arrow-right" />
                  </button>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => goToSection('contact')}
                  >
                    Me contacter
                    <FaIcon name="envelope" />
                  </button>
                </div>

                <div className="tech-strip" aria-label="Technologies principales">
                  {portfolio.techBadges.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </motion.div>

              <TerminalBlock className="hero-terminal-block" delay={0.15} />
            </section>

            <section id="about" className="content-section page-section page-anchor">
              <SectionHeading
                eyebrow="À propos"
                title="Construire des solutions web utiles et durables."
                description="Un profil junior sérieux avec une trajectoire claire vers le cloud, les systèmes et la cybersécurité."
              />
              <div className="about-copy">
                <p>
                  Je m’appelle {portfolio.identity.fullName}, étudiant en{' '}
                  {portfolio.identity.education} à la {portfolio.identity.school}. Titulaire
                  d’un {portfolio.identity.diploma}, je me passionne pour le développement web
                  et l’ingénierie des systèmes.
                </p>
                <p>
                  Au-delà du code, je me forme en ingénierie cloud, Linux et cybersécurité pour
                  livrer des produits fiables et évolutifs.
                </p>
              </div>
              <div className="services-preview-grid">
                {portfolio.aboutHighlights.map((highlight, index) => (
                  <Reveal key={highlight.title} delay={index * 0.06}>
                    <article className="service-preview-card">
                      <Icon name={highlight.icon} className="card-icon" />
                      <h3>{highlight.title}</h3>
                      <p>{highlight.description}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
              <div className="stats-inline" aria-label="Chiffres clés">
                {portfolio.stats.map((stat, index) => (
                  <RevealScale key={stat.label} delay={index * 0.05}>
                    <article className="stat-inline-card">
                      <Icon name={stat.icon} className="stat-icon" />
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </article>
                  </RevealScale>
                ))}
              </div>
            </section>

            <section
              id="parcours"
              className="content-section page-section parcours-section page-anchor"
            >
              <SectionHeading
                eyebrow="Parcours"
                title="Une progression constante au fil du temps."
                description="Formation, stage et montée en compétences vers le développement web et l’ingénierie des systèmes."
              />
              <JourneyTimeline items={portfolio.timeline} />
            </section>

            <section
              id="skills"
              className="content-section page-section skills-section page-anchor"
            >
              <SectionHeading
                eyebrow="Compétences"
                title="Une base technique structurée."
                description="Des acquis solides en web et une montée progressive sur les systèmes, le cloud et la sécurité."
              />
              <div className="skills-grid">
                {portfolio.skills.map((group, index) => (
                  <SkillCard key={group.title} group={group} index={index} />
                ))}
              </div>
            </section>

            <section id="projects" className="content-section page-section page-anchor">
              <SectionHeading
                eyebrow="Projets"
                title="Des réalisations orientées terrain."
                description="Chaque projet met en avant une compétence concrète et un impact réel."
              />
              <div className="projects-grid">
                {portfolio.projects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    onContact={() => goToSection('contact')}
                  />
                ))}
              </div>
            </section>

            <section id="services" className="content-section page-section page-anchor">
              <SectionHeading
                eyebrow="Services"
                title="Ce que je peux construire pour vous."
                description="Des offres claires pour entrepreneurs, étudiants, créateurs et petites entreprises."
              />
              <div className="services-grid">
                {portfolio.services.map((service, index) => (
                  <Reveal key={service.title} delay={index * 0.06}>
                    <motion.article
                      className="service-card"
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    >
                      <Icon name={service.icon} className="card-icon" />
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </motion.article>
                  </Reveal>
                ))}
              </div>
            </section>

            <section
              id="contact"
              className="content-section page-section contact-section page-anchor"
            >
              <SectionHeading
                eyebrow="Contact"
                title="Travaillons ensemble."
                description={portfolio.contact.availability}
              />
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="contact-form-row">
                  <label>
                    Nom complet
                    <input name="name" type="text" autoComplete="name" required />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" autoComplete="email" required />
                  </label>
                </div>
                <label>
                  Sujet
                  <input name="subject" type="text" required />
                </label>
                <label>
                  Message
                  <textarea name="message" rows={6} required />
                </label>
                <button className="primary-button contact-submit" type="submit">
                  Envoyer le message
                  <FaIcon name="paper-plane" />
                </button>
                <p className="form-status" aria-live="polite">
                  {formStatus}
                </p>
              </form>
              <button className="copy-button" type="button" onClick={copyHandle}>
                {copied ? <FaIcon name="check" /> : <FaIcon name="copy" />}
                {copied ? 'Pseudo copié' : `Copier ${portfolio.contact.handle}`}
              </button>
            </section>
          </main>

          <SiteFooter onNavigate={goToSection} />
        </div>
      </div>

      <WhatsAppFab
        phone={portfolio.contact.whatsapp}
        message={portfolio.contact.whatsappMessage}
      />
      <ScrollToTop />
    </div>
  )
}

export default App
