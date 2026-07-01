export const WHATSAPP_NUMBER = "918160034559"
export const PHONE_NUMBER = "+918160034559"
export const DISPLAY_PHONE = "+91 81600 34559"
export const EMAIL = "info@nprealty.com"
export const ADDRESS = "NP Realty, Bharuch, Gujarat, India"

export function waLink(msg = "") {
  const text = msg ? `?text=${encodeURIComponent(msg)}` : ""
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`
}

export function formatPrice(price) {
  return `₹${price}`
}
