import { Star } from 'lucide-react'
import { customerReviews } from '../data/reviews'

function ReviewCard({ review, duplicate = false }: { review: (typeof customerReviews)[number]; duplicate?: boolean }) {
  return (
    <article aria-hidden={duplicate || undefined} className="w-[82vw] max-w-[21rem] shrink-0 rounded-[1.35rem] border border-[#5b3025]/12 bg-[#fffaf0] p-5 shadow-[0_14px_36px_rgba(68,35,21,0.09)] sm:w-[21rem] md:border-white/10 md:bg-white/[0.045] md:shadow-[0_14px_36px_rgba(0,0,0,.2)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-0.5" role="img" aria-label={`${review.rating} de 5 estrelas`}>
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} aria-hidden="true" className={`size-4 ${index < review.rating ? 'fill-[#edaa28] text-[#edaa28]' : 'text-[#5b3025]/15'}`} />)}
        </div>
        <span className="rounded-full bg-[#6c2534]/10 px-2.5 py-1 text-[0.65rem] font-bold text-[#6c2534] md:bg-white/10 md:text-[#f1a4b1]">{review.order}</span>
      </div>
      <blockquote className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-[#755f53] md:text-stone-300">"{review.comment}"</blockquote>
      <p className="mt-4 border-t border-[#5b3025]/10 pt-4 text-sm font-extrabold text-[#35111b] md:border-white/10 md:text-white">{review.name}</p>
    </article>
  )
}

export function ReviewsSection() {
  return (
    <section id="avaliacoes" aria-labelledby="reviews-title" className="overflow-hidden bg-[#eadcc2] py-16 md:bg-[#211714] md:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#a65516] md:text-[#edaa28]">Da nossa mesa para a sua</p>
        <h2 id="reviews-title" className="mt-2 text-balance text-3xl font-black tracking-[-0.045em] text-[#35111b] md:text-white sm:text-4xl">Quem pede, conta</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#755f53] md:text-stone-300 sm:text-base">Veja o que os clientes dizem sobre os pedidos da Su.</p>
      </div>

      <div className="reviews-marquee mt-8 overflow-x-auto pb-3 [scrollbar-width:none]" role="region" tabIndex={0} aria-label="Avalia��es de clientes. Deslize para navegar.">
        <div className="reviews-track flex w-max gap-4 px-4 sm:gap-5 sm:px-6">
          {customerReviews.map((review) => <ReviewCard key={`review-${review.id}`} review={review} />)}
          {customerReviews.map((review) => <ReviewCard key={`copy-${review.id}`} review={review} duplicate />)}
        </div>
      </div>
    </section>
  )
}

