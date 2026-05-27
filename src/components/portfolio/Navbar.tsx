import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItemId } from '../../utils/nav'

type NavItem = {
  label: string
  href: string
}

type NavbarProps = {
  items: NavItem[]
  activeId: string
  theme: 'dark' | 'light'
  onSelect: (id: string) => void
  onToggleTheme: () => void
}

export function Navbar({
  items,
  activeId,
  theme,
  onSelect,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSelect = (id: string) => {
    onSelect(id)
    setMenuOpen(false)
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-zinc-950/10 bg-white/78 backdrop-blur-xl dark:border-white/10 dark:bg-[#050507]/72"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          className="group flex items-center gap-3"
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="Retour à l'accueil"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-950/10 bg-zinc-950 text-sm font-black text-white shadow-lg shadow-sky-500/10 dark:border-white/10 dark:bg-white dark:text-zinc-950">
            FA
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-black text-zinc-950 dark:text-white">
              Freedel AVOCE
            </span>
            <span className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Web, Linux, Cloud
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const id = navItemId(item.href)
            const active = activeId === id

            return (
              <a
                key={item.href}
                href={`#${id}`}
                className={`nav-link ${active ? 'nav-link-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  handleSelect(id)
                }}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="icon-button"
            type="button"
            onClick={onToggleTheme}
            aria-label="Changer le thème"
            title="Changer le thème"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            className="icon-button md:hidden"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <motion.div
          className="mx-4 mb-4 grid gap-1 rounded-lg border border-zinc-950/10 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-zinc-950 md:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {items.map((item) => {
            const id = navItemId(item.href)

            return (
              <a
                key={item.href}
                href={`#${id}`}
                className={`nav-link justify-start ${activeId === id ? 'nav-link-active' : ''}`}
                onClick={(event) => {
                  event.preventDefault()
                  handleSelect(id)
                }}
              >
                {item.label}
              </a>
            )
          })}
        </motion.div>
      ) : null}
    </motion.header>
  )
}
