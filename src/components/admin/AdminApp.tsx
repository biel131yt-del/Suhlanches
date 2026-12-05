import { Clock3, Eye, EyeOff, Home, Image as ImageIcon, LogOut, Megaphone, MessageCircle, Minus, Package, Plus, Save, Search, ShoppingBag, SlidersHorizontal, Trash2, Truck, Upload, X } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { acaiOptions, menuProducts } from '../../data/menu'

type Session = { authenticated: boolean; email?: string }

const sections = [
  { icon: Home, label: 'Visão Geral' },
  { icon: Package, label: 'Produtos & Cardápio' },
  { icon: SlidersHorizontal, label: 'Complementos & Regras' },
  { icon: MessageCircle, label: 'WhatsApp & Loja' },
]

export function AdminApp() {
  const [session, setSession] = useState<Session | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(window.location.pathname.includes('/complementos') ? 'Complementos & Regras' : window.location.pathname.includes('/cardapio') ? 'Produtos & Cardápio' : 'Visão Geral')
  const [overviewProductId, setOverviewProductId] = useState<string | null>(null)
  const [storeOpen, setStoreOpen] = useState(true)
  const [unavailable, setUnavailable] = useState<string[]>(['x-salada'])
  const [freeLimit, setFreeLimit] = useState<number>(acaiOptions.freeChoices)
  const [complementSearch, setComplementSearch] = useState('')
  const [inactiveComplements, setInactiveComplements] = useState<string[]>([])

  useEffect(() => {
    if (window.location.pathname.includes('/loja')) setActive('WhatsApp & Loja')
  }, [])

  useEffect(() => {
    if (active === 'WhatsApp & Loja' && session?.authenticated) window.history.replaceState({}, '', '/admin/loja')
  }, [active, session?.authenticated])

  useEffect(() => {
    fetch('/api/admin?action=session', { credentials: 'include' })
      .then((response) => response.json())
      .then(setSession)
      .catch(() => setSession({ authenticated: false }))
  }, [])

  useEffect(() => {
    if (!session?.authenticated) return
    fetch('/api/admin?action=settings', { credentials: 'include' }).then((response) => response.ok ? response.json() : null).then((settings) => {
      if (typeof settings?.storeOpen === 'boolean') setStoreOpen(settings.storeOpen)
      if (Array.isArray(settings?.unavailable)) setUnavailable(settings.unavailable)
    }).catch(() => {})
  }, [session?.authenticated])

  async function signIn(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/admin?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Não foi possível entrar.')
      setSession(data)
      window.history.replaceState({}, '', '/admin/dashboard')
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Não foi possível entrar.')
    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    await fetch('/api/admin?action=logout', { method: 'POST', credentials: 'include' })
    setSession({ authenticated: false })
    setPassword('')
  }

  function editOverviewProduct(productId: string) {
    setOverviewProductId(productId)
    setActive('Produtos & Cardápio')
    window.history.replaceState({}, '', `/admin/cardapio/${productId}`)
  }

  if (!session) return <div className="grid min-h-screen place-items-center bg-[#180d1c] text-white">Carregando painel...</div>

  if (!session.authenticated) {
    return (
      <main className="admin-login-bg grid min-h-screen place-items-center px-4 py-10">
        <section className="w-full max-w-[31rem] overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#f7f4f1]/95 shadow-2xl backdrop-blur-xl">
          <header className="bg-gradient-to-br from-[#35104e] to-[#63206f] px-6 py-8 text-center text-white">
            <img src="/images/brand-logo-256.jpg" alt="Logo Lanches da Su" className="mx-auto mb-3 size-20 rounded-2xl border-2 border-white/25 object-cover shadow-lg" />
            <h1 className="text-2xl font-black">Açaí &amp; Lanches da Su</h1>
            <p className="mt-1 text-sm font-medium text-white/80">Painel Administrativo</p>
          </header>
          <form onSubmit={signIn} className="space-y-4 px-6 py-7 sm:px-9">
            <label className="block text-sm font-bold text-stone-700">E-mail
              <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="mt-1.5 min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 text-base text-stone-900 outline-none transition focus:border-purple-700 focus:ring-4 focus:ring-purple-100" />
            </label>
            <label className="block text-sm font-bold text-stone-700">Senha
              <span className="relative mt-1.5 block">
                <input type={showPassword ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Digite sua senha" className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 pr-12 text-base text-stone-900 outline-none transition focus:border-purple-700 focus:ring-4 focus:ring-purple-100" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-stone-500">
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </span>
            </label>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
            <button disabled={loading} className="min-h-12 w-full rounded-xl bg-[#5b1b69] px-5 font-extrabold text-white shadow-lg transition hover:bg-[#461250] disabled:opacity-60">
              {loading ? 'Entrando...' : 'Entrar no painel'}
            </button>
            <p className="text-center text-xs text-stone-500">Acesso restrito à administração da empresa</p>
          </form>
        </section>
      </main>
    )
  }

  return (
    <div className="admin-dashboard min-h-screen text-stone-950 md:pl-[17rem]">
      <aside className="border-purple-900 bg-[#33053d] text-white md:fixed md:inset-y-0 md:left-0 md:z-50 md:w-[17rem] md:border-r">
        <div className="flex items-center justify-between gap-3 border-b border-white/15 px-4 py-4 md:block md:px-5 md:py-7 md:text-center">
          <a href="/" className="flex items-center gap-3 md:block">
            <img src="/images/brand-logo-256.jpg" alt="Logo Lanches da Su" className="size-12 rounded-xl object-cover md:mx-auto md:mb-3 md:size-20 md:rounded-2xl" />
            <span className="text-lg font-black md:text-xl">Açaí &amp; Lanches da Su<small className="block text-xs font-medium text-white/75 md:text-sm">Painel Administrativo</small></span>
          </a>
          <button onClick={signOut} className="grid size-11 place-items-center rounded-xl border border-white/15 md:hidden" aria-label="Sair"><LogOut className="size-5" /></button>
        </div>
        <nav className="flex gap-2 overflow-x-auto p-3 md:block md:space-y-2 md:p-3">
          {sections.map(({ icon: Icon, label }) => <button key={label} onClick={() => { setActive(label); window.history.replaceState({}, '', label === 'Complementos & Regras' ? '/admin/complementos' : label === 'Produtos & Cardápio' ? '/admin/cardapio' : '/admin/dashboard') }} className={`flex min-h-12 shrink-0 items-center gap-3 rounded-xl px-4 text-sm font-bold transition md:w-full md:text-left ${active === label ? 'bg-white/18 text-white shadow-inner' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}><Icon className="size-5" />{label}</button>)}
        </nav>
        <button onClick={signOut} className="absolute bottom-0 left-0 hidden min-h-16 w-full items-center gap-3 border-t border-white/15 px-6 font-bold text-white/85 hover:bg-white/10 md:flex"><LogOut className="size-5" /> Sair</button>
      </aside>

      <main className="min-h-screen px-3 py-4 sm:px-5 md:px-8 md:py-6">
        {active === 'Visão Geral' ? (
          <DashboardOverview storeOpen={storeOpen} setStoreOpen={setStoreOpen} unavailable={unavailable} setUnavailable={setUnavailable} onEditProduct={editOverviewProduct} />
        ) : active === 'Complementos & Regras' ? (
          <ComplementsManager freeLimit={freeLimit} setFreeLimit={setFreeLimit} search={complementSearch} setSearch={setComplementSearch} inactive={inactiveComplements} setInactive={setInactiveComplements} />
        ) : active === 'Produtos & Cardápio' ? (
          <ProductsManager initialSelectedId={overviewProductId} onEditorClose={() => setOverviewProductId(null)} />
        ) : active === 'WhatsApp & Loja' ? (
          <WhatsAppManager storeOpen={storeOpen} setStoreOpen={setStoreOpen} />
        ) : <SectionPlaceholder title={active} />}
        <footer className="mt-8 rounded-t-2xl bg-white/90 px-4 py-4 text-center text-xs font-semibold text-stone-600 shadow-sm">Segurança e Gestão por <span className="font-black text-[#4d145a]">GA DEV SYSTEM</span></footer>
      </main>
    </div>
  )
}

type DashboardProps = {
  storeOpen: boolean
  setStoreOpen: (value: boolean) => void
  unavailable: string[]
  setUnavailable: (value: string[]) => void
  onEditProduct: (productId: string) => void
}

function DashboardOverview({ storeOpen, setStoreOpen, unavailable, setUnavailable, onEditProduct }: DashboardProps) {
  const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const toggleProduct = (id: string) => {
    const next = unavailable.includes(id) ? unavailable.filter((item) => item !== id) : [...unavailable, id]
    setUnavailable(next)
    void fetch('/api/admin?action=settings', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ unavailable: next }) })
  }
  const toggleStore = () => {
    const next = !storeOpen
    setStoreOpen(next)
    void fetch('/api/admin?action=settings', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ storeOpen: next }) })
  }

  return <>
    <section className="flex flex-col gap-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <button onClick={toggleStore} className="flex min-h-11 items-center gap-3 text-left font-bold">
        <span className={`relative h-8 w-14 rounded-full transition ${storeOpen ? 'bg-emerald-500' : 'bg-stone-400'}`}><span className={`absolute top-1 size-6 rounded-full bg-white shadow transition ${storeOpen ? 'left-7' : 'left-1'}`} /></span>
        <span>{storeOpen ? 'Loja Aberta no Catálogo' : 'Loja Fechada no Catálogo'} <i className={`ml-1 inline-block size-2.5 rounded-full ${storeOpen ? 'bg-emerald-500' : 'bg-red-500'}`} /></span>
      </button>
      <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-extrabold text-white shadow-md transition hover:bg-emerald-500"><Plus className="size-5" /> Novo Produto</button>
    </section>

    <section className="mt-5 grid gap-4 sm:grid-cols-3">
      <Stat label="Produtos Ativos" value={String(menuProducts.length - unavailable.length)} />
      <Stat label="Itens Indisponíveis" value={String(unavailable.length)} />
      <Stat label="Complementos Grátis" value={`${acaiOptions.freeChoices} por Açaí`} />
    </section>

    <section className="mt-7">
      <h1 className="mb-4 text-2xl font-black">Gerenciar Cardápio</h1>
      <div className="grid gap-4 xl:grid-cols-2">
        {menuProducts.map((product) => {
          const isAvailable = !unavailable.includes(product.id)
          return <article key={product.id} className="grid min-h-44 overflow-hidden rounded-2xl bg-white shadow-md sm:grid-cols-[46%_1fr]">
            <div className="relative min-h-44 bg-gradient-to-br from-purple-950 to-amber-900">
              <img src={product.image} alt={product.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.src = product.category === 'acai' ? '/images/hero-desktop-1.jpg' : '/images/hero-poster.jpg' }} />
            </div>
            <div className="flex flex-col p-4">
              <h2 className="text-lg font-black">{product.name}</h2>
              <p className="text-sm font-semibold text-stone-600">{money(product.price)}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <button onClick={() => toggleProduct(product.id)} className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-extrabold text-white ${isAvailable ? 'bg-emerald-600' : 'bg-red-600'}`}><span className="size-3 rounded-full bg-white" />{isAvailable ? 'Disponível' : 'Indisponível'}</button>
                <button type="button" onClick={() => onEditProduct(product.id)} aria-label={`Editar ${product.name}`} className="min-h-11 rounded-xl border border-stone-300 bg-stone-100 px-5 font-bold hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">Editar</button>
              </div>
            </div>
          </article>
        })}
      </div>
    </section>
  </>
}

function Stat({ label, value }: { label: string; value: string }) {
  return <article className="rounded-2xl bg-white/95 p-5 shadow-md"><p className="font-semibold text-stone-600">{label}</p><p className="mt-1 text-3xl font-black">{value}</p></article>
}

type ComplementManagerProps = {
  freeLimit: number
  setFreeLimit: (value: number) => void
  search: string
  setSearch: (value: string) => void
  inactive: string[]
  setInactive: (value: string[]) => void
}

type AdminComplement = { id: string; name: string; type: 'free' | 'paid'; price: number }

function ComplementsManager({ freeLimit, setFreeLimit, search, setSearch, inactive, setInactive }: ComplementManagerProps) {
  const freeItems = [...acaiOptions.fruits, ...acaiOptions.creams, ...acaiOptions.complements].map((name) => ({ name, type: 'Grátis' as const, price: 0 }))
  const paidItems = [
    { name: 'Complemento extra do açaí', type: 'Pago' as const, price: acaiOptions.extraPrice },
    { name: 'Bife', type: 'Pago' as const, price: 7.5 },
    { name: 'Bacon', type: 'Pago' as const, price: 8 },
  ]
  const [items, setItems] = useState<AdminComplement[]>(() => [...freeItems, ...paidItems].map((item, index) => ({ id: `complement-${index}`, name: item.name, type: item.type === 'Pago' ? 'paid' : 'free', price: item.price })))
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({})
  const [saveNotice, setSaveNotice] = useState('')
  useEffect(() => {
    fetch('/api/admin?action=settings', { credentials: 'include' }).then((response) => response.ok ? response.json() : null).then((settings) => {
      if (Array.isArray(settings?.complements)) setItems(settings.complements)
      if (typeof settings?.freeLimit === 'number') setFreeLimit(settings.freeLimit)
      if (Array.isArray(settings?.inactiveComplements)) setInactive(settings.inactiveComplements)
    }).catch(() => {})
  }, [])
  const filtered = items.filter((item) => item.name.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')))
  const toggle = (name: string) => setInactive(inactive.includes(name) ? inactive.filter((item) => item !== name) : [...inactive, name])
  const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const updateItem = (id: string, values: Partial<AdminComplement>) => setItems((current) => current.map((item) => item.id === id ? { ...item, ...values } : item))
  const addItem = () => setItems((current) => [...current, { id: `complement-${Date.now()}`, name: 'Novo complemento', type: 'free', price: 0 }])
  const saveComplements = async () => {
    setSaveNotice('')
    try {
      const response = await fetch('/api/admin?action=settings', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ complements: items, freeLimit, inactiveComplements: inactive }) })
      if (!response.ok) throw new Error('Não foi possível salvar os complementos.')
      setSaveNotice('Complementos salvos.')
    } catch { setSaveNotice('Falha ao salvar. Verifique a conexão e tente novamente.') }
  }
  const changePrice = (id: string, raw: string) => {
    setPriceDrafts((current) => ({ ...current, [id]: raw }))
    if (raw === '') return
    const parsed = Number(raw)
    if (Number.isFinite(parsed)) updateItem(id, { price: Math.max(0, parsed) })
  }
  const finishPrice = (item: AdminComplement) => {
    const draft = priceDrafts[item.id]
    if (draft === undefined) return
    const parsed = draft.trim() === '' ? 0 : Number(draft)
    const price = Number.isFinite(parsed) ? Math.max(0, parsed) : 0
    updateItem(item.id, { price })
    setPriceDrafts((current) => ({ ...current, [item.id]: String(price) }))
  }

  return <>
    <section className="mb-4 flex flex-col gap-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <button onClick={() => setStoreOpenVisual()} className="flex min-h-11 items-center gap-3 text-left font-bold">
        <span className="relative h-8 w-14 rounded-full bg-emerald-500"><span className="absolute left-7 top-1 size-6 rounded-full bg-white shadow" /></span>
        <span>Loja Aberta <i className="ml-1 inline-block size-2.5 rounded-full bg-emerald-500" /></span>
      </button>
      <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-extrabold text-white shadow-md hover:bg-emerald-500"><Plus className="size-5" /> Novo Produto</button>
    </section>

    <h1 className="mb-4 text-2xl font-black">Gerenciar Complementos e Regras</h1>
    <div className="grid gap-5 lg:grid-cols-[20rem_1fr]">
      <div className="space-y-4">
        <section className="rounded-2xl bg-white/95 p-5 text-center shadow-md">
          <h2 className="text-lg font-black">Regra de Complementos Grátis</h2>
          <p className="my-4 text-6xl font-black">{freeLimit}</p>
          <div className="flex justify-center gap-3">
            <button onClick={() => setFreeLimit(Math.max(0, freeLimit - 1))} className="grid size-11 place-items-center rounded-xl border border-stone-300 bg-stone-100 hover:bg-stone-200" aria-label="Diminuir complementos grátis"><Minus className="size-5" /></button>
            <button onClick={() => setFreeLimit(Math.min(10, freeLimit + 1))} className="grid size-11 place-items-center rounded-xl border border-stone-300 bg-stone-100 hover:bg-stone-200" aria-label="Aumentar complementos grátis"><Plus className="size-5" /></button>
          </div>
          <p className="mt-4 text-sm font-semibold text-stone-600">Complementos grátis inclusos por Açaí</p>
        </section>
        <label className="block rounded-2xl bg-white/95 p-4 font-bold shadow-md">Texto informativo no site
          <textarea defaultValue={`Escolha até ${freeLimit} acompanhamentos sem custo adicional.`} className="mt-2 min-h-24 w-full resize-y rounded-xl border border-stone-300 bg-white p-3 text-sm font-medium outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100" />
        </label>
      </div>

      <section>
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-black">Listagem de Complementos</h2>
          <label className="relative block sm:w-64"><span className="sr-only">Buscar complemento</span><Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar complemento" className="min-h-11 w-full rounded-xl border border-white/50 bg-white/95 pl-10 pr-3 text-sm outline-none focus:ring-4 focus:ring-purple-100" /></label>
        </div>
        <div className="space-y-3">
          {filtered.map((item) => {
            const enabled = !inactive.includes(item.name)
            return <article key={item.id} className="grid gap-3 rounded-2xl bg-white/95 p-4 shadow-md lg:grid-cols-[minmax(12rem,1fr)_11rem_10rem_7rem] lg:items-center">
              <label className="min-w-0 text-xs font-bold text-stone-500">Nome do complemento<input value={item.name} onChange={(event) => updateItem(item.id, { name: event.target.value })} className="mt-1 min-h-10 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-extrabold text-stone-900 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100" /></label>
              <div><p className="mb-1 text-xs font-bold text-stone-500">Tipo</p><button onClick={() => { const nextType = item.type === 'free' ? 'paid' : 'free'; const nextPrice = nextType === 'paid' ? 3 : 0; updateItem(item.id, { type: nextType, price: nextPrice }); setPriceDrafts((current) => ({ ...current, [item.id]: String(nextPrice) })) }} className={`min-h-10 w-full rounded-xl px-3 text-sm font-extrabold text-white transition ${item.type === 'free' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-purple-700 hover:bg-purple-600'}`}>{item.type === 'free' ? 'Grátis' : 'Pago'} · trocar</button></div>
              <label className="text-xs font-bold text-stone-500">Valor {item.type === 'paid' && <span className="text-purple-700">({money(item.price)})</span>}<input type="number" min="0" step="0.5" disabled={item.type === 'free'} value={priceDrafts[item.id] ?? String(item.price)} onChange={(event) => changePrice(item.id, event.target.value)} onBlur={() => finishPrice(item)} className="mt-1 min-h-10 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-bold text-stone-900 outline-none disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400" /></label>
              <button onClick={() => toggle(item.name)} className={`mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-3 text-xs font-extrabold text-white lg:mt-4 ${enabled ? 'bg-emerald-600' : 'bg-red-600'}`}><span className="size-3 rounded-full bg-white" />{enabled ? 'Ativo' : 'Inativo'}</button>
            </article>
          })}
        </div>
        <button onClick={addItem} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-extrabold text-white shadow-md hover:bg-emerald-500"><Plus className="size-5" /> Adicionar Novo Complemento</button>
        {saveNotice && <p role="status" className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">{saveNotice}</p>}
        <button onClick={saveComplements} className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-800 px-5 font-extrabold text-white shadow-md hover:bg-purple-700"><Save className="size-5" /> Salvar complementos e regras</button>
      </section>
    </div>
  </>
}

