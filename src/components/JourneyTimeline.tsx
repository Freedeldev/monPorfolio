import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import type { TimelineEntry } from '../data/portfolio'

type JourneyTimelineProps = {
  items: TimelineEntry[]
}

function ParcoursItem({
  item,
  index,
}: {
  item: TimelineEntry
  index: number
}) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <motion.li
      ref={ref}
      className="parcours-item"
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span className="parcours-marker" aria-hidden="true">
        {index + 1}
      </span>
      <article className="parcours-card">
        <time dateTime={item.period}>{item.period}</time>
        <h4>{item.title}</h4>
        <ul className="parcours-bullets">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
    </motion.li>
  )
}

export function JourneyTimeline({ items }: JourneyTimelineProps) {
  return (
    <ol className="parcours-timeline">
      {items.map((item, index) => (
        <ParcoursItem
          key={`${item.title}-${item.period}`}
          item={item}
          index={index}
        />
      ))}
    </ol>
  )
}
