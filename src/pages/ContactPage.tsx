import { BUSINESS } from '../data'
import { PhoneIcon, MailIcon, PinIcon, ClockIcon, FacebookIcon, InstagramIcon, ChevronRight } from '../components/Icons'
import type { Page } from '../components/Navbar'

type Props = { onNavigate: (p: Page) => void }

export default function ContactPage({ onNavigate }: Props) {
  return (
    <div className="page">
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">Contact &amp; Patisserie Map</span>
          <h2>Find Kim's Kakes</h2>
          <p>Reach out by phone, email, or social — or visit the Weatherford kitchen base by appointment.</p>
        </div>

        <div className="contact-grid">
          {/* Info panel */}
          <div className="contact-info glass">
            <div className="contact-row">
              <div className="ico"><PhoneIcon size={22} /></div>
              <div className="info">
                <h4>Phone</h4>
                <p><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><MailIcon size={22} /></div>
              <div className="info">
                <h4>Email</h4>
                <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><PinIcon size={22} /></div>
              <div className="info">
                <h4>Address</h4>
                <p>{BUSINESS.address}</p>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><ClockIcon size={22} /></div>
              <div className="info">
                <h4>Hours</h4>
                <p>{BUSINESS.hours}</p>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <h4 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 14, fontFamily: 'var(--font-body)' }}>Follow Kim's Kakes</h4>
              <div className="social-row">
                <a className="social-btn" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon size={22} />
                </a>
                <a className="social-btn" href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={22} />
                </a>
              </div>
              <div style={{ marginTop: 14, fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <div>Facebook: {BUSINESS.facebookLabel}</div>
                <div>Instagram: {BUSINESS.instagramLabel}</div>
              </div>
            </div>

            <button className="btn btn-primary" style={{ marginTop: 26, width: '100%', justifyContent: 'center' }} onClick={() => onNavigate('custom')}>
              Request a Custom Quote <ChevronRight size={18} />
            </button>
          </div>

          {/* Map */}
          <div className="map-placeholder">
            <div className="map-rings">
              <div className="map-ring" />
              <div className="map-ring" style={{ animationDelay: '1s' }} />
              <div className="map-ring" style={{ animationDelay: '2s' }} />
            </div>
            <div className="map-pin">
              <div className="dot" />
              <div className="label">Kim's Kakes · Weatherford, TX</div>
            </div>
            <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, textAlign: 'center', fontSize: 12, color: 'var(--ink-soft)', background: 'var(--glass-bg-strong)', backdropFilter: 'blur(10px)', padding: '10px 16px', borderRadius: 100 }}>
              Service area: Weatherford &amp; greater Parker County, Texas
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
