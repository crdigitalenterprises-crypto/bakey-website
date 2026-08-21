import { useEffect, useState } from 'react'
import { BUSINESS, HERO_SLIDES, DESIGN_CATEGORIES } from '../data'
import {
  CakeIcon, GiftIcon, GemIcon, SparkleIcon, LeafIcon, FlowerIcon,
  RattleIcon, SquareIcon, StarIcon, TrophyIcon, ChevronRight, CheckIcon, HeartIcon,
} from '../components/Icons'
import type { Page } from '../components/Navbar'

type Props = { onNavigate: (p: Page) => void }

const ICONS: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  cake: CakeIcon, gift: GiftIcon, gem: GemIcon, sparkle: SparkleIcon,
  leaf: LeafIcon, flower: FlowerIcon, rattle: RattleIcon, square: SquareIcon,
}

export default function HomePage({ onNavigate }: Props) {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="page">
      {/* Hero */}
      <section className="container" style={{ paddingTop: 30 }}>
        <div className="hero glass">
          <div className="hero-slider">
            {HERO_SLIDES.map((src, i) => (
              <div
                key={i}
                className={`hero-slide ${i === slide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${src})` }}
              />
            ))}
          </div>
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="celeb-badge">
              <TrophyIcon size={16} /> HBO Max Baketopia Contestant · 2020
            </div>
            <h1>Baking Your <span className="accent">Vision</span> To Life</h1>
            <p>
              Custom wedding cakes, themed celebrations, and buttercream artistry by
              Kimberly Suddith — Weatherford's celebrated home baker and TV personality.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => onNavigate('custom')}>
                Get a Free Quote <ChevronRight size={18} />
              </button>
              <button className="btn btn-ghost" onClick={() => onNavigate('menu')}>
                View Ready Menu
              </button>
            </div>
          </div>
          <div className="hero-dots">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === slide ? 'active' : ''}`}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="container" style={{ marginTop: 30 }}>
        <div className="trust-bar glass">
          <div className="trust-item">
            <StarIcon size={28} className="star" />
            <div>
              <div className="num">4.9<span style={{ fontSize: 16, color: 'var(--muted)' }}>/5</span></div>
              <div className="label">Yelp Rating</div>
            </div>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <TrophyIcon size={26} style={{ color: 'var(--blue-400)' }} />
            <div>
              <div className="num">TV</div>
              <div className="label">HBO Max Baketopia</div>
            </div>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <HeartIcon size={26} style={{ color: 'var(--pink-400)' }} />
            <div>
              <div className="num">100%</div>
              <div className="label">Home-Baked Fresh</div>
            </div>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <CakeIcon size={26} style={{ color: 'var(--pink-400)' }} />
            <div>
              <div className="num">Daily</div>
              <div className="label">9 AM – 9 PM</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / intro */}
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">The Kim's Kakes Difference</span>
          <h2>Every Cake Tells a Story</h2>
          <p>
            From crystalline geode cakes to hand-piped buttercream succulents, Kim turns
            your celebration into an edible masterpiece — baked fresh, designed with intention.
          </p>
        </div>

        <div className="cards-grid cards-3">
          <div className="feature-card glass">
            <div className="feature-icon"><GemIcon size={26} /></div>
            <h3>Signature Geode Cakes</h3>
            <p>The iconic Blue Geode cake that helped put Kim on the map — rock-candy crystals meet flawless buttercream for a showstopping centerpiece.</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon"><FlowerIcon size={26} /></div>
            <h3>Buttercream Succulents</h3>
            <p>Custom-piped buttercream succulents and florals so lifelike, guests do a double-take. Each one piped by hand, no fondant shortcuts.</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon"><TrophyIcon size={26} /></div>
            <h3>TV-Tested Artistry</h3>
            <p>Kim competed on HBO Max's Baketopia (2020), bringing competition-grade technique and creativity to every custom order in Weatherford.</p>
          </div>
        </div>
      </section>

      {/* Design categories */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">Signature Designs</span>
          <h2>What Kim Creates</h2>
          <p>Explore the design categories that make Kim's Kakes Weatherford's go-to custom bakery.</p>
        </div>

        <div className="cards-grid cards-3">
          {DESIGN_CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon] || CakeIcon
            return (
              <div key={c.name} className="feature-card glass" style={{ flexDirection: 'row', alignItems: 'center', gap: 18, padding: '24px 26px' }}>
                <div className="feature-icon" style={{ flexShrink: 0 }}><Icon size={24} /></div>
                <h3 style={{ fontSize: 18 }}>{c.name}</h3>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA band */}
      <section className="container" style={{ paddingBottom: 80 }}>
        <div className="glass" style={{ padding: '56px 48px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,227,236,0.7), rgba(227,242,253,0.7))' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 14 }}>Ready to bring your cake dream to life?</h2>
          <p style={{ color: 'var(--ink-soft)', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.6 }}>
            Tell Kim your vision and she'll handle the rest — from flavor science to the final flourish.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => onNavigate('custom')}>
              Start a Custom Quote <ChevronRight size={18} />
            </button>
            <button className="btn btn-soft" onClick={() => onNavigate('menu')}>
              <CheckIcon size={18} /> Order Ready-Made Treats
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
