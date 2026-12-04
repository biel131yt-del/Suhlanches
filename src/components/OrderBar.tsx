import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp'
import type { CheckoutDetails } from '../utils/whatsapp'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function OrderBar() {
  const { items, totalItems, subtotal, updateQuantity, removeItem, isCartOpen: isOpen, openCart, closeCart } = useCart()
  const [fulfillment, setFulfillment] = useState<CheckoutDetails['fulfillment']>('entrega')
  const [payment, setPayment] = useState<CheckoutDetails['payment']>('Pix')
  const [customerName, setCustomerName] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [whatsappPhone, setWhatsappPhone] = useState(WHATSAPP_NUMBER)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    fetch('/api/store-settings').then((response) => response.ok ? response.json() : null).then((settings) => {
      if (typeof settings?.phone === 'string' && settings.phone) setWhatsappPhone(settings.phone)
    }).catch(() => {})
  }, [])

  useEffect(() => {
    if (!isOpen) return
    closeButtonRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && closeCart()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, closeCart])

  const finishOrder = () => {
    if (!items.length) { setError('Seu carrinho est� vazio. Adicione pelo menos um item para finalizar.'); return }
    if (fulfillment === 'entrega' && !address.trim()) { setError('Informe o endere�o para entrega ou selecione retirada no local.'); return }
    const url = buildWhatsAppUrl(items, { fulfillment, payment, customerName, address }, whatsappPhone)
    if (!url) { setError('O WhatsApp da loja ainda n�o foi configurado. Tente novamente mais tarde.'); return }
    setError('')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#35111b]/10 bg-[#f4ead6]/95 pt-[env(safe-area-inset-top)] shadow-[0_8px_28px_rgba(53,17,27,0.1)] backdrop-blur-xl md:border-white/10 md:bg-[#181210]/95 md:shadow-[0_8px_28px_rgba(0,0,0,.28)]">
        <nav aria-label="Navega��o principal" className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-2 px-3 sm:px-5 md:min-h-20 md:gap-3 lg:px-8">
          <a href="#hero-title" aria-label="Voltar ao in�cio" className="group flex min-w-0 flex-1 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
            <img src="/images/brand-logo-256.jpg" alt="Logo Lanches da Su" width="48" height="48" className="size-9 shrink-0 rounded-xl object-cover shadow-inner ring-1 ring-white/20 md:size-12 md:rounded-2xl" />
            <span className="min-w-0 leading-none"><span className="block truncate text-sm font-black tracking-[-0.02em] text-[#35111b] md:text-lg md:text-white">Lanches da Su</span><span className="mt-1 hidden truncate text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#a65516] min-[390px]:block md:text-[0.66rem] md:text-[#edaa28]">A�a� � lanches � cachorro-quente</span></span>
          </a>
          <button type="button" onClick={openCart} aria-label={`Abrir carrinho. ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`} className="relative grid size-11 shrink-0 place-items-center rounded-xl border border-[#35111b]/15 bg-[#fffaf0] text-[#35111b] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 active:scale-95 md:border-white/15 md:bg-white/5 md:text-white md:hover:bg-white/10"><ShoppingBag className="size-5" /><span aria-hidden="true" className="absolute -right-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full bg-amber-500 px-1 text-[0.65rem] font-black leading-none text-[#35111b] ring-2 ring-[#f4ead6] md:ring-[#181210]">{totalItems > 99 ? '99+' : totalItems}</span></button>
          <button type="button" onClick={openCart} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#35111b] px-3 text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(53,17,27,0.16)] transition hover:bg-[#51202b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 active:scale-[0.98] min-[390px]:px-4 min-[390px]:text-sm md:bg-[#edaa28] md:text-[#181210] md:hover:bg-amber-300">Finalizar<ArrowRight className="hidden size-4 min-[390px]:block" /></button>
        </nav>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-50" role="presentation">
          <button type="button" aria-label="Fechar carrinho" onClick={closeCart} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <section role="dialog" aria-modal="true" aria-labelledby="cart-title" className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-white/10 bg-[#35111b] text-white shadow-[-25px_0_70px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between border-b border-white/10 p-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#edaa28]">Seu pedido</p><h2 id="cart-title" className="mt-1 text-2xl font-black tracking-[-0.035em]">Carrinho <span className="text-white/50">({totalItems})</span></h2></div>
              <button ref={closeButtonRef} type="button" onClick={closeCart} aria-label="Fechar" className="grid size-11 place-items-center rounded-xl bg-white/10 text-white/80 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#edaa28]"><X className="size-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
              {!items.length ? <div className="grid min-h-56 place-items-center text-center"><div><ShoppingBag className="mx-auto size-10 text-white/25" /><p className="mt-4 font-extrabold">Seu carrinho est� vazio</p><p className="mt-2 max-w-xs text-sm text-white/60">Escolha um produto no card�pio e personalize do seu jeito.</p><button type="button" onClick={() => { closeCart(); document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-5 min-h-11 rounded-xl bg-[#edaa28] px-5 text-sm font-black text-[#35111b]">Ver card�pio</button></div></div> : <div className="space-y-3">{items.map((item) => <article key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-start justify-between gap-3"><div><h3 className="font-extrabold">{item.name}</h3><p className="mt-1 text-xs text-white/60">{money.format(item.unitPrice)} por unidade</p></div><button type="button" onClick={() => removeItem(item.id)} aria-label={`Remover ${item.name}`} className="grid size-9 shrink-0 place-items-center rounded-lg text-red-200 hover:bg-red-400/10"><Trash2 className="size-4" /></button></div>{item.freeOptions?.length ? <p className="mt-3 text-xs leading-relaxed text-[#f1c7cf]"><strong>Gr�tis:</strong> {item.freeOptions.join(', ')}</p> : null}{item.paidExtras?.length ? <p className="mt-1 text-xs leading-relaxed text-[#f6d58f]"><strong>Adicionais:</strong> {item.paidExtras.map((extra) => extra.name).join(', ')}</p> : null}{item.notes ? <p className="mt-1 text-xs leading-relaxed text-white/75"><strong>Obs.:</strong> {item.notes}</p> : null}<div className="mt-4 flex items-center justify-between gap-3"><div className="flex items-center rounded-lg border border-white/10 bg-black/15"><button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Diminuir" className="grid size-9 place-items-center"><Minus className="size-3.5" /></button><strong className="min-w-7 text-center text-sm">{item.quantity}</strong><button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Aumentar" className="grid size-9 place-items-center"><Plus className="size-3.5" /></button></div><strong className="text-[#edaa28]">{money.format(item.unitPrice * item.quantity)}</strong></div></article>)}</div>}
              {items.length > 0 && <div className="mt-6 space-y-5 border-t border-white/10 pt-6"><fieldset><legend className="mb-2 text-sm font-extrabold">Como deseja receber?</legend><div className="grid grid-cols-2 gap-2">{(['entrega', 'retirada'] as const).map((option) => <button key={option} type="button" onClick={() => { setFulfillment(option); setError('') }} className={`min-h-11 rounded-xl border text-sm font-bold ${fulfillment === option ? 'border-[#edaa28] bg-[#edaa28]/15 text-[#f6d58f]' : 'border-white/10 bg-white/5 text-white/65'}`}>{option === 'entrega' ? 'Entrega' : 'Retirada no local'}</button>)}</div></fieldset><fieldset><legend className="mb-2 text-sm font-extrabold">Forma de pagamento</legend><div className="grid grid-cols-3 gap-2">{(['Pix', 'Dinheiro', 'Cart�o'] as const).map((option) => <button key={option} type="button" onClick={() => setPayment(option)} className={`min-h-11 rounded-xl border text-xs font-bold sm:text-sm ${payment === option ? 'border-[#6c2534] bg-[#6c2534]/35 text-[#f1c7cf]' : 'border-white/10 bg-white/5 text-white/65'}`}>{option}</button>)}</div></fieldset><label className="block text-sm font-extrabold">Nome <span className="font-normal text-white/50">(opcional)</span><input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Seu nome" className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 font-normal text-white outline-none focus:border-[#edaa28]" /></label>{fulfillment === 'entrega' && <label className="block text-sm font-extrabold">Endere�o de entrega<input value={address} onChange={(event) => { setAddress(event.target.value); setError('') }} placeholder="Rua, n�mero, bairro e refer�ncia" className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 font-normal text-white outline-none focus:border-[#edaa28]" /></label>}</div>}
            </div>
            <div className="border-t border-white/10 bg-[#35111b] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5"><div className="mb-3 flex items-center justify-between"><span className="text-sm font-semibold text-white/60">Total do pedido</span><strong className="text-xl text-white">{money.format(subtotal)}</strong></div>{error && <p role="alert" className="mb-3 rounded-xl bg-red-500/10 p-3 text-xs font-semibold text-red-100">{error}</p>}<button type="button" onClick={finishOrder} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-black text-[#071b0e] transition hover:bg-[#34e477] active:scale-[0.99]">Finalizar no WhatsApp <ArrowRight className="size-4" /></button></div>
          </section>
        </div>
      )}
    </>
  )
}



