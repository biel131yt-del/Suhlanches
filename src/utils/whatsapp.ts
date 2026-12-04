import type { CartItem } from '../contexts/CartContext'

export type CheckoutDetails = {
  fulfillment: 'entrega' | 'retirada'
  payment: 'Pix' | 'Dinheiro' | 'Cart�o'
  customerName?: string
  address?: string
}

export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || ''
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function buildWhatsAppMessage(items: CartItem[], details: CheckoutDetails) {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const lines = ['*NOVO PEDIDO - LANCHES DA SU*', '']
  items.forEach((item, index) => {
    lines.push(`*${index + 1}. ${item.quantity}x ${item.name}*`)
    lines.push(`Valor unit�rio: ${money.format(item.unitPrice)}`)
    if (item.freeOptions?.length) lines.push(`3 gr�tis: ${item.freeOptions.join(', ')}`)
    if (item.paidExtras?.length) lines.push(`Adicionais: ${item.paidExtras.map((extra) => `${extra.name} (+${money.format(extra.price)})`).join(', ')}`)
    if (item.notes?.trim()) lines.push(`Observa��o: ${item.notes.trim()}`)
    lines.push(`Subtotal: ${money.format(item.unitPrice * item.quantity)}`, '')
  })
  lines.push(`*TOTAL: ${money.format(total)}*`)
  lines.push(`Tipo: ${details.fulfillment === 'entrega' ? 'Entrega' : 'Retirada no local'}`)
  lines.push(`Pagamento: ${details.payment}`)
  if (details.customerName?.trim()) lines.push(`Nome: ${details.customerName.trim()}`)
  if (details.fulfillment === 'entrega' && details.address?.trim()) lines.push(`Endere�o: ${details.address.trim()}`)
  lines.push('', 'Aguardo a confirma��o do pedido.')
  return lines.join('\n')
}

export function buildWhatsAppUrl(items: CartItem[], details: CheckoutDetails, phone = WHATSAPP_NUMBER) {
  const digits = phone.replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(buildWhatsAppMessage(items, details))}` : ''
}

