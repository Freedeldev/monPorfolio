import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  BriefcaseBusiness,
  Code2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  type LucideIcon,
} from 'lucide-react'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import { SectionHeader } from './SectionHeader'

type SocialLink = {
  label: string
  url: string
  icon: 'github' | 'linkedin' | 'whatsapp'
}

type ContactSectionProps = {
  contact: {
    email: string
    phone: string
    whatsapp: string
    whatsappMessage: string
    handle: string
    availability: string
  }
  displayName: string
  location: string
  socials: SocialLink[]
}

const socialIcons: Record<SocialLink['icon'], LucideIcon> = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  whatsapp: MessageCircle,
}

export function ContactSection({
  contact,
  displayName,
  location,
  socials,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')
  const whatsappUrl = buildWhatsAppUrl(contact.whatsapp, contact.whatsappMessage)

  const copyHandle = async () => {
    await navigator.clipboard.writeText(contact.handle)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const mailSubject = encodeURIComponent(subject || 'Contact depuis le portfolio')
    const body = encodeURIComponent(
      [`Nom: ${name}`, `Email: ${email}`, '', message, '', `Portfolio: ${displayName}`].join(
        '\n',
      ),
    )

    window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${body}`
    setStatus('Email préparé dans votre application de messagerie.')
  }

  return (
    <section id="contact" className="section-band pb-10">
      <SectionHeader
        eyebrow="Contact"
        title="Un projet, un stage ou une mission à discuter ?"
        description={contact.availability}
      />

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.aside
          className="glass-card p-5 sm:p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-sm font-black text-emerald-700 dark:text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            Available for freelance
          </span>

          <h3 className="mt-6 text-2xl font-black text-zinc-950 dark:text-white">
            Construisons quelque chose de sérieux.
          </h3>
          <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
            Je réponds aux demandes de sites web, refontes, intégrations, projets
            académiques, stages et opportunités junior liées au web, Linux, cloud ou
            cybersécurité.
          </p>

          <div className="mt-7 grid gap-3">
            <a className="contact-link" href={`mailto:${contact.email}`}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {contact.email}
            </a>
            <a className="contact-link" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {contact.phone}
            </a>
            <span className="contact-link">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {location}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {socials.map((social) => {
              const SocialIcon = socialIcons[social.icon]

              return (
                <a
                  key={social.label}
                  className="icon-button h-10 w-10"
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              )
            })}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {whatsappUrl ? (
              <a className="button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            ) : null}
            <button className="button-secondary" type="button" onClick={copyHandle}>
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copied ? 'Copié' : contact.handle}
            </button>
          </div>
        </motion.aside>

        <motion.form
          className="glass-card grid gap-4 p-5 sm:p-6"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field-label">
              Nom complet
              <input className="field-input" name="name" type="text" autoComplete="name" required />
            </label>
            <label className="field-label">
              Email
              <input className="field-input" name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="field-label">
            Sujet
            <input className="field-input" name="subject" type="text" required />
          </label>
          <label className="field-label">
            Message
            <textarea className="field-input min-h-40 resize-y" name="message" required />
          </label>
          <button className="button-primary w-full sm:w-fit" type="submit">
            <Send className="h-4 w-4" aria-hidden="true" />
            Envoyer le message
          </button>
          <p className="min-h-6 text-sm font-semibold text-emerald-600 dark:text-emerald-300" aria-live="polite">
            {status}
          </p>
        </motion.form>
      </div>
    </section>
  )
}
