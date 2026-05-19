import { Link } from 'react-router-dom'
import { ROUTINE_STEPS, INGREDIENTS } from '../data/skincareData.js'
import '../styles/Home.css'

function Home() {
  return (
    <>
      {/* ============================================
          HERO
          ============================================ */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Your skincare, simplified</span>
            <h1 className="hero-title">
              Find your skin type.<br />
              <em>Glow on any budget.</em>
            </h1>
            <p className="hero-subtitle">
              Take a quick quiz and get a custom routine, product picks at every price point,
              and answers to why your skin breaks out where it does.
            </p>
            <div className="hero-cta">
              <Link to="/quiz" className="btn btn-primary">
                Take the Quiz →
              </Link>
              <Link to="/tips" className="btn btn-outline">
                Browse Tips
              </Link>
            </div>

            <div className="hero-meta">
              <div><strong>6</strong><span>skin types covered</span></div>
              <div><strong>$7+</strong><span>budget picks</span></div>
              <div><strong>10</strong><span>ingredient guides</span></div>
            </div>
          </div>

          {/* Decorative serum bottles inspired by reference images */}
          <div className="hero-art">
            <SerumBottle color="bubblegum" rotate="-8deg" delay="0s" label="Oily" />
            <SerumBottle color="marigold" rotate="6deg" delay="0.15s" label="Dry" />
            <SerumBottle color="lagoon" rotate="-3deg" delay="0.3s" label="Normal" />
            <SerumBottle color="malachite" rotate="9deg" delay="0.45s" label="Combo" />
          </div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS
          ============================================ */}
      <section className="section how-it-works">
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', textAlign: 'center', marginBottom: '1rem' }}>
            How it works
          </span>
          <h2 className="section-title">Three steps to better skin</h2>
          <p className="section-subtitle">
            No more guessing in the beauty aisle. GlowGuide tells you exactly what your skin needs.
          </p>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3>Take the quiz</h3>
              <p>Seven quick questions about how your skin actually behaves day-to-day.</p>
            </div>
            <div className="step-card">
              <div className="step-num">02</div>
              <h3>Get your skin type</h3>
              <p>We match you to one of six profiles with a full breakdown and routine.</p>
            </div>
            <div className="step-card">
              <div className="step-num">03</div>
              <h3>Shop your way</h3>
              <p>Real product picks at both drugstore and luxury price points. Link out and shop.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          ROUTINE PREVIEW
          ============================================ */}
      <section className="section routine-preview">
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', textAlign: 'center', marginBottom: '1rem' }}>
            The basics
          </span>
          <h2 className="section-title">How to layer your skincare</h2>
          <p className="section-subtitle">
            The order matters. Thinnest to thickest, with SPF always at the end of your morning.
          </p>

          <div className="routine-list">
            {ROUTINE_STEPS.map((step, i) => (
              <div className="routine-item" key={step.step} style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="routine-step-num">{step.step}</div>
                <div className="routine-step-body">
                  <h4>{step.name}</h4>
                  <p>{step.purpose}</p>
                </div>
                <div className="routine-time">{step.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          INGREDIENT QUICK GUIDE
          ============================================ */}
      <section className="section ingredients-preview">
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', textAlign: 'center', marginBottom: '1rem' }}>
            Ingredient cheat sheet
          </span>
          <h2 className="section-title">Know what's in your bottle</h2>
          <p className="section-subtitle">
            The same five ingredients show up in nearly every skincare product. Here's what they do.
          </p>

          <div className="ingredients-grid">
            {INGREDIENTS.slice(0, 6).map((ing) => (
              <div className="ingredient-card" key={ing.name}>
                <h4>{ing.name}</h4>
                <p className="ing-when">Best used: <strong>{ing.when}</strong></p>
                <ul>
                  {ing.helps.map(h => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="section final-cta">
        <div className="container">
          <div className="final-cta-box">
            <h2>Ready to know your skin?</h2>
            <p>Two minutes, seven questions, a personalized routine waiting at the end.</p>
            <Link to="/quiz" className="btn btn-primary">Start the Quiz →</Link>
          </div>
        </div>
      </section>
    </>
  )
}

/* ----- Decorative serum bottle SVG ----- */
function SerumBottle({ color, rotate, delay, label }) {
  const palette = {
    bubblegum: { fill: '#F66483', light: '#fbc9d6' },
    marigold: { fill: '#C877BF', light: '#f4e4f1' },
    lagoon: { fill: '#30B8B2', light: '#b9e8e3' },
    malachite: { fill: '#15484C', light: '#d7e4e4' },
  }
  const c = palette[color]

  return (
    <div
      className="serum-wrap"
      style={{ transform: `rotate(${rotate})`, animationDelay: delay }}
    >
      <svg viewBox="0 0 80 130" className="serum-svg">
        {/* dropper cap */}
        <rect x="30" y="2" width="20" height="14" rx="3" fill="#fff" stroke={c.fill} strokeWidth="2" />
        <rect x="34" y="14" width="12" height="10" fill={c.fill} />
        {/* bottle */}
        <rect x="20" y="22" width="40" height="65" rx="6" fill="#fff" stroke={c.fill} strokeWidth="2.5" />
        {/* liquid */}
        <path
          d="M22 55 Q40 50 58 55 L58 83 Q58 85 56 85 L24 85 Q22 85 22 83 Z"
          fill={c.fill}
          opacity="0.9"
        />
        {/* shine */}
        <ellipse cx="29" cy="65" rx="2.5" ry="6" fill="#fff" opacity="0.6" />
        {/* label */}
        <rect x="26" y="92" width="28" height="22" rx="3" fill={c.light} />
        <text x="40" y="106" textAnchor="middle" fontSize="7" fontFamily="Inter" fontWeight="700" fill={c.fill}>
          {label.toUpperCase()}
        </text>
      </svg>
    </div>
  )
}

export default Home
