import { useEffect, useState } from 'react'

const lines = [
  '$ freedel --skills',
  '> PHP, JavaScript, React, Linux',
  '',
  '$ freedel --goal',
  '> Cloud Engineer & Cybersecurity Expert',
  '',
  '$ freedel --location',
  '> Abomey-Calavi, Benin',
]

export function AnimatedTerminal() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [displayed, setDisplayed] = useState<string[]>([])

  useEffect(() => {
    const currentLine = lines[lineIndex] ?? ''

    if (charIndex < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharIndex((value) => value + 1)
      }, 28)
      return () => window.clearTimeout(timer)
    }

    const advance = window.setTimeout(() => {
      setDisplayed((previous) => {
        const next = [...previous]
        next[lineIndex] = currentLine
        return next
      })

      if (lineIndex < lines.length - 1) {
        setLineIndex((value) => value + 1)
        setCharIndex(0)
        return
      }

      window.setTimeout(() => {
        setLineIndex(0)
        setCharIndex(0)
        setDisplayed([])
      }, 5200)
    }, 320)

    return () => window.clearTimeout(advance)
  }, [lineIndex, charIndex])

  const activeLine = lines[lineIndex] ?? ''
  const typingLine = activeLine.slice(0, charIndex)

  return (
    <pre>
      <code>
        {displayed.map((line, index) => (
          <span key={`done-${index}`} className="terminal-line">
            {line}
            {'\n'}
          </span>
        ))}
        {lineIndex < lines.length ? (
          <span className="terminal-line terminal-line-active">
            {typingLine}
            <span className="terminal-cursor" aria-hidden="true" />
          </span>
        ) : null}
      </code>
    </pre>
  )
}
