import { useState } from 'react'
import './App.css'

function App() {
  const [showNothing, setShowNothing] = useState(false)

  return (
    <div className="App">
      <header className="header">
        <nav className="nav">
          <div className="logo">NOTHING</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#buy">Buy</a>
            <a href="#nothing">Nothing</a>
          </div>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              BUY
              <br />
              AND DO
              <br />
              <span className="nothing-text">NOTHING</span>
            </h1>
            <p className="hero-subtitle">
              The coin that does exactly what it says.
              <br />
              Nothing.
            </p>
            <button 
              className="buy-button"
              onClick={() => setShowNothing(!showNothing)}
            >
              {showNothing ? 'Do Nothing' : 'Buy Nothing'}
            </button>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container">
            <h2>What is Nothing?</h2>
            <div className="about-content">
              <div className="about-box">
                <h3>Nothing</h3>
                <p>It's nothing. Literally nothing.</p>
              </div>
              <div className="about-box">
                <h3>No Utility</h3>
                <p>Zero use cases. Zero features. Zero everything.</p>
              </div>
              <div className="about-box">
                <h3>No Roadmap</h3>
                <p>We have no plans. We're doing nothing.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="philosophy">
          <div className="container">
            <h2>The Philosophy</h2>
            <p className="philosophy-text">
              In a world of endless promises, roadmaps, and utility tokens...
              <br />
              <br />
              We offer you <strong>Nothing</strong>.
              <br />
              <br />
              Buy it. Hold it. Do nothing.
              <br />
              <br />
              That's the whole point.
            </p>
          </div>
        </section>

        <section className="cta" id="buy">
          <div className="container">
            <h2>Ready to Do Nothing?</h2>
            <button className="buy-button large">
              Buy Nothing Now
            </button>
            <p className="disclaimer">
              ⚠️ Warning: This coin does absolutely nothing. 
              <br />
              No promises. No utility. Just nothing.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2024 Nothing Coin. We do nothing.</p>
          <div className="social-links">
            <a href="#">Twitter</a>
            <a href="#">Telegram</a>
            <a href="#">Discord</a>
          </div>
        </div>
      </footer>

      {showNothing && (
        <div className="nothing-modal" onClick={() => setShowNothing(false)}>
          <div className="nothing-content">
            <h2>Nothing</h2>
            <p>There's nothing here.</p>
            <p className="small">That's the point.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

