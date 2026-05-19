import { useState } from 'react'
import { BREAKOUT_ZONES } from '../data/skincareData.js'
import { Link } from 'react-router-dom'
import '../styles/Breakouts.css'

function Breakouts() {
  const [activeZone, setActiveZone] = useState(0)
  const zone = BREAKOUT_ZONES[activeZone]

  return (
    <section className="breakouts-section">
      <div className="container">

        {/* HEADER */}
        <div className="break-header">
          <span className="eyebrow">Decode your breakouts</span>
          <h1>Where you break out tells you why.</h1>
          <p>Hover or tap a zone on the face map to learn what might be triggering your breakouts there — and what to do about it.</p>
        </div>

        {/* FACE MAP + INFO */}
        <div className="face-map-grid">
          {/* SVG face map */}
          <div className="face-wrap">
            <svg viewBox="0 0 400 480" className="face-svg" xmlns="http://www.w3.org/2000/svg">
              {/* face outline */}
              <ellipse cx="200" cy="240" rx="140" ry="180" fill="#fff8f2" stroke="#15484C" strokeWidth="2.5" />

              {/* hair */}
              <path d="M 80 180 Q 90 60 200 50 Q 310 60 320 180 Q 300 120 200 110 Q 100 120 80 180 Z" fill="#A6480A" opacity="0.85"/>

              {/* eyes */}
              <ellipse cx="155" cy="220" rx="10" ry="5" fill="#15484C" />
              <ellipse cx="245" cy="220" rx="10" ry="5" fill="#15484C" />

              {/* nose */}
              <path d="M 200 235 L 192 285 L 208 285 Z" fill="none" stroke="#15484C" strokeWidth="1.5" />

              {/* mouth */}
              <path d="M 175 330 Q 200 345 225 330" fill="none" stroke="#15484C" strokeWidth="2" strokeLinecap="round" />

              {/* ===== ZONE 0: FOREHEAD ===== */}
              <ellipse
                cx="200" cy="170" rx="70" ry="28"
                className={`zone ${activeZone === 0 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(0)}
                onClick={() => setActiveZone(0)}
              />
              <text x="200" y="175" textAnchor="middle" className="zone-num" pointerEvents="none">1</text>

              {/* ===== ZONE 1: BETWEEN BROWS ===== */}
              <ellipse
                cx="200" cy="205" rx="18" ry="10"
                className={`zone ${activeZone === 1 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(1)}
                onClick={() => setActiveZone(1)}
              />
              <text x="200" y="210" textAnchor="middle" className="zone-num" pointerEvents="none">2</text>

              {/* ===== ZONE 2: CHEEKS ===== */}
              <ellipse
                cx="125" cy="280" rx="28" ry="35"
                className={`zone ${activeZone === 2 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(2)}
                onClick={() => setActiveZone(2)}
              />
              <ellipse
                cx="275" cy="280" rx="28" ry="35"
                className={`zone ${activeZone === 2 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(2)}
                onClick={() => setActiveZone(2)}
              />
              <text x="125" y="285" textAnchor="middle" className="zone-num" pointerEvents="none">3</text>
              <text x="275" y="285" textAnchor="middle" className="zone-num" pointerEvents="none">3</text>

              {/* ===== ZONE 3: NOSE ===== */}
              <ellipse
                cx="200" cy="265" rx="15" ry="25"
                className={`zone ${activeZone === 3 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(3)}
                onClick={() => setActiveZone(3)}
              />
              <text x="200" y="270" textAnchor="middle" className="zone-num" pointerEvents="none">4</text>

              {/* ===== ZONE 4: AROUND MOUTH & CHIN ===== */}
              <ellipse
                cx="200" cy="360" rx="50" ry="28"
                className={`zone ${activeZone === 4 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(4)}
                onClick={() => setActiveZone(4)}
              />
              <text x="200" y="365" textAnchor="middle" className="zone-num" pointerEvents="none">5</text>

              {/* ===== ZONE 5: JAWLINE ===== */}
              <path
                d="M 90 350 Q 95 410 200 420 Q 305 410 310 350 Q 290 405 200 408 Q 110 405 90 350 Z"
                className={`zone ${activeZone === 5 ? 'active' : ''}`}
                onMouseEnter={() => setActiveZone(5)}
                onClick={() => setActiveZone(5)}
              />
              <text x="200" y="408" textAnchor="middle" className="zone-num" pointerEvents="none">6</text>
            </svg>
          </div>

          {/* Active info panel */}
          <div className="zone-info" key={activeZone}>
            <span className="zone-tag">Zone {activeZone + 1}</span>
            <h2>{zone.zone}</h2>

            <div className="zone-block">
              <h4>What's probably causing it</h4>
              <p>{zone.causes}</p>
            </div>

            <div className="zone-block tip-block">
              <h4>What to try</h4>
              <p>{zone.tip}</p>
            </div>

            <div className="zone-pager">
              {BREAKOUT_ZONES.map((_, i) => (
                <button
                  key={i}
                  className={`pager-dot ${activeZone === i ? 'is-active' : ''}`}
                  onClick={() => setActiveZone(i)}
                  aria-label={`Zone ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* GENERAL CAUSES */}
        <div className="general-causes">
          <h2 className="block-title">Common breakout triggers</h2>
          <p className="block-sub">These affect everyone, no matter where your pimples show up.</p>

          <div className="causes-grid">
            <div className="cause-card"><span>😴</span><h4>Not enough sleep</h4><p>Cortisol spikes and skin repair slows. Aim for 7+ hours.</p></div>
            <div className="cause-card"><span>🍔</span><h4>High-sugar diet</h4><p>Sugar spikes inflammation and can trigger acne. Cut back on processed snacks.</p></div>
            <div className="cause-card"><span>📱</span><h4>Dirty phone</h4><p>You press oil and bacteria onto your cheek every call. Wipe daily.</p></div>
            <div className="cause-card"><span>💧</span><h4>Dehydration</h4><p>When skin is dry, it produces more oil to compensate. Drink water.</p></div>
            <div className="cause-card"><span>😰</span><h4>Stress</h4><p>Cortisol drives oil production. Even short walks help.</p></div>
            <div className="cause-card"><span>🛏</span><h4>Dirty pillowcase</h4><p>Oils, bacteria, and product residue build up fast. Change 2x per week.</p></div>
            <div className="cause-card"><span>🥛</span><h4>Dairy</h4><p>Hormones in dairy can trigger acne for some people. Test by cutting it for 30 days.</p></div>
            <div className="cause-card"><span>💄</span><h4>Old makeup</h4><p>Bacteria builds up in foundation and brushes. Clean weekly, toss every 6–12 months.</p></div>
          </div>
        </div>

        {/* CTA */}
        <div className="break-cta">
          <h3>Still breaking out?</h3>
          <p>Find out your skin type and get a routine made for it.</p>
          <Link to="/quiz" className="btn btn-primary">Take the Quiz →</Link>
        </div>
      </div>
    </section>
  )
}

export default Breakouts
