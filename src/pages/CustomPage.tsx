import { useState, useRef } from 'react'
import { BUSINESS } from '../data'
import { CakeIcon, UploadIcon, CheckIcon, TruckIcon, CalendarIcon } from '../components/Icons'

const CAKE_TYPES = ['Tiered Wedding', 'Sheet Cake', 'Semi-Naked', 'Bento / Single Serve', 'Cupcake Tower', 'Dessert Table']
const FLAVORS = ['Vanilla Bean', 'Chocolate Fudge', 'Lemon Berry', 'Red Velvet', 'Funfetti', 'Carrot', 'Strawberry Cream', 'Cookies & Cream']

export default function CustomPage() {
  const [type, setType] = useState(CAKE_TYPES[0])
  const [servings, setServings] = useState('')
  const [flavor, setFlavor] = useState(FLAVORS[0])
  const [theme, setTheme] = useState('')
  const [fileName, setFileName] = useState('')
  const [toggles, setToggles] = useState({ allergies: false, glutenFree: false, vegan: false })
  const [allergyText, setAllergyText] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [address, setAddress] = useState('')
  const [setup, setSetup] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const flip = (k: keyof typeof toggles) => setToggles((t) => ({ ...t, [k]: !t[k] }))

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) setFileName(f.name)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <div className="page container" style={{ padding: '80px 24px' }}>
        <div className="glass" style={{ maxWidth: 560, margin: '0 auto', padding: 56, textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #81C784, #4CAF50)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>
            <CheckIcon size={36} style={{ color: '#fff' }} />
          </div>
          <h2 style={{ fontSize: 34, marginBottom: 12 }}>Inquiry Received!</h2>
          <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 24 }}>
            Thank you for the details, {BUSINESS.ownerShort} will review your vision and reach out
            within 24 hours at <strong>{BUSINESS.phone}</strong> or <strong>{BUSINESS.email}</strong>.
            Because you provided everything upfront, there's minimal back-and-forth — we go straight to designing.
          </p>
          <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Submit Another Inquiry</button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">Custom Cake Inquiry Engine</span>
          <h2>Tell Us Everything — Once</h2>
          <p>
            Designed to cut back-and-forth by 90%. Share your vision, details, and logistics in one pass
            and Kim will respond with a tailored quote.
          </p>
        </div>

        <form className="glass form-card" onSubmit={submit}>
          {/* Essential details */}
          <div className="form-section-title"><CakeIcon size={20} /> Essential Details</div>
          <div className="form-grid">
            <div className="form-field">
              <label>Cake Type <span className="req">*</span></label>
              <select value={type} onChange={(e) => setType(e.target.value)} required>
                {CAKE_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label>Total Servings / Guest Count <span className="req">*</span></label>
              <input type="number" min="1" placeholder="e.g. 75" value={servings} onChange={(e) => setServings(e.target.value)} required />
            </div>
            <div className="form-field full">
              <label>Flavor Preference <span className="req">*</span></label>
              <select value={flavor} onChange={(e) => setFlavor(e.target.value)} required>
                {FLAVORS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>

          {/* Design & theme */}
          <div className="form-section-title" style={{ marginTop: 32 }}><UploadIcon size={20} /> Design &amp; Theme</div>
          <div className="form-grid">
            <div className="form-field full">
              <label>Theme / Design Description <span className="req">*</span></label>
              <textarea
                placeholder="Describe colors, mood, occasion, inspo references... e.g. 'Blue geode semi-naked cake with gold leaf for a 30th birthday'"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                required
              />
            </div>
            <div className="form-field full">
              <label>Inspiration Image Upload</label>
              <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} />
              <div
                className={`upload-zone ${fileName ? 'has-file' : ''}`}
                onClick={() => fileRef.current?.click()}
              >
                {fileName ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'var(--pink-600)', fontWeight: 600 }}>
                    <CheckIcon size={18} /> {fileName}
                  </span>
                ) : (
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <UploadIcon size={28} />
                    Click to upload a mockup or inspiration photo
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Dietary */}
          <div className="form-section-title" style={{ marginTop: 32 }}><CheckIcon size={20} /> Dietary Restrictions</div>
          <div className="toggle-group">
            <button type="button" className={`toggle ${toggles.allergies ? 'on' : ''}`} onClick={() => flip('allergies')}>Allergies</button>
            <button type="button" className={`toggle ${toggles.glutenFree ? 'on' : ''}`} onClick={() => flip('glutenFree')}>Gluten-Free</button>
            <button type="button" className={`toggle ${toggles.vegan ? 'on' : ''}`} onClick={() => flip('vegan')}>Vegan</button>
          </div>
          {toggles.allergies && (
            <div className="form-field" style={{ marginTop: 16 }}>
              <label>Specify Allergies</label>
              <input type="text" placeholder="e.g. nuts, dairy, eggs..." value={allergyText} onChange={(e) => setAllergyText(e.target.value)} />
            </div>
          )}

          {/* Event info */}
          <div className="form-section-title" style={{ marginTop: 32 }}><CalendarIcon size={20} /> Event Info</div>
          <div className="form-grid">
            <div className="form-field">
              <label>Event Date <span className="req">*</span></label>
              <input type="date" value={eventDate} min={new Date().toISOString().split('T')[0]} onChange={(e) => setEventDate(e.target.value)} required />
            </div>
            <div className="form-field">
              <label>Delivery Address</label>
              <input type="text" placeholder="Leave blank for pickup at 4005 Flat Top Ct" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="form-field full">
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={setup} onChange={(e) => setSetup(e.target.checked)} style={{ width: 18, height: 18 }} />
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><TruckIcon size={18} /> Setup Required at Venue</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 32 }}>
            <CheckIcon size={18} /> Send Inquiry to Kim
          </button>
        </form>
      </section>
    </div>
  )
}
