import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Quiz from './pages/Quiz.jsx'
import Results from './pages/Results.jsx'
import Tips from './pages/Tips.jsx'
import Breakouts from './pages/Breakouts.jsx'
import { useState } from 'react'

function App() {
  // share quiz result across pages without extra dependencies
  const [skinType, setSkinType] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz onComplete={setSkinType} />} />
          <Route path="/results" element={<Results skinType={skinType} />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/breakouts" element={<Breakouts />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
