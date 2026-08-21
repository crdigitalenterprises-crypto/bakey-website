import { BUSINESS } from '../data'
import { TrophyIcon, HeartIcon, CakeIcon, GemIcon, FlowerIcon, StarIcon, ChevronRight } from '../components/Icons'
import type { Page } from '../components/Navbar'

type Props = { onNavigate: (p: Page) => void }

export default function AboutPage({ onNavigate }: Props) {
  return (
    <div className="page">
      <section className="section container">
        <div className="about-hero">
          <div className="about-img">
            <img
              src="https://images.pexels.com/photos/5964621/pexels-photo-5964621.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Kimberly Suddith, baker"
            />
          </div>
          <div className="about-text">
            <div className="celeb-badge">
              <TrophyIcon size={16} /> HBO Max Baketopia · Season 1 (2020)
            </div>
            <h2>Meet Kimberly Suddith</h2>
            <p>
              Kim is the heart and hands behind Kim's Kakes — a custom home bakery serving
              Weatherford, Texas and the surrounding Parker County community. What began as
              baking for family and friends blossomed into a full-fledged artistry practice,
              culminating in a coveted spot as a contestant on HBO Max's <em>Baketopia</em> in 2020.
            </p>
            <p>
              On the show, Kim proved she could deliver showstopping desserts under the pressure
              of national television. Today, she brings that same competition-grade technique,
              precision, and creativity to every custom order that leaves her Weatherford kitchen.
            </p>
            <p>
              From crystalline Blue Geode cakes to hand-piped buttercream succulents and viral
              Mini Bento cakes, Kim's signature is detail — edible art that tastes as remarkable
              as it looks.
            </p>
            <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => onNavigate('custom')}>
              Work With Kim <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">The Journey</span>
          <h2>From Home Kitchen to Television</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item glass">
            <div className="timeline-dot" />
            <div>
              <h4>The First Layer</h4>
              <p>Kim started baking for family celebrations, discovering a natural talent for flavor pairing and decorative piping that friends couldn't stop talking about.</p>
            </div>
          </div>
          <div className="timeline-item glass">
            <div className="timeline-dot" />
            <div>
              <h4>Turning Passion Into a Bakery</h4>
              <p>Demand grew beyond word-of-mouth. Kim's Kakes was born as a custom home bakery in Weatherford, TX, specializing in bespoke celebration cakes.</p>
            </div>
          </div>
          <div className="timeline-item glass">
            <div className="timeline-dot" />
            <div>
              <h4>Baketopia — HBO Max (2020)</h4>
              <p>Kim earned a contestant spot on HBO Max's baking competition series <em>Baketopia</em>, putting her artistry on a national stage and sharpening her ability to deliver under pressure.</p>
            </div>
          </div>
          <div className="timeline-item glass">
            <div className="timeline-dot" />
            <div>
              <h4>Weatherford's Go-To Custom Bakery</h4>
              <p>Today, Kim's Kakes boasts a 4.9/5 Yelp rating and a loyal North Texas following — known for geode cakes, themed birthdays, buttercream succulents, and rice krispie treats.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature strengths */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">Signature Strengths</span>
          <h2>What Sets Kim Apart</h2>
        </div>
        <div className="cards-grid cards-3">
          <div className="feature-card glass">
            <div className="feature-icon"><GemIcon size={26} /></div>
            <h3>Competition Technique</h3>
            <p>Baketopia-honed skills mean your cake is built to TV standards — structurally sound, visually flawless, and flavor-forward.</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon"><FlowerIcon size={26} /></div>
            <h3>Hand-Piped Artistry</h3>
            <p>Every succulent, flower, and flourish is piped by hand. No mass production, no fondant shortcuts — just patient, detailed craft.</p>
          </div>
          <div className="feature-card glass">
            <div className="feature-icon"><HeartIcon size={26} /></div>
            <h3>Made With Care</h3>
            <p>As a home bakery, every order gets personal attention. Kim knows your story, your event, and your vision before the first layer is baked.</p>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="container" style={{ paddingBottom: 80 }}>
        <div className="trust-bar glass" style={{ marginBottom: 0 }}>
          <div className="trust-item">
            <StarIcon size={28} className="star" />
            <div><div className="num">4.9</div><div className="label">Yelp Rating</div></div>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <TrophyIcon size={26} style={{ color: 'var(--blue-400)' }} />
            <div><div className="num">2020</div><div className="label">Baketopia TV</div></div>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <CakeIcon size={26} style={{ color: 'var(--pink-400)' }} />
            <div><div className="num">9–9</div><div className="label">Open Daily</div></div>
          </div>
        </div>
      </section>
    </div>
  )
}
