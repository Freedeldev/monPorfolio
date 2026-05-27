import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react'
import type { Project } from '../../data/portfolio'
import { SectionHeader } from './SectionHeader'

type ProjectShowcaseProps = {
  projects: Project[]
  onContact: () => void
}

export function ProjectShowcase({ projects, onContact }: ProjectShowcaseProps) {
  return (
    <section id="projects" className="section-band">
      <SectionHeader
        eyebrow="Projets"
        title="Des réalisations qui racontent une progression technique réelle."
        description="Client réel, e-commerce local, laboratoire Linux, systèmes/réseaux et roadmap cloud : le portfolio montre autant ce qui est déjà livré que la direction professionnelle."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="glass-card overflow-hidden"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <div className="aspect-[16/9] overflow-hidden border-b border-zinc-950/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-950">
              <motion.img
                className="h-full w-full object-cover"
                src={project.image}
                alt={`Aperçu du projet ${project.title}`}
                loading={index > 1 ? 'lazy' : 'eager'}
                whileHover={{ scale: 1.035 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-xs font-bold uppercase text-sky-700 dark:text-cyan-200">
                  {project.badge}
                </span>
                {project.status ? (
                  <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-200">
                    {project.status}
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-black text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                  {project.focus ? (
                    <p className="mt-1 text-sm font-semibold text-violet-600 dark:text-violet-300">
                      {project.focus}
                    </p>
                  ) : null}
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={`${project.title}-${tech}`}
                    className="rounded-md bg-zinc-950/[0.04] px-2.5 py-1 text-xs font-bold text-zinc-700 ring-1 ring-zinc-950/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:ring-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    className="button-primary"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Demo
                  </a>
                ) : null}
                {project.sourceUrl ? (
                  <a
                    className="button-secondary"
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                ) : null}
                {!project.liveUrl && !project.sourceUrl ? (
                  <button className="button-secondary" type="button" onClick={onContact}>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    Discuter
                  </button>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
