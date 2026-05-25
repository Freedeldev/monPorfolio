import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'

type TabPanelProps = {
  activeId: string
  panelId: string
  children: ReactNode
}

export function TabPanel({ activeId, panelId, children }: TabPanelProps) {
  const isActive = activeId === panelId

  return (
    <AnimatePresence mode="wait">
      {isActive ? (
        <motion.div
          key={panelId}
          id={`panel-${panelId}`}
          role="tabpanel"
          aria-labelledby={`tab-${panelId}`}
          className="tab-panel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
