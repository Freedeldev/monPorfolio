import { FaIcon } from './FaIcon'
import { portfolio } from '../data/portfolio'
import { buildWhatsAppUrl } from '../utils/whatsapp'

type ProfileSidebarProps = {
  onNavigate?: (sectionId: string) => void
}

export function ProfileSidebar({ onNavigate }: ProfileSidebarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    portfolio.contact.whatsapp,
    portfolio.contact.whatsappMessage,
  )

  return (
    <div className="profile-sidebar">
      <div className="profile-sidebar-photo">
        <img src="/freedel-mark.svg" alt="" />
      </div>
      <h3>{portfolio.identity.displayName}</h3>
      <p className="profile-sidebar-role">{portfolio.identity.role}</p>

      <div className="profile-sidebar-box">
        <div className="profile-sidebar-row">
          <FaIcon name="phone" />
          <div>
            <span>Téléphone</span>
            <a href={`tel:${portfolio.contact.phone.replace(/\s/g, '')}`}>
              {portfolio.contact.phone}
            </a>
          </div>
        </div>
        <div className="profile-sidebar-row">
          <FaIcon name="envelope" />
          <div>
            <span>Email</span>
            <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
          </div>
        </div>
        <div className="profile-sidebar-row">
          <FaIcon name="map" />
          <div>
            <span>Localisation</span>
            <strong>{portfolio.identity.location}</strong>
          </div>
        </div>
      </div>

      <div className="profile-socials" aria-label="Réseaux sociaux">
        {portfolio.socials.map((social) => (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={social.label}
          >
            <FaIcon name={social.icon} brand />
          </a>
        ))}
      </div>

      {whatsappUrl ? (
        <a
          className="primary-button profile-sidebar-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <FaIcon name="whatsapp" brand />
          Discuter sur WhatsApp
        </a>
      ) : null}
      <button
        className="secondary-button profile-sidebar-secondary"
        type="button"
        onClick={() => onNavigate?.('contact')}
      >
        <FaIcon name="envelope" />
        Formulaire de contact
      </button>
    </div>
  )
}
