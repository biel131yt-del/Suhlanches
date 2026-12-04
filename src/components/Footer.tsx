import { Clock3, MapPin, MessageCircle } from 'lucide-react'
import { businessConfig, fullAddress, mapsRouteUrl } from '../config/business'
import { WHATSAPP_NUMBER } from '../utils/whatsapp'

const quickLinks = [
  { label: 'In�cio', href: '#hero-title' },
  { label: 'Card�pio', href: '#cardapio' },
  { label: 'Avalia��es', href: '#avaliacoes' },
  { label: 'Localiza��o', href: '#localizacao' },
]

export function Footer() {
  return (
    <footer className="border-t border-[#f4ead6]/10 bg-[#35111b] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-12 text-[#f4ead6] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3"><img src="/images/brand-logo-256.jpg" alt="Logo Lanches da Su" width="48" height="48" loading="lazy" className="size-12 rounded-xl object-cover ring-1 ring-white/15" /><div><p className="font-black">{businessConfig.name}</p><p className="text-xs font-bold text-[#edaa28]">A�a�, lanches e cachorro-quente</p></div></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#eadcc2]/75">{businessConfig.description}</p>
          {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-black text-[#071b0e]"><MessageCircle className="size-4" /> Chamar no WhatsApp</a>}
        </div>
        <nav aria-label="Links do rodap�"><h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f4ead6]">Links r�pidos</h2><ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-1">{quickLinks.map((link) => <li key={link.href}><a href={link.href} className="text-sm text-[#eadcc2]/75 transition hover:text-[#edaa28]">{link.label}</a></li>)}</ul></nav>
        <div><h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f4ead6]">Contato e localiza��o</h2><div className="mt-4 space-y-4 text-sm text-[#eadcc2]/75"><a href={mapsRouteUrl} target="_blank" rel="noreferrer" className="flex items-start gap-2 transition hover:text-[#edaa28]"><MapPin className="mt-0.5 size-4 shrink-0" /><span>{fullAddress}</span></a><p className="flex items-start gap-2"><Clock3 className="mt-0.5 size-4 shrink-0 text-[#edaa28]" /><span>{businessConfig.openingHours}</span></p>{businessConfig.phoneDisplay && <p>{businessConfig.phoneDisplay}</p>}</div></div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-[#f4ead6]/10 pt-6 text-xs text-[#eadcc2]/55 sm:flex-row sm:items-center sm:justify-between"><p>� {new Date().getFullYear()} {businessConfig.name}. Todos os direitos reservados.</p><p>Feito com carinho em Buti�.</p></div>
    </footer>
  )
}

