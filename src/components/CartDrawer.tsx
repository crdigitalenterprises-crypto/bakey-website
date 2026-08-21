import { useState } from 'react'
import { BUSINESS, TIME_SLOTS } from '../data'
import { CloseIcon, CalendarIcon, CheckIcon, BagIcon } from './Icons'

export type CartItem = {
  id: string
  key: string
  name: string
  image: string
  size: string
  flavor: string
  price: number
  qty: number
}

type Props = {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onQty: (key: string, delta: number) => void
  onRemove: (key: string) => void
}

export default function CartDrawer({ open, items, onClose, onQty, onRemove }: Props) {
  const [checkout, setCheckout] = useState(false)
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  if (!open) return null

  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  const submit = () => {
    if (!date || !slot) return
    setConfirmed(true)
  }

  const closeAll = () => {
    setCheckout(false)
    setConfirmed(false)
    setDate('')
    setSlot('')
    onClose()
  }

  return (
    <>
      <div className="drawer-overlay" onClick={closeAll} />
      <div className="drawer">
        <div className="drawer-head">
          <h3>Your Basket</h3>
          <button onClick={closeAll} style={{ color: 'var(--ink-soft)' }}><CloseIcon size={22} /></button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-cart">
              <BagIcon size={48} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
              <p>Your basket is empty.</p>
              <p style={{ fontSize: 13, marginTop: 6 }}>Browse the Ready-to-Order Menu to add treats.</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.key}>
                <div className="cart-item-img" style={{ backgroundImage: `url(${item.image})` }} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="opts">{item.size} · {item.flavor}</div>
                  <div className="price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => onQty(item.key, -1)}>–</button>
                    <span style={{ fontWeight: 600, minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQty(item.key, 1)}>+</button>
                    <button onClick={() => onRemove(item.key)} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-label="Remove">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkout && (
          <div className="drawer-foot">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 18 }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontWeight: 700, color: 'var(--pink-600)' }}>${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setCheckout(true)}>
              <CalendarIcon size={18} /> Schedule Pickup
            </button>
          </div>
        )}

        {checkout && !confirmed && (
          <div className="drawer-foot">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 14 }}>Pickup Details</h4>
            <div className="form-field" style={{ marginBottom: 16 }}>
              <label>Pickup Date</label>
              <input type="date" value={date} min={new Date().toISOString().split('T')[0]} onChange={(e) => setDate(e.target.value)} />
            </div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 10 }}>Time Window</label>
            <div className="time-slots" style={{ marginBottom: 16 }}>
              {TIME_SLOTS.map((t) => (
                <button key={t} className={`time-slot ${slot === t ? 'selected' : ''}`} onClick={() => setSlot(t)}>{t}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-soft" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setCheckout(false)}>Back</button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={submit} disabled={!date || !slot}>
                <CheckIcon size={18} /> Confirm
              </button>
            </div>
          </div>
        )}

        {confirmed && (
          <div className="drawer-foot" style={{ textAlign: 'center' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #81C784, #4CAF50)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <CheckIcon size={30} style={{ color: '#fff' }} />
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8 }}>Order Requested!</h4>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14, marginBottom: 6 }}>
              Pickup on <strong>{date}</strong> between <strong>{slot}</strong>.
            </p>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14, marginBottom: 16 }}>
              Kim will confirm by phone at {BUSINESS.phone}.
            </p>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={closeAll}>Done</button>
          </div>
        )}
      </div>
    </>
  )
}