function setStoreOpenVisual() {
  // A persistência será conectada ao banco junto com os demais controles do painel.
}

type AdminProduct = { id: string; name: string; price: number; image: string; description: string; category: 'Açaí' | 'Lanches' | 'Bebidas' | 'Adicionais'; available: boolean }

const initialAdminProducts: AdminProduct[] = [
  ...menuProducts.map((item) => ({ id: item.id, name: item.name, price: item.price, image: item.image, description: item.description, category: item.category === 'acai' ? 'Açaí' as const : 'Lanches' as const, available: true })),
  { id: 'coca-350', name: 'Coca-Cola 350ml', price: 6.5, image: '', description: 'Refrigerante clássico, gelado e perfeito para acompanhar seu pedido.', category: 'Bebidas', available: true },
  { id: 'guarana-350', name: 'Guaraná Antarctica 350ml', price: 6.5, image: '', description: 'Guaraná gelado em lata de 350ml.', category: 'Bebidas', available: true },
  { id: 'suco-laranja', name: 'Suco de Laranja 300ml', price: 9, image: '', description: 'Suco de laranja refrescante.', category: 'Bebidas', available: false },
  { id: 'agua-gas', name: 'Água com Gás', price: 3.5, image: '', description: 'Água mineral com gás.', category: 'Bebidas', available: true },
]

