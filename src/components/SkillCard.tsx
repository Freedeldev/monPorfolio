import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { FaIcon } from './FaIcon'
import type { SkillGroup } from '../data/portfolio'

type SkillCardProps = {
  group: SkillGroup
  index: number
}

function SkillBar({ level, delay }: { level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  return (
    <div className="skill-track" ref={ref}>
      <motion.span
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

export function SkillCard({ group, index }: SkillCardProps) {
  return (
    <motion.article
      className="glass-skill-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <header className="skill-card-head">
        <div className="skill-card-icon">
          <FaIcon name={group.icon} />
        </div>
        <h3>{group.title}</h3>
        {group.badge ? <span className="skill-card-badge">{group.badge}</span> : null}
      </header>

      <div className="skill-card-body">
        {group.skills.map((skill, skillIndex) => (
          <div className="skill-row" key={skill.name}>
            <div className="skill-row-labels">
              <span>{skill.name}</span>
              <strong>{skill.level}%</strong>
            </div>
            <SkillBar level={skill.level} delay={0.15 + skillIndex * 0.08} />
          </div>
        ))}
      </div>
    </motion.article>
  )
}
