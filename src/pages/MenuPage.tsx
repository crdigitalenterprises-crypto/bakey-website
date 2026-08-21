import { useState } from 'react'
import { MENU } from '../data'
import { BagIcon, CheckIcon } from '../components/Icons'
import type { CartItem } from '../components/CartDrawer'

type Props = {
  onAdd: (item: CartItem) => void
}

export default function MenuPage({ onAdd }: Props) {
  return (
    <div className="page">
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">Ready-to-Order</span>
          <h2>The Fixed Design Menu</h2>
          <p>
            Pre-designed favorites with quick size and flavor options. Add to your basket,
            then choose a pickup date and time window at checkout.
          </p>
        </div>

        <div className="menu-grid">
          {MENU.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </div>
  )
}

function MenuCard({ item, onAdd }: { item: typeof MENU[0]; onAdd: (i: CartItem) => void }) {
  const [sizeIdx, setSizeIdx] = useState(0)
  const [flavor, setFlavor] = useState(item.flavors[0])
  const [added, setAdded] = useState(false)

  const price = item.sizes[sizeIdx].price

  const add = () => {
    onAdd({
      id: item.id,
      key: `${item.id}-${item.sizes[sizeIdx].label}-${flavor}`,
      name: item.name,
      image: item.image,
      size: item.sizes[sizeIdx].label,
      flavor,
      price,
      qty: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="menu-card glass">
      <div className="menu-img" style={{ backgroundImage: `url(${item.image})` }}>
        <div className="menu-price-tag">from ${item.basePrice}</div>
      </div>
      <div className="menu-body">
        <div>
          <h3>{item.name}</h3>
          <p className="desc">{item.description}</p>
        </div>
        <div className="menu-options">
          <div className="field">
            <label>Size</label>
            <select value={sizeIdx} onChange={(e) => setSizeIdx(Number(e.target.value))}>
              {item.sizes.map((s, i) => (
                <option key={s.label} value={i}>{s.label} — ${s.price}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Flavor</label>
            <select value={flavor} onChange={(e) => setFlavor(e.target.value)}>
              {item.flavors.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>
        <button
          className={`btn ${added ? 'btn-soft' : 'btn-primary'}`}
          style={{ justifyContent: 'center', marginTop: 'auto' }}
          onClick={add}
        >
          {added ? <><CheckIcon size={18} /> Added to Basket</> : <><BagIcon size={18} /> Add to Cart — ${price}</>}
        </button>
      </div>
    </div>
  )
}
