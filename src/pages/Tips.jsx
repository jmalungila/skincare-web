import { INGREDIENTS, ROUTINE_STEPS, GLOW_HABITS } from '../data/skincareData.js'
import { Link } from 'react-router-dom'
import '../styles/Tips.css'

function Tips() {
  return (
    <section className="tips-section">
      <div className="container">

        {/* HEADER */}
        <div className="tips-header">
          <span className="eyebrow">Skincare 101</span>
          <h1>Tips, habits, and everything in between</h1>
          <p>Bookmark this page — it's everything you wished someone had told you about skincare.</p>
        </div>

        {/* GLOW HABITS */}
        <div className="tips-block">
          <h2 className="block-title">9 daily glow habits</h2>
          <p className="block-sub">Small, repeatable habits that add up to noticeably better skin.</p>

          <div className="habits-grid">
            {GLOW_HABITS.map((h, i) => (
              <div className="habit-card" key={h.habit} style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="habit-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{h.habit}</h3>
                <p>{h.why}</p>
              </div>
            ))}
          </div>
        </div>

        {/* INGREDIENT GUIDE */}
        <div className="tips-block">
          <h2 className="block-title">The full ingredient guide</h2>
          <p className="block-sub">What each ingredient does and when to use it. Mix the wrong ones and you'll wreck your barrier.</p>

          <div className="ing-full-grid">
            {INGREDIENTS.map((ing, i) => (
              <div className="ing-full-card" key={ing.name} style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="ing-full-head">
                  <h3>{ing.name}</h3>
                  <span className={`when-tag when-${ing.when.includes('AM + PM') ? 'both' : ing.when.includes('PM') ? 'pm' : 'am'}`}>
                    {ing.when}
                  </span>
                </div>
                <p className="ing-full-helps-label">Helps with:</p>
                <ul>
                  {ing.helps.map(h => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="mix-warning">
            <strong>⚠ Don't mix these:</strong>
            <span>Retinol + AHA/BHA · Vitamin C + Retinol · Benzoyl Peroxide + Retinol</span>
          </div>
        </div>

        {/* FULL ROUTINE */}
        <div className="tips-block">
          <h2 className="block-title">The full layering order</h2>
          <p className="block-sub">Always go from thinnest to thickest. Wait 30 seconds between layers.</p>

          <div className="layer-list">
            {ROUTINE_STEPS.map((step) => (
              <div className="layer-row" key={step.step}>
                <div className="layer-step">{step.step}</div>
                <div className="layer-info">
                  <h4>{step.name}</h4>
                  <p>{step.purpose}</p>
                </div>
                <div className="layer-time">{step.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="tips-cta">
          <h3>Don't know where you fit?</h3>
          <p>Take the quiz to get a routine tailored to your skin type.</p>
          <Link to="/quiz" className="btn btn-primary">Take the Skin Quiz →</Link>
        </div>
      </div>
    </section>
  )
}

export default Tips
