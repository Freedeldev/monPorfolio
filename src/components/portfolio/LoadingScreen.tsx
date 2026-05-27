import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-[#050507] text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="grid h-16 w-16 place-items-center rounded-lg border border-white/10 bg-white/[0.06] shadow-2xl shadow-sky-500/15"
          animate={{ y: [0, -6, 0], borderColor: ['rgba(255,255,255,0.1)', 'rgba(56,189,248,0.55)', 'rgba(255,255,255,0.1)'] }}
          transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        >
          <Terminal className="h-7 w-7 text-cyan-300" aria-hidden="true" />
        </motion.div>
        <div className="text-center">
          <p className="font-mono text-sm font-semibold uppercase text-cyan-200">
            booting portfolio
          </p>
          <div className="mt-4 h-1 w-56 overflow-hidden rounded-full bg-white/10">
            <motion.span
              className="block h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.25, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
