import './App.css'

function App() {
  return (
    <div className="app-container">
      <main className="hero-content">
        <h1 className="title">Elevate Your Web</h1>
        <p className="subtitle">
          Experience the ultimate front-end environment combining the blazing fast speed of Vite, the power of React, and a stunning aesthetic design.
        </p>
        <button className="cta-button">
          Get Started Now
        </button>
      </main>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Lightning Fast</h3>
          <p>Powered by Vite for an instant server start and unimaginably fast HMR.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎨</div>
          <h3>Premium Aesthetics</h3>
          <p>Glassmorphism, refined typography, and smooth micro-animations built-in.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚛️</div>
          <h3>Modern React</h3>
          <p>Type-safe component-driven architecture ready to scale anywhere.</p>
        </div>
      </div>
    </div>
  )
}

export default App
