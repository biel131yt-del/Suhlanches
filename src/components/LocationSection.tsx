import { Clock3, Navigation } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { businessConfig, fullAddress, mapsEmbedUrl, mapsRouteUrl } from '../config/business'

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [mapOpened, setMapOpened] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="localizacao" aria-labelledby="location-title" className={`location-reveal scroll-mt-20 bg-[#f4ead6] px-4 py-16 text-[#35111b] sm:px-6 md:bg-[#181210] md:py-20 md:text-white lg:px-8 ${visible ? 'is-visible' : ''}`}>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
        <div className="flex flex-col justify-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#79400f] md:text-[#edaa28]">Passa aqui</p>
          <h2 id="location-title" className="mt-2 text-3xl font-black tracking-[-0.045em] sm:text-4xl">Onde nos encontrar</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#665044] md:text-stone-300 sm:text-base">Vai retirar seu pedido? Estamos em Butiá. Abra o mapa para encontrar o caminho.</p>

          <div className="mt-7 space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-[#5b3025]/12 bg-[#fffaf0] p-4 md:border-white/10 md:bg-white/[0.045]"><span aria-hidden="true" className="text-2xl leading-none">📍</span><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#665044] md:text-stone-400">Endereço</p><address className="mt-1 text-sm font-semibold not-italic leading-relaxed text-[#35111b] md:text-white">{fullAddress}</address></div></div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#5b3025]/12 bg-[#fffaf0] p-4 md:border-white/10 md:bg-white/[0.045]"><Clock3 className="mt-0.5 size-5 shrink-0 text-[#79400f] md:text-[#edaa28]" /><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#665044] md:text-stone-400">Atendimento</p><p className="mt-1 text-sm font-semibold text-[#35111b] md:text-white">{businessConfig.openingHours}</p></div></div>
          </div>

          <a href={mapsRouteUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-2xl bg-[#35111b] px-5 text-sm font-black text-white shadow-[0_12px_30px_rgba(53,17,27,0.14)] transition hover:bg-[#51202b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 active:scale-[0.99] md:bg-[#edaa28] md:text-[#181210] md:hover:bg-amber-300"><Navigation className="size-4" /> Traçar rota</a>
        </div>

        <div className="min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-[#5b3025]/15 bg-[#eadcc2] shadow-[0_24px_70px_rgba(68,35,21,0.12)] sm:min-h-[28rem] md:border-white/10 md:bg-[#211714] md:shadow-[0_24px_70px_rgba(0,0,0,.3)]">
          {mapOpened ? <iframe title={`Mapa com pino na localização de ${businessConfig.name}`} src={mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-full min-h-[22rem] w-full border-0 sm:min-h-[28rem]" /> : <button type="button" onClick={() => setMapOpened(true)} className="min-h-[22rem] w-full bg-[#eadcc2] p-6 text-center text-lg font-black text-[#35111b] md:min-h-[28rem] md:bg-[#211714] md:text-white">Abrir mapa interativo</button>}
        </div>
      </div>
    </section>
  )
}