function ProductsManager({ initialSelectedId = null, onEditorClose }: { initialSelectedId?: string | null; onEditorClose?: () => void }) {
  const [products, setProducts] = useState<AdminProduct[]>(initialAdminProducts)
  const [category, setCategory] = useState('Todos')
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId)
  const selected = products.find((product) => product.id === selectedId)
  const visible = category === 'Todos' ? products : products.filter((product) => product.category === category)
  const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const update = (id: string, values: Partial<AdminProduct>) => setProducts((current) => current.map((product) => product.id === id ? { ...product, ...values } : product))
  useEffect(() => {
    fetch('/api/admin?action=settings', { credentials: 'include' }).then((response) => response.ok ? response.json() : null).then((settings) => {
      if (Array.isArray(settings?.products)) setProducts(settings.products)
    }).catch(() => {})
  }, [])
  const persistProducts = async (next: AdminProduct[]) => {
    setProducts(next)
    const response = await fetch('/api/admin?action=settings', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ products: next }) })
    if (!response.ok) throw new Error('Não foi possível salvar o cardápio.')
  }
  const saveProduct = async (id: string, values: Partial<AdminProduct> = {}) => {
    await persistProducts(products.map((product) => product.id === id ? { ...product, ...values } : product))
  }
  const remove = async (id: string) => {
    try {
      await persistProducts(products.filter((product) => product.id !== id))
      setSelectedId(null)
    } catch { window.alert('Não foi possível remover o produto. Tente novamente.') }
  }
  const addProduct = () => {
    const newProduct: AdminProduct = { id: `novo-${Date.now()}`, name: 'Novo Produto', price: 0, image: '', description: '', category: category === 'Todos' ? 'Lanches' : category as AdminProduct['category'], available: true }
    const next = [newProduct, ...products]
    setProducts(next)
    setSelectedId(newProduct.id)
  }

  return <>
    <section className="mb-4 flex flex-col gap-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-h-11 items-center gap-3 font-bold"><span className="relative h-8 w-14 rounded-full bg-emerald-500"><span className="absolute left-7 top-1 size-6 rounded-full bg-white shadow" /></span>Loja Aberta</div>
      <button onClick={addProduct} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-extrabold text-white shadow-md hover:bg-emerald-500"><Plus className="size-5" /> Novo Produto</button>
    </section>
    <h1 className="text-2xl font-black">Gerenciar Cardápio</h1>
    <div className="mt-2 flex gap-1 overflow-x-auto border-b border-stone-400/50">
      {['Todos', 'Açaí', 'Lanches', 'Bebidas', 'Adicionais'].map((tab) => <button key={tab} onClick={() => setCategory(tab)} className={`min-h-11 shrink-0 border-b-2 px-4 font-bold transition ${category === tab ? 'border-[#4d145a] text-[#4d145a]' : 'border-transparent text-stone-700 hover:border-stone-400'}`}>{tab}</button>)}
    </div>

    <div className="mt-4">
      {selected ? <ProductEditor product={selected} update={update} save={saveProduct} remove={remove} close={() => { setSelectedId(null); onEditorClose?.(); window.history.replaceState({}, '', '/admin/cardapio') }} /> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((product) => <article key={product.id} className="overflow-hidden rounded-2xl bg-white/95 shadow-md">
          <div className="relative aspect-[4/3] bg-gradient-to-br from-stone-100 to-stone-200">
            {product.image ? <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.src = product.category === 'Açaí' ? '/images/hero-desktop-1.jpg' : '/images/hero-poster.jpg' }} /> : <div className="grid h-full place-items-center text-5xl">{product.category === 'Bebidas' ? '🥤' : '🍔'}</div>}
          </div>
          <div className="space-y-2 p-4"><h2 className="text-lg font-black">{product.name}</h2><p className="font-semibold">Preço: {money(product.price)}</p>
            <div className="flex items-center justify-between"><span className="font-semibold">Disponível</span><button onClick={() => { const next = products.map((item) => item.id === product.id ? { ...item, available: !item.available } : item); void persistProducts(next).catch(() => window.alert('Não foi possível salvar a disponibilidade.')) }} className={`relative h-7 w-13 rounded-full transition ${product.available ? 'bg-emerald-600' : 'bg-red-600'}`} aria-label="Alterar disponibilidade"><span className={`absolute top-1 size-5 rounded-full bg-white shadow transition ${product.available ? 'left-7' : 'left-1'}`} /></button></div>
            <button onClick={() => { setSelectedId(product.id); window.history.replaceState({}, '', `/admin/cardapio/${product.category.toLocaleLowerCase('pt-BR')}/${product.id}`) }} className="min-h-10 w-full rounded-xl border border-stone-300 bg-stone-100 font-bold hover:bg-stone-200">Editar</button>
          </div>
        </article>)}
        <button onClick={addProduct} className="grid min-h-64 place-items-center rounded-2xl border-2 border-dashed border-stone-300 bg-white/85 p-6 text-center shadow-sm hover:border-emerald-600"><span><span className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Plus className="size-8" /></span><b>Novo Produto</b></span></button>
      </div>}
    </div>
  </>
}

