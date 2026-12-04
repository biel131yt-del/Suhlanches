import { neon } from '@neondatabase/serverless'

export type StoreSettings = {
  phone?: string
  deliveryFee?: string
  prepTime?: string
  delivery?: boolean
  pickup?: boolean
  notice?: string
  schedules?: Array<{ label: string; enabled: boolean; open: string; close: string }>
  storeOpen?: boolean
  freeLimit?: number
  complements?: unknown[]
  inactiveComplements?: string[]
  products?: unknown[]
  unavailable?: string[]
}

export async function readStoreSettings(): Promise<StoreSettings> {
  const sql = neon(process.env.DATABASE_URL || '')
  const rows = await sql`SELECT settings FROM public.store_settings WHERE id = 1`
  return (rows[0]?.settings as StoreSettings | undefined) ?? {}
}

export async function writeStoreSettings(settings: StoreSettings): Promise<void> {
  const sql = neon(process.env.DATABASE_URL || '')
  const serialized = JSON.stringify(settings)
  await sql`INSERT INTO public.store_settings (id, settings) VALUES (1, ${serialized}::jsonb)
    ON CONFLICT (id) DO UPDATE SET settings = public.store_settings.settings || EXCLUDED.settings, updated_at = now()`
}

