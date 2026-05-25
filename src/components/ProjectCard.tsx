import { motion } from 'motion/react'
import { FaIcon } from './FaIcon'
import type { Project } from '../data/portfolio'

type ProjectCardProps = {
  project: Project
  index?: number
  onContact?: () => void
}

export function ProjectCard({ project, index = 0, onContact }: ProjectCardProps) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="project-media"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={project.image} alt={`Visuel du projet ${project.title}`} />
      </motion.div>
      <div className="project-content">
        <span className="project-badge">{project.badge}</span>
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-bottom">
          <div className="project-tech">
            {project.tech.map((tech) => (
              <span key={`${project.title}-${tech}`}>{tech}</span>
            ))}
          </div>
          <div className="project-footer">
            {project.liveUrl || project.sourceUrl ? (
              <div className="project-actions">
                {project.liveUrl ? (
                  <a
                    className="text-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir le site
                    <FaIcon name="external-link" />
                  </a>
                ) : null}
                {project.sourceUrl ? (
                  <a
                    className="text-link muted-link"
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code source
                    <FaIcon name="code-branch" />
                  </a>
                ) : null}
              </div>
            ) : (
              <button className="text-link" type="button" onClick={onContact}>
                Discuter d’un projet similaire
                <FaIcon name="arrow-right" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
