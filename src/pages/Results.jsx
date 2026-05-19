import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { SKIN_TYPES, PRODUCTS } from '../data/skincareData.js'
import '../styles/Results.css'

function Results({ skinType }) {
  const [tier, setTier] = useState('budget')

  // if user lands here without taking quiz, send them back
  if (!skinType) return <Navigate to="/quiz" replace />

  const type = SKIN_TYPES[skinType]
  const products = PRODUCTS[skinType]

  return (
    <section className="results-section">
      <div className="container">

        {/* ---------- HEADER ---------- */}
        <div className={`result-header tone-${type.color}`}>
          <span className="eyebrow">Your skin type is</span>
          <h1 className="result-title">
            <span className="result-emoji">{type.emoji}</span>
            {type.name}
          </h1>
          <p className="result-desc">{type.description}</p>
        </div>

        {/* ---------- WHAT YOUR SKIN LOOKS LIKE ---------- */}
        <div className="result-grid">
          <div className="characteristics-card">
            <h3>What your skin looks like</h3>
            <ul className="char-list">
              {type.characteristics.map((c) => (
                <li key={c}>
                  <span className="check">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="ingredients-card">
            <h3>Key ingredients for you</h3>
            <div className="ing-pills">
              {type.ingredients.map((ing) => (
                <span className="ing-pill" key={ing}>{ing}</span>
              ))}
            </div>
            <h4>What to avoid</h4>
            <ul className="avoid-list">
              {type.avoid.map((a) => <li key={a}>⚠ {a}</li>)}
            </ul>
          </div>
        </div>

        {/* ---------- YOUR ROUTINE ---------- */}
        <div className="result-section">
          <h2 className="result-section-title">Your daily routine</h2>
          <p className="result-section-sub">
            Follow these steps in order. Start with 2–3 and add more as your skin adjusts.
          </p>

          <div className="routine-numbered">
            {type.routine.map((step, i) => (
              <div className="routine-num-card" key={i}>
                <div className="num-bubble">{String(i + 1).padStart(2, '0')}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- PRODUCTS ---------- */}
        <div className="result-section">
          <h2 className="result-section-title">Products picked for you</h2>
          <p className="result-section-sub">
            Click out to shop. We don't earn commission — just sharing what works.
          </p>

          <div className="tier-toggle">
            <button
              className={`tier-btn ${tier === 'budget' ? 'is-active' : ''}`}
              onClick={() => setTier('budget')}
            >
              💸 Budget Picks
              <span>Drugstore & affordable</span>
            </button>
            <button
              className={`tier-btn ${tier === 'luxury' ? 'is-active' : ''}`}
              onClick={() => setTier('luxury')}
            >
              ✨ Luxury Picks
              <span>High-end & investment</span>
            </button>
          </div>

          <div className="products-grid" key={tier}>
            {products[tier].map((product) => (
              <a
                key={product.name}
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="product-card"
              >
                <div className="product-step">{product.step}</div>
                <h4>{product.name}</h4>
                <div className="product-bottom">
                  <span className="product-price">{product.price}</span>
                  <span className="product-shop">Shop →</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ---------- CTA ---------- */}
        <div className="result-actions">
          <Link to="/tips" className="btn btn-primary">See Tips & Habits →</Link>
          <Link to="/breakouts" className="btn btn-outline">Why am I breaking out?</Link>
          <Link to="/quiz" className="btn btn-secondary">Retake the Quiz</Link>
        </div>
      </div>
    </section>
  )
}

export default Results
