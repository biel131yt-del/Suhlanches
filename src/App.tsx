import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LocationSection } from './components/LocationSection'
import { MenuSection } from './components/MenuSection'
import { OrderBar } from './components/OrderBar'
import { ReviewsSection } from './components/ReviewsSection'
import { CartProvider } from './contexts/CartContext'
import { AdminApp } from './components/admin/AdminApp'

function App() {
  if (window.location.pathname.startsWith('/admin')) return <AdminApp />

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

