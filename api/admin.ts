import { createHmac, pbkdf2Sync, timingSafeEqual } from 'node:crypto'
import { readStoreSettings, writeStoreSettings, type StoreSettings } from './_store-settings.js'

type Request = { method?: string; query?: Record<string, string>; headers: Record<string, string | undefined>; body?: unknown }
type Response = { status: (code: number) => Response; json: (data: unknown) => void; setHeader: (name: string, value: string) => void }

const COOKIE = 'lanches_su_admin'
const maxAge = 60 * 60 * 8

function env(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`Configura��o ausente: ${name}`)
  return value
}

function sign(payload: string) {
  return createHmac('sha256', env('ADMIN_SESSION_SECRET')).update(payload).digest('base64url')
}

function createSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + maxAge })).toString('base64url')
  return `${payload}.${sign(payload)}`
}

function readSession(request: Request) {
  const raw = request.headers.cookie?.split(';').map((item) => item.trim()).find((item) => item.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1)
  if (!raw) return null
  const [payload, signature] = raw.split('.')
  if (!payload || !signature) return null
  const expected = sign(payload)
  const left = Buffer.from(signature)
  const right = Buffer.from(expected)
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null
  const session = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { email: string; exp: number }
  return session.exp > Date.now() / 1000 ? session : null
}

function cookie(value: string, age: number) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`
}

export default async function handler(request: Request, response: Response) {
  try {
    const action = request.query?.action

    if (action === 'settings' && (request.method === 'GET' || request.method === 'POST')) {
      const session = readSession(request)
      if (!session) {
        response.status(401).json({ error: 'Sess�o administrativa inv�lida.' })
        return
      }

      if (request.method === 'GET') {
        response.status(200).json(await readStoreSettings())
        return
      }

      const body = (typeof request.body === 'string' ? JSON.parse(request.body) : request.body) as StoreSettings | null
      if (!body || typeof body !== 'object' || Array.isArray(body) || JSON.stringify(body).length > 60000) {
        response.status(400).json({ error: 'Configura��es inv�lidas.' })
        return
      }
      await writeStoreSettings(body)
      response.status(200).json({ saved: true })
      return
    }

    if (action === 'session' && request.method === 'GET') {
      const session = readSession(request)
      response.status(200).json(session ? { authenticated: true, email: session.email } : { authenticated: false })
      return
    }

    if (action === 'login' && request.method === 'POST') {
      const body = (typeof request.body === 'string' ? JSON.parse(request.body) : request.body) as { email?: string; password?: string }
      const email = body.email?.trim().toLowerCase() || ''
      const password = body.password || ''
      const expectedEmail = env('ADMIN_EMAIL').trim().toLowerCase()
      const candidate = pbkdf2Sync(password, env('ADMIN_PASSWORD_SALT'), 210000, 32, 'sha256')
      const expected = Buffer.from(env('ADMIN_PASSWORD_HASH'), 'hex')
      const validPassword = candidate.length === expected.length && timingSafeEqual(candidate, expected)

      if (email !== expectedEmail || !validPassword) {
        response.status(401).json({ error: 'E-mail ou senha incorretos.' })
        return
      }

      response.setHeader('Set-Cookie', cookie(createSession(email), maxAge))
      response.status(200).json({ authenticated: true, email })
      return
    }

    if (action === 'logout' && request.method === 'POST') {
      response.setHeader('Set-Cookie', cookie('', 0))
      response.status(200).json({ authenticated: false })
      return
    }

    response.status(404).json({ error: 'A��o n�o encontrada.' })
  } catch (error) {
    console.error(error)
    response.status(500).json({ error: 'O painel ainda n�o est� configurado no servidor.' })
  }
}

