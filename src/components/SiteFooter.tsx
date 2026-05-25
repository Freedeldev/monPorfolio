import { FaIcon } from './FaIcon'
import { portfolio } from '../data/portfolio'
import { navItemId } from '../utils/nav'

type SiteFooterProps = {
  onNavigate: (id: string) => void
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="site-footer site-footer--full">
      <div className="site-footer-inner">
        <div className="footer-grid">
          <div>
            <button
              className="brand brand-button"
              type="button"
              onClick={() => onNavigate('home')}
            >
              <img src="/freedel-mark.svg" alt="" />
              <span>Freedel.</span>
            </button>
            <p>{portfolio.identity.headline}</p>
            <p>{portfolio.identity.location}</p>
          </div>

          <div>
            <h2>Navigation</h2>
            {portfolio.nav.map((item) => (
              <button
                key={item.href}
                className="footer-link"
                type="button"
                onClick={() => onNavigate(navItemId(item.href))}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <h2>Contact</h2>
            <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
            <a href={`tel:${portfolio.contact.phone.replace(/\s/g, '')}`}>
              {portfolio.contact.phone}
            </a>
            <p>{portfolio.contact.handle}</p>
          </div>

          <div>
            <h2>Réseaux</h2>
            {portfolio.socials.map((social) => (
              <a
                key={social.label}
                className="footer-social-link"
                href={social.url}
                target="_blank"
                rel="noreferrer"
              >
                <FaIcon name={social.icon} />
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {portfolio.identity.fullName} · Développeur web au Bénin</p>
        </div>
      </div>
    </footer>
  )
}
