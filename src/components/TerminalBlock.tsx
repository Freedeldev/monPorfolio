import { motion } from 'motion/react'
import { AnimatedTerminal } from './AnimatedTerminal'

type TerminalBlockProps = {
  className?: string
  delay?: number
}

export function TerminalBlock({ className = '', delay = 0 }: TerminalBlockProps) {
  return (
    <motion.div
      className={`terminal-block ${className}`.trim()}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="terminal-panel">
        <div className="terminal-top" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <AnimatedTerminal />
      </div>
    </motion.div>
  )
}
