import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QUIZ_QUESTIONS } from '../data/skincareData.js'
import '../styles/Quiz.css'

function Quiz({ onComplete }) {
  const [current, setCurrent] = useState(0)
  const [scores, setScores] = useState({
    oily: 0, dry: 0, normal: 0, combination: 0, acne_prone: 0, aging: 0
  })
  const [selectedOption, setSelectedOption] = useState(null)
  const navigate = useNavigate()

  const question = QUIZ_QUESTIONS[current]
  const progress = ((current) / QUIZ_QUESTIONS.length) * 100

  const handleAnswer = (option, idx) => {
    setSelectedOption(idx)

    // small delay so user sees the selection animate
    setTimeout(() => {
      const newScores = { ...scores }
      for (const [type, weight] of Object.entries(option.weights)) {
        newScores[type] = (newScores[type] || 0) + weight
      }
      setScores(newScores)

      if (current < QUIZ_QUESTIONS.length - 1) {
        setCurrent(current + 1)
        setSelectedOption(null)
      } else {
        // determine final winner
        const winner = Object.entries(newScores).sort((a, b) => b[1] - a[1])[0][0]
        onComplete(winner)
        navigate('/results')
      }
    }, 350)
  }

  const goBack = () => {
    if (current > 0) {
      setCurrent(current - 1)
      setSelectedOption(null)
    }
  }

  return (
    <section className="quiz-section">
      <div className="container quiz-container">

        {/* progress bar */}
        <div className="quiz-progress">
          <div className="progress-meta">
            <span>Question {current + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* question card */}
        <div className="quiz-card" key={current}>
          <span className="eyebrow">The skin quiz</span>
          <h2 className="quiz-question">{question.question}</h2>

          <div className="options-list">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-btn ${selectedOption === idx ? 'is-selected' : ''}`}
                onClick={() => handleAnswer(option, idx)}
                disabled={selectedOption !== null}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{option.text}</span>
                <span className="option-arrow">→</span>
              </button>
            ))}
          </div>

          <div className="quiz-nav">
            <button
              className="btn btn-outline back-btn"
              onClick={goBack}
              disabled={current === 0}
            >
              ← Back
            </button>
            <p className="quiz-hint">
              Pick the option that's most often true for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Quiz
