import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, ShieldCheck, Terminal } from 'lucide-react'

const terminalLines = [
  '$ whoami',
  'freedel@cloud-path',
  '',
  '$ skills --focus',
  'react typescript php linux networks',
  '',
  '$ status --freelance',
  'available: web projects, internships, junior roles',
  '',
  '$ roadmap --next',
  'aws fundamentals -> security labs -> cloud deploys',
]

export function TerminalWindow() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [history, setHistory] = useState<string[]>([])

  useEffect(() => {
    const currentLine = terminalLines[lineIndex] ?? ''

    if (charIndex < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharIndex((value) => value + 1)
      }, 24)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => {
      setHistory((previous) => [...previous, currentLine])

      if (lineIndex < terminalLines.length - 1) {
        setLineIndex((value) => value + 1)
        setCharIndex(0)
        return
      }

      window.setTimeout(() => {
        setLineIndex(0)
        setCharIndex(0)
        setHistory([])
      }, 4200)
    }, 260)

    return () => window.clearTimeout(timer)
  }, [charIndex, lineIndex])

  const activeLine = terminalLines[lineIndex] ?? ''

  return (
    <motion.div
      className="terminal-card"
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
          <Terminal className="h-4 w-4" aria-hidden="true" />
          zsh
        </div>
      </div>

      <div className="grid gap-4 p-4 sm:p-5">
        <div className="grid grid-cols-2 divide-x divide-white/10 border-y border-white/10 bg-white/[0.035]">
          <div className="p-3">
            <Activity className="mb-2 h-4 w-4 text-cyan-300" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase text-zinc-500">
              uptime
            </p>
            <p className="mt-1 text-sm font-bold text-white">learning daily</p>
          </div>
          <div className="p-3">
            <ShieldCheck className="mb-2 h-4 w-4 text-emerald-300" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase text-zinc-500">
              posture
            </p>
            <p className="mt-1 text-sm font-bold text-white">security aware</p>
          </div>
        </div>

        <pre className="min-h-[280px] overflow-hidden rounded-lg bg-black/60 p-4 font-mono text-[12px] leading-6 text-zinc-200 ring-1 ring-white/10 sm:text-sm">
          <code>
            {history.map((line, index) => (
              <span
                key={`${line}-${index}`}
                className={line.startsWith('$') ? 'text-cyan-300' : 'text-zinc-300'}
              >
                {line}
                {'\n'}
              </span>
            ))}
            <span className={activeLine.startsWith('$') ? 'text-cyan-300' : 'text-zinc-300'}>
              {activeLine.slice(0, charIndex)}
              <span className="terminal-cursor" aria-hidden="true" />
            </span>
          </code>
        </pre>
      </div>
    </motion.div>
  )
}
