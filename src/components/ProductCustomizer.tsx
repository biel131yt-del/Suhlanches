import { Check, ImageOff, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { acaiOptions, snackExtras } from '../data/menu'
import type { MenuProduct } from '../data/menu'
import { useCart } from '../contexts/CartContext'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function ProductCustomizer({ product, onClose, onAdded }: { product: MenuProduct; onClose: () => void; onAdded: (productName: string, quantity: number) => void }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')
  const [freeOptions, setFreeOptions] = useState<string[]>([])
  const [paidOptions, setPaidOptions] = useState<string[]>([])
  const [snackOptionIds, setSnackOptionIds] = useState<string[]>([])
  const [imageError, setImageError] = useState(!product.image)
  const isAcai = product.category === 'acai'
  const acaiGroups = [
    { title: 'Frutas', options: acaiOptions.fruits },
    { title: 'Cremes', options: acaiOptions.creams },
    { title: 'Complementos', options: acaiOptions.complements },
  ]

  const paidExtras = useMemo(() => isAcai
    ? paidOptions.map((name) => ({ name, price: acaiOptions.extraPrice }))
    : snackExtras.filter((extra) => snackOptionIds.includes(extra.id)).map(({ name, price }) => ({ name, price })),
  [isAcai, paidOptions, snackOptionIds])
  const unitPrice = product.price + paidExtras.reduce((sum, extra) => sum + extra.price, 0)
  const itemTotal = unitPrice * quantity

  const toggleAcaiOption = (option: string) => {
    if (freeOptions.includes(option)) return setFreeOptions((current) => current.filter((item) => item !== option))
    if (paidOptions.includes(option)) return setPaidOptions((current) => current.filter((item) => item !== option))
    if (freeOptions.length < acaiOptions.freeChoices) setFreeOptions((current) => [...current, option])
    else setPaidOptions((current) => [...current, option])
  }

  const addToCart = () => {
    addItem({
      id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId: product.id,
      name: product.name,
      basePrice: product.price,
      unitPrice,
      kind: isAcai ? 'acai' : 'lanche',
      image: product.image,
      notes,
      freeOptions,
      paidExtras,
    }, quantity)
    onClose()
    onAdded(product.name, quantity)
  }

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button type="button" aria-label="Fechar personalização" onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-black/75 backdrop-blur-sm" />
      <section role="dialog" aria-modal="true" aria-labelledby="customizer-title" className="absolute inset-x-0 bottom-0 flex max-h-[94svh] flex-col overflow-hidden rounded-t-[1.75rem] border-t border-white/15 bg-[#35111b] text-white shadow-[0_-25px_70px_rgba(0,0,0,0.5)] md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:h-[min(90vh,52rem)] md:w-[calc(100%-3rem)] md:max-w-3xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[1.75rem] md:border">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="relative aspect-[16/8] overflow-hidden bg-gradient-to-br from-[#35111b] to-[#3d251b] md:aspect-[16/6]">
            {!!product.image && !imageError && <img src={product.image} alt={product.name} onError={() => setImageError(true)} className="h-full w-full object-cover" />}
            {imageError && <div className="absolute inset-0 grid place-items-center text-white/45"><ImageOff className="size-10" /><span className="sr-only">Foto em breve</span></div>}
            <div className="absolute inset-0 bg-gradient-to-t from-[#35111b] via-transparent to-black/20" />
            <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md focus-visible:outline-2 focus-visible:outline-[#edaa28]"><X className="size-5" /></button>
          </div>

          <div className="px-5 pb-6 md:px-7">
            <div className="relative -mt-4">
              <p className="text-sm font-bold text-[#edaa28]">A partir de {money.format(product.price)}</p>
              <h2 id="customizer-title" className="mt-1 text-3xl font-black tracking-[-0.04em]">{product.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">{product.description}</p>
            </div>

            {isAcai ? (
              <div className="mt-6">
                <div className="sticky top-0 z-10 flex items-center justify-between rounded-2xl border border-violet-400/30 bg-violet-950/95 p-4 backdrop-blur-md">
                  <div><p className="font-extrabold">Escolha até 3 grátis</p><p className="text-xs text-violet-200">Depois, cada extra custa {money.format(acaiOptions.extraPrice)}</p></div>
                  <strong className={`rounded-xl px-3 py-2 text-lg ${freeOptions.length === 3 ? 'bg-amber-500 text-[#181210]' : 'bg-white/10 text-white'}`}>{freeOptions.length}/3</strong>
                </div>
                <div className="mt-5 space-y-6">
                  {acaiGroups.map((group) => (
                    <fieldset key={group.title}>
                      <legend className="mb-3 text-sm font-extrabold uppercase tracking-[0.12em] text-stone-300">{group.title}</legend>
                      <div className="grid grid-cols-1 gap-2 min-[430px]:grid-cols-2">
                        {group.options.map((option) => {
                          const free = freeOptions.includes(option)
                          const paid = paidOptions.includes(option)
                          const label = free ? 'Grátis' : paid ? '+ R$ 3' : freeOptions.length < 3 ? 'Grátis' : '+ R$ 3'
                          return <button key={option} type="button" onClick={() => toggleAcaiOption(option)} className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-3 text-left text-sm font-semibold transition ${free ? 'border-violet-400 bg-violet-500/20 text-white' : paid ? 'border-amber-400 bg-amber-500/15 text-white' : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'}`}><span>{option}</span><span className={`shrink-0 text-[0.65rem] font-black uppercase ${paid ? 'text-[#edaa28]' : 'text-violet-300'}`}>{label}{(free || paid) && <Check className="ml-1 inline size-3" />}</span></button>
                        })}
                      </div>
                    </fieldset>
                  ))}
                </div>
                {paidOptions.length > 0 && <p className="mt-5 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-200"><strong>Adicionais pagos:</strong> {paidOptions.join(', ')}</p>}
              </div>
            ) : (
              <div className="mt-6">
                <h3 className="text-lg font-black">Adicionais pagos</h3>
                <p className="mt-1 text-sm text-stone-400">Os ingredientes originais já estão incluídos. Marque apenas o que deseja acrescentar.</p>
                <div className="mt-4 grid grid-cols-1 gap-2 min-[430px]:grid-cols-2">
                  {snackExtras.map((extra) => {
                    const checked = snackOptionIds.includes(extra.id)
                    return <button key={extra.id} type="button" onClick={() => setSnackOptionIds((current) => checked ? current.filter((id) => id !== extra.id) : [...current, extra.id])} className={`flex min-h-12 items-center justify-between rounded-xl border px-3 text-sm font-semibold transition ${checked ? 'border-amber-400 bg-amber-500/15 text-white' : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'}`}><span>{extra.name}</span><span className="font-black text-[#edaa28]">+ {money.format(extra.price)} {checked && <Check className="ml-1 inline size-3" />}</span></button>
                  })}
                </div>
              </div>
            )}

            <label className="mt-6 block text-sm font-extrabold text-white">Observações do item <span className="font-normal text-stone-500">(opcional)</span>
              <textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={240} placeholder={isAcai ? 'Ex.: bem gelado, pouco leite condensado…' : 'Ex.: sem cebola, sem mostarda…'} className="mt-2 min-h-24 w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm font-normal text-white outline-none placeholder:text-stone-600 focus:border-amber-400" />
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-white/10 bg-[#181210]/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:px-7">
          <div className="flex min-h-12 shrink-0 items-center rounded-xl border border-white/10 bg-white/5">
            <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Diminuir quantidade" className="grid size-11 place-items-center"><Minus className="size-4" /></button>
            <strong className="min-w-7 text-center">{quantity}</strong>
            <button type="button" onClick={() => setQuantity((value) => Math.min(20, value + 1))} aria-label="Aumentar quantidade" className="grid size-11 place-items-center"><Plus className="size-4" /></button>
          </div>
          <button type="button" onClick={addToCart} className="inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-3 text-sm font-black text-[#181210] hover:bg-amber-400 active:scale-[0.99]"><ShoppingBag className="size-4 shrink-0" /><span className="truncate">Adicionar · {money.format(itemTotal)}</span></button>
        </div>
      </section>
    </div>
  )
}


