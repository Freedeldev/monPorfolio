import { useEffect, useState } from 'react'

type TypewriterRolesProps = {
  phrases: string[]
  typingMs?: number
  deletingMs?: number
  pauseMs?: number
}

export function TypewriterRoles({
  phrases,
  typingMs = 72,
  deletingMs = 38,
  pauseMs = 2000,
}: TypewriterRolesProps) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex] ?? ''

    if (!isDeleting && displayed === current) {
      const pause = window.setTimeout(() => setIsDeleting(true), pauseMs)
      return () => window.clearTimeout(pause)
    }

    if (isDeleting && displayed === '') {
      const nextPhrase = window.setTimeout(() => {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
      }, 0)
      return () => window.clearTimeout(nextPhrase)
    }

    const timer = window.setTimeout(
      () => {
        setDisplayed((value) => {
          if (isDeleting) return current.slice(0, value.length - 1)
          return current.slice(0, value.length + 1)
        })
      },
      isDeleting ? deletingMs : typingMs,
    )

    return () => window.clearTimeout(timer)
  }, [displayed, isDeleting, phraseIndex, phrases, typingMs, deletingMs, pauseMs])

  return (
    <p className="hero-role" aria-live="polite">
      <span className="hero-role-text">{displayed}</span>
      <span className="hero-role-cursor" aria-hidden="true" />
    </p>
  )
}
