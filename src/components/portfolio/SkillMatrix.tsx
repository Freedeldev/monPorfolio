import { motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Globe2,
  MapPin,
  Rocket,
  ShieldCheck,
  Terminal,
  WalletCards,
  type LucideIcon,
} from 'lucide-react'
import type { IconName, SkillGroup } from '../../data/portfolio'
import { SectionHeader } from './SectionHeader'

const iconMap: Record<IconName, LucideIcon> = {
  award: Award,
  book: BookOpen,
  briefcase: BriefcaseBusiness,
  calendar: CalendarDays,
  cloud: Cloud,
  code: Code2,
  database: Database,
  globe: Globe2,
  graduation: GraduationCap,
  map: MapPin,
  rocket: Rocket,
  shield: ShieldCheck,
  terminal: Terminal,
  wallet: WalletCards,
}

type SkillMatrixProps = {
  skills: SkillGroup[]
}

export function SkillMatrix({ skills }: SkillMatrixProps) {
  return (
    <section id="skills" className="section-band">
      <SectionHeader
        eyebrow="Compétences"
        title="Une stack web solide, renforcée par Linux, réseaux et cloud."
        description="Les niveaux indiquent la maturité actuelle et la direction de progression. L’objectif est clair : devenir un développeur capable de comprendre l’application, le serveur et l’infrastructure."
        align="center"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, index) => {
          const SkillIcon = iconMap[group.icon]

          return (
            <motion.article
              key={group.title}
              className="glass-card group p-5"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-500 dark:text-cyan-300">
                    <SkillIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-zinc-950 dark:text-white">
                      {group.title}
                    </h3>
                    {group.badge ? (
                      <span className="mt-1 inline-flex rounded-md border border-violet-400/25 bg-violet-400/10 px-2 py-1 text-[11px] font-bold uppercase text-violet-600 dark:text-violet-200">
                        {group.badge}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {group.description ? (
                <p className="mt-4 min-h-12 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {group.description}
                </p>
              ) : null}

              <div className="mt-6 grid gap-4">
                {group.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                      <motion.span
                        className="block h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{
                          duration: 1,
                          delay: 0.12 + skillIndex * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
