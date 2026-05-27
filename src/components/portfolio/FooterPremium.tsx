import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  MessageCircle,
} from 'lucide-react'
import { navItemId } from '../../utils/nav'

type FooterPremiumProps = {
  nav: { label: string; href: string }[]
  email: string
  headline: string
  socials: { label: string; url: string; icon: 'github' | 'linkedin' | 'whatsapp' }[]
  onNavigate: (id: string) => void
}

const socialIcons = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  whatsapp: MessageCircle,
}

export function FooterPremium({
  nav,
  email,
  headline,
  socials,
  onNavigate,
}: FooterPremiumProps) {
  return (
    <footer className="border-t border-zinc-950/10 py-8 dark:border-white/10">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <button
            className="flex items-center gap-3"
            type="button"
            onClick={() => onNavigate('home')}
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-950 text-sm font-black text-white dark:bg-white dark:text-zinc-950">
              FA
            </span>
            <span className="text-lg font-black text-zinc-950 dark:text-white">
              Freedel AVOCE
            </span>
          </button>
          <p className="mt-4 max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-400">
            {headline}
          </p>
          <p className="mt-6 text-xs font-bold uppercase text-zinc-500">
            © 2026 Freedel AVOCE
          </p>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase text-zinc-500">
            Navigation
          </h2>
          <div className="mt-4 grid gap-2">
            {nav.map((item) => (
              <button
                key={item.href}
                className="w-fit text-sm font-semibold text-zinc-700 transition hover:text-sky-600 dark:text-zinc-300 dark:hover:text-cyan-300"
                type="button"
                onClick={() => onNavigate(navItemId(item.href))}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase text-zinc-500">
            Liens
          </h2>
          <div className="mt-4 grid gap-3">
            <a
              className="footer-link"
              href={`mailto:${email}`}
            >
              Email
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {socials.map((social) => {
              const SocialIcon = socialIcons[social.icon]

              return (
                <a
                  key={social.label}
                  className="footer-link"
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  {social.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
