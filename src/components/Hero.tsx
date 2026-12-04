import { ChevronDown, ShoppingBag, UtensilsCrossed } from 'lucide-react'

export function Hero() {
  const scrollToMenu = () => document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section aria-labelledby="hero-title" className="hero-surface relative flex min-h-[100svh] overflow-hidden md:min-h-[92svh]">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(145deg,#35111b_0%,#6c2534_42%,#27120f_100%)]" />
      <div className="hero-media-fill absolute inset-0 z-[1]" aria-hidden="true" />
      <img src="/images/hero-poster.jpg" alt="" aria-hidden="true" fetchPriority="high" className="hero-poster absolute inset-0 z-[1] h-full w-full object-cover" />
      <div className="hero-desktop-gallery absolute inset-0 z-[3] hidden md:block" aria-hidden="true"><img src="/images/hero-desktop-pc.jpg" alt="" className="h-full w-full object-cover object-center" /></div>
      <div className="hero-overlay pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      <div className="hero-content relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-24 pt-20 sm:px-7 md:justify-center md:px-10 md:pb-20 lg:px-16">
        <div className="max-w-[42rem] md:pt-8">
          <div className="hero-enter hero-enter-1 mb-3 inline-flex min-h-8 items-center rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-amber-100 backdrop-blur-md sm:text-xs md:mb-4">Da cozinha da Su, em Buti�</div>
          <h1 id="hero-title" className="hero-enter hero-enter-2 max-w-[14ch] text-balance text-[clamp(2.15rem,9.6vw,4.8rem)] font-black leading-[0.94] tracking-[-0.052em] text-[#FAF8F5] [text-shadow:0_3px_22px_rgba(0,0,0,0.34)]">Bateu a fome? <span className="text-amber-400">A Su prepara.</span></h1>
          <p className="hero-enter hero-enter-3 mt-3 max-w-[35rem] text-pretty text-[0.9rem] font-medium leading-relaxed text-stone-100 sm:text-lg md:mt-6 md:text-xl">A�a� com 3 complementos gr�tis, lanche caprichado e cachorro-quente. Escolha o seu e pe�a sem complica��o.</p>
          <p className="hero-enter hero-enter-3 mt-3 text-[0.7rem] font-semibold text-white/80 sm:text-sm md:mt-4">Feito na hora, do jeitinho que voc� gosta</p>
          <div className="hero-enter hero-enter-4 mt-5 flex flex-col gap-2.5 min-[420px]:flex-row md:mt-8 md:gap-3">
            <button type="button" onClick={scrollToMenu} className="cta-primary group inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#edaa28] px-5 py-3 text-sm font-extrabold text-[#35111b] shadow-[0_12px_35px_rgba(237,170,40,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#f2bd52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 active:translate-y-0 active:scale-[0.98] sm:text-base"><UtensilsCrossed aria-hidden="true" className="size-4.5 transition-transform group-hover:rotate-[-6deg]" />Ver card�pio</button>
            <button type="button" onClick={scrollToMenu} className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0 active:scale-[0.98] sm:text-base"><ShoppingBag aria-hidden="true" className="size-4.5 transition-transform group-hover:-rotate-6" />Fazer meu pedido</button>
          </div>
        </div>
      </div>
      <button type="button" onClick={scrollToMenu} aria-label="Rolar para o card�pio" className="scroll-cue absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex min-h-12 -translate-x-1/2 flex-col items-center justify-center gap-0.5 px-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/65 transition hover:text-white focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-amber-300">explorar<ChevronDown aria-hidden="true" className="size-4" /></button>
    </section>
  )
}

