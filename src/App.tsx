import { useState, useCallback } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Navbar, { type Page } from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer, { type CartItem } from './components/CartDrawer'
import Chatbot from './components/Chatbot'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import CustomPage from './pages/CustomPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<{ msg: string; show: boolean }>({ msg: '', show: false })

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const navigate = useCallback((p: Page) => setPage(p), [])

  const showToast = (msg: string) => {
    setToast({ msg, show: true })
    setTimeout(() => setToast({ msg, show: false }), 2800)
  }

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.key === item.key)
      if (existing) {
        return prev.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, item]
    })
    showToast('Added to basket!')
  }

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    )
  }

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key))
  }

  return (
    <div className="app-shell">
      <ParticleBackground />
      <Navbar page={page} onNavigate={navigate} cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main style={{ flex: 1 }}>
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'menu' && <MenuPage onAdd={addToCart} />}
        {page === 'custom' && <CustomPage />}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'contact' && <ContactPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQty={updateQty}
        onRemove={removeItem}
      />

      <Chatbot onNavigate={navigate} />
      <Toast message={toast.msg} show={toast.show} />
    </div>
  )
}