function ProductEditor({ product, update, save, remove, close }: { product: AdminProduct; update: (id: string, values: Partial<AdminProduct>) => void; save: (id: string, values?: Partial<AdminProduct>) => Promise<void>; remove: (id: string) => void; close: () => void }) {
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [imagePreview, setImagePreview] = useState(product.image)
  const [imageName, setImageName] = useState('')
  const [imageError, setImageError] = useState('')
  const sizes = product.category === 'Bebidas' ? ['350ml', '600ml', '2L'] : product.category === 'Açaí' ? ['300ml', '400ml', '500ml', '700ml'] : ['Padrão', 'Duplo']
  const [selectedSizes, setSelectedSizes] = useState<string[]>([sizes[0]])

  function uploadImage(file?: File) {
    if (!file) return
    if (!file.type.startsWith('image/')) { setImageError('Selecione um arquivo de imagem válido.'); return }
    if (file.size > 8 * 1024 * 1024) { setImageError('A imagem deve ter no máximo 8 MB.'); return }
    setImageError('')
    setImageName(file.name)
    const reader = new FileReader()
    reader.onload = () => setImagePreview(String(reader.result))
    reader.onerror = () => setImageError('Não foi possível abrir esta imagem.')
    reader.readAsDataURL(file)
  }

  async function saveProduct() {
    setSaved(false)
    setSaveError('')
    try {
      await save(product.id, { image: imagePreview })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch { setSaveError('Falha ao salvar. Verifique a conexão e tente novamente.') }
  }

  return <section className="rounded-2xl bg-white/95 p-4 shadow-xl sm:p-6">
    <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-2xl font-black">Editar {product.category}: {product.name}</h2><button onClick={close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-stone-100 hover:bg-stone-200" aria-label="Fechar editor"><X className="size-5" /></button></div>
    <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
      <div>
        <p className="mb-2 text-sm font-black">Prévia da foto</p>
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-stone-300 bg-stone-100 text-stone-400 lg:aspect-square">
          {imagePreview ? <img src={imagePreview} alt={`Prévia de ${product.name}`} className="h-full w-full object-contain" onLoad={(event) => { event.currentTarget.style.display = 'block' }} onError={() => setImageError('Não foi possível exibir esta imagem. Escolha outro arquivo.')} /> : <div className="text-center"><ImageIcon className="mx-auto size-14" /><p className="mt-2 text-xs font-bold">A foto aparecerá aqui antes de salvar</p></div>}
          {imagePreview && <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-3 py-1 text-xs font-extrabold text-white">Prévia</span>}
        </div>
        {imageName && <p className="mt-2 truncate text-xs font-bold text-emerald-700">Selecionada: {imageName}</p>}
        {imageError && <p className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{imageError}</p>}
        <div className="mt-3 grid gap-2"><label className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-700 px-4 font-bold text-white hover:bg-stone-600"><Upload className="size-4" /> {imagePreview ? 'Trocar imagem' : 'Adicionar imagem'}<input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => uploadImage(event.target.files?.[0])} /></label>{imagePreview && <button onClick={() => { setImagePreview(''); setImageName(''); setImageError('') }} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 font-bold text-red-700 hover:bg-red-100"><Trash2 className="size-4" /> Remover foto</button>}</div>
      </div>
      <div className="space-y-4">
        <label className="block text-sm font-bold">Nome do Produto<input value={product.name} onChange={(event) => update(product.id, { name: event.target.value })} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-medium outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-bold">Categoria<select value={product.category} onChange={(event) => update(product.id, { category: event.target.value as AdminProduct['category'] })} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-medium"><option>Açaí</option><option>Lanches</option><option>Bebidas</option><option>Adicionais</option></select></label>
          <label className="block text-sm font-bold">Preço (R$)<input type="number" min="0" step="0.5" value={product.price} onChange={(event) => update(product.id, { price: Number(event.target.value) })} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-medium" /></label>
        </div>
        <label className="block text-sm font-bold">Descrição do Produto<textarea value={product.description} onChange={(event) => update(product.id, { description: event.target.value })} className="mt-1 min-h-24 w-full resize-y rounded-xl border border-stone-300 bg-stone-50 p-3 font-medium outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100" /></label>
        <button onClick={() => update(product.id, { available: !product.available })} className="flex min-h-11 items-center gap-3 font-bold"><span className={`relative h-8 w-14 rounded-full transition ${product.available ? 'bg-emerald-600' : 'bg-red-600'}`}><span className={`absolute top-1 size-6 rounded-full bg-white shadow transition ${product.available ? 'left-7' : 'left-1'}`} /></span>{product.available ? 'Disponível para venda' : 'Indisponível para venda'}</button>
        <fieldset><legend className="mb-2 text-sm font-bold">Variação de Tamanho</legend><div className="grid gap-2 sm:grid-cols-3">{sizes.map((size) => <label key={size} className="flex min-h-10 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 font-semibold"><input type="checkbox" checked={selectedSizes.includes(size)} onChange={() => setSelectedSizes(selectedSizes.includes(size) ? selectedSizes.filter((item) => item !== size) : [...selectedSizes, size])} className="size-4 accent-emerald-600" />{size}</label>)}</div></fieldset>
      </div>
    </div>
    {saved && <p role="status" className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">Alterações salvas.</p>}
    {saveError && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{saveError}</p>}
    <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row"><button onClick={saveProduct} className="min-h-12 rounded-xl bg-emerald-600 px-6 font-extrabold text-white shadow hover:bg-emerald-500">Salvar Alterações</button><button onClick={() => remove(product.id)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 font-extrabold text-white shadow hover:bg-red-500"><Trash2 className="size-4" /> Remover Produto</button></div>
  </section>
}

type ScheduleRow = { label: string; enabled: boolean; open: string; close: string }

function WhatsAppManager({ storeOpen, setStoreOpen }: { storeOpen: boolean; setStoreOpen: (value: boolean) => void }) {
  const [phone, setPhone] = useState('(51) 99999-9999')
  const [deliveryFee, setDeliveryFee] = useState('5,00')
  const [prepTime, setPrepTime] = useState('30 a 45 min')
  const [delivery, setDelivery] = useState(true)
  const [pickup, setPickup] = useState(true)
  const [notice, setNotice] = useState('Peça seu açaí com 3 complementos grátis!')
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [schedules, setSchedules] = useState<ScheduleRow[]>([
    { label: 'Segunda a sexta', enabled: true, open: '18:00', close: '23:00' },
    { label: 'Sábado', enabled: true, open: '18:00', close: '23:30' },
    { label: 'Domingo', enabled: true, open: '18:00', close: '23:00' },
  ])

  const updateSchedule = (index: number, values: Partial<ScheduleRow>) => setSchedules((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, ...values } : row))
  const toggleClass = (enabled: boolean) => `relative h-8 w-14 shrink-0 rounded-full transition ${enabled ? 'bg-emerald-600' : 'bg-stone-300'}`

  useEffect(() => {
    fetch('/api/admin?action=settings', { credentials: 'include' }).then((response) => response.ok ? response.json() : null).then((settings) => {
      if (!settings) return
      if (typeof settings.phone === 'string') setPhone(settings.phone)
      if (typeof settings.deliveryFee === 'string') setDeliveryFee(settings.deliveryFee)
      if (typeof settings.prepTime === 'string') setPrepTime(settings.prepTime)
      if (typeof settings.delivery === 'boolean') setDelivery(settings.delivery)
      if (typeof settings.pickup === 'boolean') setPickup(settings.pickup)
      if (typeof settings.notice === 'string') setNotice(settings.notice)
      if (Array.isArray(settings.schedules)) setSchedules(settings.schedules)
      if (typeof settings.storeOpen === 'boolean') setStoreOpen(settings.storeOpen)
    }).catch(() => {})
  }, [setStoreOpen])

  async function saveSettings() {
    setSaved(false)
    setSaveError('')
    try {
      const response = await fetch('/api/admin?action=settings', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone, deliveryFee, prepTime, delivery, pickup, notice, schedules, storeOpen }) })
      if (!response.ok) throw new Error('Não foi possível salvar as configurações.')
      setSaved(true)
      window.setTimeout(() => setSaved(false), 3000)
    } catch {
      setSaveError('Falha ao salvar. Verifique a conexão e tente novamente.')
    }
  }

  return <>
    <section className="mb-5 flex flex-col gap-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <button onClick={() => setStoreOpen(!storeOpen)} className="flex min-h-11 items-center gap-3 text-left font-bold">
        <span className={toggleClass(storeOpen)}><span className={`absolute top-1 size-6 rounded-full bg-white shadow transition ${storeOpen ? 'left-7' : 'left-1'}`} /></span>
        <span>{storeOpen ? 'Loja aberta no catálogo' : 'Loja fechada no catálogo'} <i className={`ml-1 inline-block size-2.5 rounded-full ${storeOpen ? 'bg-emerald-500' : 'bg-red-500'}`} /></span>
      </button>
      <span className="rounded-full bg-[#f3eafa] px-4 py-2 text-sm font-extrabold text-[#5b1b69]">Pedidos finalizados pelo WhatsApp</span>
    </section>

    <div className="mb-5">
      <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#6b247a]">Atendimento e pedidos</p>
      <h1 className="mt-1 text-2xl font-black sm:text-3xl">WhatsApp &amp; configurações da loja</h1>
    </div>

    <div className="grid gap-5 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="rounded-2xl bg-white/95 p-5 shadow-lg sm:p-6">
        <div className="mb-5 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><MessageCircle className="size-6" /></span><div><h2 className="text-xl font-black">Pedidos pelo WhatsApp</h2><p className="text-sm font-medium text-stone-500">Dados usados ao finalizar o carrinho.</p></div></div>
        <div className="space-y-4">
          <label className="block text-sm font-bold">Número do WhatsApp da loja<input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" className="mt-1.5 min-h-12 w-full rounded-xl border border-stone-300 bg-stone-50 px-4 text-base outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold">Taxa de entrega padrão (R$)<input value={deliveryFee} onChange={(event) => setDeliveryFee(event.target.value)} inputMode="decimal" className="mt-1.5 min-h-12 w-full rounded-xl border border-stone-300 bg-stone-50 px-4 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" /></label>
            <label className="block text-sm font-bold">Tempo médio de preparo<input value={prepTime} onChange={(event) => setPrepTime(event.target.value)} className="mt-1.5 min-h-12 w-full rounded-xl border border-stone-300 bg-stone-50 px-4 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" /></label>
          </div>
          <div><p className="mb-2 text-sm font-bold">Prévia da mensagem do pedido</p><div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 text-sm shadow-inner"><p className="font-black text-emerald-800">🛍️ Novo pedido — Lanches da Su</p><div className="my-3 border-t border-dashed border-emerald-200" /><p><b>1x Copo 400 ml</b><br />Grátis: Banana, Granola e Leite em pó</p><p className="mt-3"><b>Subtotal:</b> R$ 19,00<br /><b>Entrega:</b> R$ {deliveryFee || '0,00'}<br /><b>Total:</b> R$ 24,00</p></div></div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl bg-white/95 shadow-lg">
        <header className="border-b border-stone-200 bg-gradient-to-r from-[#32103c] to-[#662175] p-5 text-white sm:p-6"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><Clock3 className="size-6" /></span><div><h2 className="text-xl font-black">Funcionamento &amp; atendimento</h2><p className="text-sm text-white/75">Controle quando e como os clientes podem pedir.</p></div></div></header>
        <div className="space-y-6 p-5 sm:p-6">
          <div><h3 className="mb-3 font-black">Horários da loja</h3><div className="space-y-3">{schedules.map((row, index) => <div key={row.label} className={`rounded-2xl border p-4 transition ${row.enabled ? 'border-emerald-200 bg-emerald-50/60' : 'border-stone-200 bg-stone-50'}`}><div className="flex items-center justify-between gap-3"><span className="font-extrabold">{row.label}</span><button onClick={() => updateSchedule(index, { enabled: !row.enabled })} className={toggleClass(row.enabled)} aria-label={`Alterar funcionamento de ${row.label}`}><span className={`absolute top-1 size-6 rounded-full bg-white shadow transition ${row.enabled ? 'left-7' : 'left-1'}`} /></button></div>{row.enabled && <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2"><label className="sr-only" htmlFor={`schedule-${index}-open`}>Horário de abertura de {row.label}</label><input id={`schedule-${index}-open`} type="time" value={row.open} onChange={(event) => updateSchedule(index, { open: event.target.value })} className="min-h-11 min-w-0 rounded-xl border border-stone-300 bg-white px-3 font-bold" /><span className="text-sm font-bold text-stone-500">até</span><label className="sr-only" htmlFor={`schedule-${index}-close`}>Horário de fechamento de {row.label}</label><input id={`schedule-${index}-close`} type="time" value={row.close} onChange={(event) => updateSchedule(index, { close: event.target.value })} className="min-h-11 min-w-0 rounded-xl border border-stone-300 bg-white px-3 font-bold" /></div>}</div>)}</div></div>

          <div><h3 className="mb-3 font-black">Formas de receber o pedido</h3><div className="grid gap-3 sm:grid-cols-2"><button onClick={() => setDelivery(!delivery)} className={`flex min-h-20 items-center gap-3 rounded-2xl border p-4 text-left transition ${delivery ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-stone-200 bg-stone-50 text-stone-500'}`}><Truck className="size-6 shrink-0" /><span><b className="block">Entrega</b><small>Com taxa configurada</small></span><span className={`ml-auto size-3 rounded-full ${delivery ? 'bg-emerald-500' : 'bg-stone-300'}`} /></button><button onClick={() => setPickup(!pickup)} className={`flex min-h-20 items-center gap-3 rounded-2xl border p-4 text-left transition ${pickup ? 'border-purple-500 bg-purple-50 text-purple-900' : 'border-stone-200 bg-stone-50 text-stone-500'}`}><ShoppingBag className="size-6 shrink-0" /><span><b className="block">Retirada</b><small>No balcão da loja</small></span><span className={`ml-auto size-3 rounded-full ${pickup ? 'bg-purple-500' : 'bg-stone-300'}`} /></button></div></div>

          <div><div className="mb-2 flex items-center gap-2"><Megaphone className="size-5 text-amber-600" /><h3 className="font-black">Aviso no topo do site</h3></div><textarea value={notice} onChange={(event) => setNotice(event.target.value)} className="min-h-24 w-full resize-y rounded-xl border border-stone-300 bg-stone-50 p-3 font-medium outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100" /><div className="mt-2 rounded-xl bg-amber-100 px-4 py-3 text-sm font-bold text-amber-950"><span className="mr-2">📣</span>{notice || 'Nenhum aviso será exibido.'}</div></div>

          {saved && <p role="status" className="rounded-xl bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-800">Configurações salvas.</p>}
          {saveError && <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-sm font-bold text-red-800">{saveError}</p>}
          <button onClick={saveSettings} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-extrabold text-white shadow-md transition hover:bg-emerald-500"><Save className="size-5" /> Salvar configurações</button>
        </div>
      </section>
    </div>
  </>
}

function SectionPlaceholder({ title }: { title: string }) {
  return <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-black">Gerenciar {title.toLowerCase()}</h2><p className="mt-2 text-stone-600">A estrutura desta área já está preparada. Na próxima conexão, os campos serão carregados e salvos diretamente no banco do site.</p></section>
}
