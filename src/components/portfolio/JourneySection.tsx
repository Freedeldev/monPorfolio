import { motion } from 'framer-motion'
import { Cloud, Code2, Network, ShieldCheck, Terminal, type LucideIcon } from 'lucide-react'
import type { JourneyStep } from '../../data/portfolio'
import { SectionHeader } from './SectionHeader'

const stepIcons: LucideIcon[] = [Terminal, Code2, Network, Cloud, ShieldCheck]

type JourneySectionProps = {
  steps: JourneyStep[]
}

export function JourneySection({ steps }: JourneySectionProps) {
  return (
    <section id="journey" className="section-band">
      <SectionHeader
        eyebrow="Experience / Journey"
        title="Une trajectoire lisible vers le cloud et la cybersécurité."
        description="Le parcours est pensé comme une progression : comprendre Linux, construire pour le web, diagnostiquer les réseaux, déployer dans le cloud puis sécuriser."
        align="center"
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400 via-violet-400 to-emerald-400 md:block" />
        <div className="grid gap-4">
          {steps.map((step, index) => {
            const StepIcon = stepIcons[index] ?? Terminal

            return (
              <motion.article
                key={step.title}
                className="relative grid gap-4 rounded-lg border border-zinc-950/10 bg-white/72 p-5 shadow-sm shadow-zinc-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.045] md:ml-14 md:grid-cols-[180px_1fr]"
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="absolute -left-[54px] top-5 hidden h-10 w-10 place-items-center rounded-lg border border-white/10 bg-zinc-950 text-cyan-200 shadow-xl shadow-cyan-500/10 md:grid">
                  <StepIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="inline-flex rounded-md border border-violet-400/25 bg-violet-400/10 px-2.5 py-1 text-xs font-black uppercase text-violet-700 dark:text-violet-200">
                    {step.period}
                  </span>
                  <h3 className="mt-3 text-xl font-black text-zinc-950 dark:text-white">
                    {step.title}
                  </h3>
                </div>
                <div>
                  <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                  <p className="mt-4 border-l-2 border-cyan-400 pl-4 text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    {step.signal}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
