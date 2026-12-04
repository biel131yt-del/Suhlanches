import { readStoreSettings } from './_store-settings.js'

type Response = { status: (code: number) => Response; json: (data: unknown) => void; setHeader: (name: string, value: string) => void }

function normalizeWhatsAppPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 || digits.length === 11 ? `55${digits}` : digits
}

export default async function handler(_request: unknown, response: Response) {
  try {
    const settings = await readStoreSettings()
    const phone = normalizeWhatsAppPhone(settings.phone || process.env.VITE_WHATSAPP_NUMBER || '5551999999999')
    response.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120')
    response.status(200).json({ phone })
  } catch (error) {
    console.error(error)
    const phone = normalizeWhatsAppPhone(process.env.VITE_WHATSAPP_NUMBER || '5551999999999')
    response.status(200).json({ phone })
  }
}
