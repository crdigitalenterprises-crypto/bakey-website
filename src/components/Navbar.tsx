import { useState } from 'react'
import { BUSINESS } from '../data'
import { BagIcon, MenuIcon, CloseIcon } from './Icons'

export type Page = 'home' | 'menu' | 'custom' | 'about' | 'contact'

type Props = {
  page: Page
  onNavigate: (p: Page) => void
  cartCount: number
  onOpenCart: () => void
}

const LINKS: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Ready-to-Order Menu' },
  { id: 'custom', label: 'Custom Cakes' },
  { id: 'about', label: 'About Kim' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ page, onNavigate, cartCount, onOpenCart }: Props) {
  const [open, setOpen] = useState(false)

  const go = (p: Page) => {
    onNavigate(p)
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-inner glass">
          <div className="nav-brand" onClick={() => go('home')}>
            <img src={BUSINESS.logo} alt="Kim's Kakes geode logo" />
            <div className="nav-brand-text">
              <span className="name">Kim's Kakes</span>
              <span className="tag">{BUSINESS.tagline}</span>
            </div>
          </div>

          <div className={`nav-links ${open ? 'open' : ''}`}>
            {LINKS.map((l) => (
              <a
                key={l.id}
                className={`nav-link ${page === l.id ? 'active' : ''}`}
                onClick={() => go(l.id)}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button className="cart-btn" onClick={onOpenCart}>
              <BagIcon size={18} />
              <span>Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(255,227,236,0.6)', color: 'var(--pink-600)', alignItems: 'center', justifyContent: 'center' }}
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
