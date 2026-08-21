import { BUSINESS } from '../data'
import { FacebookIcon, InstagramIcon, PhoneIcon, MailIcon, PinIcon, ClockIcon } from './Icons'
import type { Page } from './Navbar'

type Props = { onNavigate: (p: Page) => void }

export default function Footer({ onNavigate }: Props) {
  const go = (p: Page) => {
    onNavigate(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner glass">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-brand">
                <img src={BUSINESS.logo} alt="Kim's Kakes logo" />
                <span className="name">Kim's Kakes</span>
              </div>
              <p>
                Elite custom home bakery by HBO Max <em>Baketopia</em> contestant Kimberly Suddith.
                Baking your vision to life from Weatherford, Texas.
              </p>
              <div className="social-row" style={{ marginTop: 18 }}>
                <a className="social-btn" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon size={20} />
                </a>
                <a className="social-btn" href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={20} />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Explore</h5>
              <ul>
                <li><a onClick={() => go('home')}>Home</a></li>
                <li><a onClick={() => go('menu')}>Ready-to-Order Menu</a></li>
                <li><a onClick={() => go('custom')}>Custom Cake Inquiry</a></li>
                <li><a onClick={() => go('about')}>About Kim</a></li>
                <li><a onClick={() => go('contact')}>Contact &amp; Map</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Reach Us</h5>
              <ul>
                <li><a href={BUSINESS.phoneHref} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><PhoneIcon size={16} /> {BUSINESS.phone}</a></li>
                <li><a href={`mailto:${BUSINESS.email}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><MailIcon size={16} /> {BUSINESS.email}</a></li>
                <li><a style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}><PinIcon size={16} /> {BUSINESS.address}</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Hours</h5>
              <p style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <ClockIcon size={16} /> {BUSINESS.hours}
              </p>
              <div style={{ marginTop: 16 }}>
                <div className="footer-col">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <span style={{ color: '#FFC107', fontSize: 18 }}>★★★★★</span>
                    <strong style={{ fontSize: 15 }}>4.9 / 5</strong>
                  </div>
                  <p style={{ fontSize: 13 }}>Rated by delighted clients on Yelp</p>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Kim's Kakes, LLC. Weatherford, Texas. All rights reserved.</p>
            <p className="powered">Powered By <a href={BUSINESS.poweredBy} target="_blank" rel="noopener noreferrer">Chakar Randhawa</a></p>
          </div>
        </div>
      </div>
    </footer>
  )
}
