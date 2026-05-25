import { FaIcon } from './FaIcon'
import { navItemId } from '../utils/nav'

export type NavItem = {
  label: string
  href: string
}

type SectionNavProps = {
  items: NavItem[]
  activeId: string
  onSelect: (id: string) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function SectionNav({
  items,
  activeId,
  onSelect,
  theme,
  onToggleTheme,
}: SectionNavProps) {
  return (
    <nav className="section-tabs" aria-label="Navigation principale">
      <div className="section-tabs-list">
        {items.map((item) => {
          const id = navItemId(item.href)
          return (
            <a
              key={item.href}
              href={`#${id}`}
              className={`section-tab ${activeId === id ? 'is-active' : ''}`}
              aria-current={activeId === id ? 'true' : undefined}
              onClick={(event) => {
                event.preventDefault()
                onSelect(id)
              }}
            >
              {item.label}
            </a>
          )
        })}
      </div>
      <button
        className="section-tabs-theme"
        type="button"
        onClick={onToggleTheme}
        aria-label="Changer le thème"
      >
        <FaIcon name={theme === 'dark' ? 'sun' : 'moon'} />
      </button>
    </nav>
  )
}
