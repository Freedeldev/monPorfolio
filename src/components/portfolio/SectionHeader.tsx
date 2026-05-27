import { motion } from 'framer-motion'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCentered = align === 'center'

  return (
    <motion.div
      className={`mx-auto mb-10 max-w-3xl ${isCentered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-kicker">{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-black leading-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-zinc-600 dark:text-zinc-400 sm:text-lg">
        {description}
      </p>
    </motion.div>
  )
}
