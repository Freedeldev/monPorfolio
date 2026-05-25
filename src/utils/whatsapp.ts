export function buildWhatsAppUrl(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return null

  const base = `https://wa.me/${digits}`
  if (!message?.trim()) return base

  return `${base}?text=${encodeURIComponent(message.trim())}`
}
