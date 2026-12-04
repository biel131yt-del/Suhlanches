import { readStoreSettings } from './_store-settings.js'

type Response = { status: (code: number) => Response; json: (data: unknown) => void; setHeader: (name: string, value: string) => void }

export default async function handler(_request: unknown, response: Response) {
  try {
    const settings = await readStoreSettings()
    const digits = (settings.phone || process.env.VITE_WHATSAPP_NUMBER || '5551999999999').replace(/\D/g, '')
    response.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120')
    response.status(200).json({ phone: digits })
  } catch (error) {
    console.error(error)
    response.status(200).json({ phone: (process.env.VITE_WHATSAPP_NUMBER || '5551999999999').replace(/\D/g, '') })
  }
}

