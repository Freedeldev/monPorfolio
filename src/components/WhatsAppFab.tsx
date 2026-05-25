import { motion } from 'motion/react'
import { FaIcon } from './FaIcon'
import { buildWhatsAppUrl } from '../utils/whatsapp'

type WhatsAppFabProps = {
  phone: string
  message?: string
}

export function WhatsAppFab({ phone, message }: WhatsAppFabProps) {
  const href = buildWhatsAppUrl(phone, message)

  if (!href) return null

  return (
    <motion.a
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Contacter Freedel sur WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
      <FaIcon name="whatsapp" brand className="whatsapp-icon" />
    </motion.a>
  )
}
