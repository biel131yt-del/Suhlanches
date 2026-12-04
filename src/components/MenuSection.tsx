import { CheckCircle2, ChevronRight, CupSoda, ImageOff, Sandwich, ShoppingBag, Sparkles, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { acaiOptions, menuProducts } from '../data/menu'
import type { MenuCategory, MenuProduct } from '../data/menu'
import { useCart } from '../contexts/CartContext'
import { ProductCustomizer } from './ProductCustomizer'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function ProductImage({ product }: { product: MenuProduct }) {
  const [hasError, setHasError] = useState(false)
  const isAcai = product.category === 'acai'

  return (
    <div className={`relative aspect-[4/3] overflow-hidden ${isAcai ? 'bg-gradient-to-br from-[#35111b] via-[#6c2534] to-[#9a4e4f]' : 'bg-gradient-to-br from-[#75401d] via-[#a65516] to-[#3d251b]'}`}>
      {!hasError && <img src={product.image} alt={product.name} loading="lazy" onError={() => setHasError(true)} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />}
      {hasError && <div className="absolute inset-0 grid place-items-center" aria-hidden="true"><div className="flex flex-col items-center gap-2 text-white/85">{isAcai ? <CupSoda className="size-12 text-[#f4ead6]" strokeWidth={1.5} /> : <Sandwich className="size-12 text-[#edaa28]" strokeWidth={1.5} />}<span className="flex items-center gap-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/70"><ImageOff className="size-3" /> Foto em breve</span></div></div>}
      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">{product.group}</span>
    </div>
  )
}

function ProductCard({ product, onSelect }: { product: MenuProduct; onSelect: (product: MenuProduct) => void }) {
  const isAcai = product.category === 'acai'
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-[#5b3025]/12 bg-[#fffaf0] shadow-[0_12px_34px_rgba(68,35,21,0.09)] transition duration-300 hover:-translate-y-1 hover:border-[#5b3025]/25 hover:shadow-[0_18px_42px_rgba(68,35,21,0.14)] md:border-white/10 md:bg-white/[0.045] md:shadow-[0_12px_34px_rgba(0,0,0,0.2)] md:hover:border-white/20 md:hover:shadow-[0_18px_42px_rgba(0,0,0,0.3)]">
      <ProductImage product={product} />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-black leading-tight tracking-[-0.025em] text-[#35111b] md:text-white">{product.name}</h3><strong className={`shrink-0 text-base font-black ${isAcai ? 'text-[#6c2534] md:text-[#f1a4b1]' : 'text-[#a65516] md:text-[#f6bd53]'}`}>{money.format(product.price)}</strong></div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#755f53] md:text-stone-300">{product.description}</p>
        <button type="button" onClick={() => onSelect(product)} className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] ${isAcai ? 'bg-[#6c2534] text-white hover:bg-[#51202b] focus-visible:outline-[#6c2534]' : 'bg-[#edaa28] text-[#35111b] hover:bg-[#f2bd52] focus-visible:outline-amber-500'}`}>
          {isAcai ? 'Montar meu a�a�' : 'Escolher este lanche'}<ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </article>
  )
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('acai')
  const [selectedProduct, setSelectedProduct] = useState<MenuProduct | null>(null)
  const [addedProduct, setAddedProduct] = useState<{ name: string; quantity: number } | null>(null)
  const { openCart } = useCart()
  const products = useMemo(() => menuProducts.filter((product) => product.category === activeCategory), [activeCategory])

  return (
    <section id="cardapio" aria-labelledby="menu-title" className="scroll-mt-20 bg-[#f4ead6] px-4 py-16 text-[#35111b] sm:px-6 md:bg-[#181210] md:py-20 md:text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#a65516] md:text-[#edaa28]">Direto da cozinha</p><h2 id="menu-title" className="mt-2 text-balance text-3xl font-black tracking-[-0.045em] sm:text-4xl">O que vai ser hoje?</h2><p className="mt-3 text-sm leading-relaxed text-[#755f53] md:text-stone-300 sm:text-base">A�a� montado do seu jeito ou lanche feito na hora. Escolha por onde come�ar.</p></div>
        <div className="mx-auto mt-7 grid max-w-xl grid-cols-2 gap-3 md:[&_[role=tab]:not([aria-selected=true])]:border-white/15 md:[&_[role=tab]:not([aria-selected=true])]:bg-white/5 md:[&_[role=tab]:not([aria-selected=true])]:text-stone-300 md:[&_[role=tab]:not([aria-selected=true])]:hover:bg-white/10" role="tablist" aria-label="Categorias do card�pio">
          <button type="button" role="tab" aria-selected={activeCategory === 'acai'} onClick={() => setActiveCategory('acai')} className={`flex min-h-16 items-center justify-center gap-2 rounded-2xl border px-3 text-sm font-black transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c2534] active:scale-[0.98] sm:text-base ${activeCategory === 'acai' ? 'border-[#6c2534] bg-[#6c2534] text-white shadow-[0_10px_30px_rgba(108,37,52,0.2)]' : 'border-[#6c2534]/20 bg-[#fffaf0] text-[#684f46] hover:bg-white'}`}><CupSoda aria-hidden="true" className="size-5" /> A�a�</button>
          <button type="button" role="tab" aria-selected={activeCategory === 'lanches'} onClick={() => setActiveCategory('lanches')} className={`flex min-h-16 items-center justify-center gap-2 rounded-2xl border px-3 text-sm font-black transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] sm:text-base ${activeCategory === 'lanches' ? 'border-[#edaa28] bg-[#edaa28] text-[#35111b] shadow-[0_10px_30px_rgba(237,170,40,0.2)]' : 'border-[#6c2534]/20 bg-[#fffaf0] text-[#684f46] hover:bg-white'}`}><Sandwich aria-hidden="true" className="size-5" /> Lanches</button>
        </div>
        {activeCategory === 'acai' && <div className="mx-auto mt-5 flex max-w-xl items-start gap-3 rounded-2xl border border-[#6c2534]/15 bg-[#fffaf0] p-4 text-left md:border-white/10 md:bg-white/[0.045]"><Sparkles aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#a65516] md:text-[#edaa28]" /><p className="text-sm leading-relaxed text-[#684f46] md:text-stone-300"><strong className="text-[#35111b] md:text-white">3 complementos gr�tis</strong> em qualquer copo. Adicionais extras por {money.format(acaiOptions.extraPrice)} cada.</p></div>}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />)}</div>
      </div>
      {selectedProduct && <ProductCustomizer product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdded={(name, quantity) => setAddedProduct({ name, quantity })} />}
      {addedProduct && <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="presentation"><button type="button" aria-label="Fechar confirma��o" onClick={() => setAddedProduct(null)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" /><section role="dialog" aria-modal="true" aria-labelledby="cart-added-title" className="relative w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#211714] p-6 text-white shadow-[0_25px_80px_rgba(0,0,0,.55)] sm:p-7"><button type="button" aria-label="Fechar" onClick={() => setAddedProduct(null)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-xl bg-white/10 text-white/75 hover:bg-white/15"><X className="size-5" /></button><CheckCircle2 className="size-11 text-emerald-400" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#edaa28]">Pedido atualizado</p><h2 id="cart-added-title" className="mt-1 text-2xl font-black tracking-[-0.035em]">Adicionado ao carrinho!</h2><p className="mt-2 text-sm leading-relaxed text-white/70">{addedProduct.quantity} {addedProduct.quantity === 1 ? 'unidade' : 'unidades'} de {addedProduct.name}. Quer finalizar a compra ou comprar mais alguma coisa?</p><div className="mt-6 grid gap-3"><button type="button" onClick={() => setAddedProduct(null)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-extrabold hover:bg-white/10"><ShoppingBag className="size-4" /> Continuar escolhendo</button><button type="button" onClick={() => { setAddedProduct(null); openCart() }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#edaa28] px-4 text-sm font-black text-[#181210] hover:bg-amber-300">Ir para o carrinho <ChevronRight className="size-4" /></button></div></section></div>}
    </section>
  )
}


