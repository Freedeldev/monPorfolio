import { motion } from 'framer-motion'

const particles = [
  { x: '8%', y: '18%', size: 3, delay: 0.2 },
  { x: '18%', y: '72%', size: 2, delay: 1.1 },
  { x: '28%', y: '36%', size: 4, delay: 0.7 },
  { x: '42%', y: '16%', size: 2, delay: 1.7 },
  { x: '52%', y: '80%', size: 3, delay: 0.4 },
  { x: '64%', y: '30%', size: 2, delay: 2.1 },
  { x: '76%', y: '60%', size: 4, delay: 1.3 },
  { x: '88%', y: '24%', size: 3, delay: 0.9 },
  { x: '94%', y: '76%', size: 2, delay: 1.9 },
]

export function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-zinc-50 dark:bg-[#050507]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(24,24,27,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.08)_1px,transparent_1px)] bg-[size:72px_72px] opacity-45 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.12),transparent_34%,rgba(139,92,246,0.1)),linear-gradient(180deg,rgba(255,255,255,0.7),transparent_22%,rgba(255,255,255,0.4))] dark:bg-[linear-gradient(135deg,rgba(14,165,233,0.1),transparent_40%,rgba(168,85,247,0.1)),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_24%,rgba(255,255,255,0.02))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] bg-[size:28px_28px] opacity-20 dark:opacity-25" />
      {particles.map((particle) => (
        <motion.span
          key={`${particle.x}-${particle.y}`}
          className="absolute rounded-full bg-sky-400/70 shadow-[0_0_18px_rgba(56,189,248,0.45)] dark:bg-cyan-300/70"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ opacity: [0.25, 0.85, 0.25], y: [0, -16, 0] }}
          transition={{
            duration: 5.5,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-zinc-50/55 dark:bg-[#050507]/72" />
    </div>
  )
}
