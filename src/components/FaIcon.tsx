import type { IconName } from '../data/portfolio'

export type FaIconName =
  | IconName
  | 'arrow-right'
  | 'arrow-up'
  | 'bars'
  | 'check'
  | 'copy'
  | 'envelope'
  | 'external-link'
  | 'code-branch'
  | 'moon'
  | 'paper-plane'
  | 'phone'
  | 'sun'
  | 'xmark'
  | 'github'
  | 'linkedin'
  | 'whatsapp'

const solidMap: Record<string, string> = {
  award: 'fa-award',
  book: 'fa-book',
  briefcase: 'fa-briefcase',
  calendar: 'fa-calendar-days',
  cloud: 'fa-cloud',
  code: 'fa-code',
  database: 'fa-database',
  globe: 'fa-globe',
  graduation: 'fa-graduation-cap',
  map: 'fa-location-dot',
  rocket: 'fa-rocket',
  shield: 'fa-shield-halved',
  terminal: 'fa-terminal',
  wallet: 'fa-wallet',
  'arrow-right': 'fa-arrow-right',
  'arrow-up': 'fa-arrow-up',
  bars: 'fa-bars',
  check: 'fa-check',
  copy: 'fa-copy',
  envelope: 'fa-envelope',
  'external-link': 'fa-arrow-up-right-from-square',
  'code-branch': 'fa-code-branch',
  moon: 'fa-moon',
  'paper-plane': 'fa-paper-plane',
  phone: 'fa-phone',
  sun: 'fa-sun',
  xmark: 'fa-xmark',
}

const brandMap: Record<string, string> = {
  github: 'fa-github',
  linkedin: 'fa-linkedin-in',
  whatsapp: 'fa-whatsapp',
}

type FaIconProps = {
  name: FaIconName
  className?: string
  brand?: boolean
}

export function FaIcon({ name, className = '', brand }: FaIconProps) {
  const isBrand = brand ?? name in brandMap
  const iconClass = isBrand ? brandMap[name] : solidMap[name]

  if (!iconClass) return null

  return (
    <i
      className={`${isBrand ? 'fa-brands' : 'fa-solid'} ${iconClass} fa-icon ${className}`.trim()}
      aria-hidden="true"
    />
  )
}

export function Icon({
  name,
  className,
}: {
  name: IconName
  className?: string
}) {
  return <FaIcon name={name} className={className} />
}
