import { lazy, Suspense } from 'react'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LocationSection } from './components/LocationSection'
import { MenuSection } from './components/MenuSection'
import { OrderBar } from './components/OrderBar'
import { ReviewsSection } from './components/ReviewsSection'
import { CartProvider } from './contexts/CartContext'
const AdminApp = lazy(() => import('./components/admin/AdminApp').then(({ AdminApp }) => ({ default: AdminApp })))

function App() {
  if (window.location.pathname.startsWith('/admin')) return <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#f4ead6] font-bold text-[#35111b]">Carregando painel...</main>}><AdminApp /></Suspense>

  return (
    <CartProvider>
      <OrderBar />
      <main>
        <Hero />
        <MenuSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </CartProvider>
  )
}

export default App

