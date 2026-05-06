import { useState, useEffect, useCallback } from 'react'
import './App.css'
import CatCard from './component/CatCard'
import catData from '../data.json'

function App() {
  const [currentCat, setCurrentCat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const fetchRandomCat = useCallback(() => {
    if (isAnimating) return;
    
    setLoading(true)
    setError(null)
    setIsAnimating(true)

    try {
      const allCats = catData?.data?.data;
      if (allCats && allCats.length > 0) {
        // Pick a random cat
        const randomIndex = Math.floor(Math.random() * allCats.length);
        const selectedCat = allCats[randomIndex];
        
        // Timeout to allow exit animation to play, then set new cat
        setTimeout(() => {
          setCurrentCat(selectedCat);
          setLoading(false);
          // End animation state after enter animation completes
          setTimeout(() => setIsAnimating(false), 500); 
        }, 300);
        
      } else {
        throw new Error('No cats found in the database')
      }
    } catch (err) {
      console.error('Data load error:', err)
      setError(err.message || 'Something went wrong while loading the kitties.')
      setLoading(false)
      setIsAnimating(false)
    }
  }, [isAnimating])

  useEffect(() => {
    fetchRandomCat()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="app-wrapper dual-tone-theme">
      <div className="app-container">
        <header className="app-header">
          <h1 className="title">Feline Finder</h1>
          <p className="subtitle">Discover beautiful breeds, one cat at a time.</p>
        </header>

        <main className="content single-view-container">
          {error && (
            <div className="glass-card error-card">
              <div className="error-icon">😿</div>
              <h3>Oops! Something went wrong</h3>
              <p className="error-message">{error}</p>
              <button onClick={() => {setIsAnimating(false); fetchRandomCat()}} className="primary-btn">Try Again</button>
            </div>
          )}

          {!error && (
            <div className={`featured-wrapper ${loading ? 'exiting' : 'entering'}`}>
              {currentCat && <CatCard cat={currentCat} />}
            </div>
          )}
        </main>

        <footer className="app-footer">
          <button 
            onClick={fetchRandomCat} 
            className="primary-btn discover-btn"
            disabled={loading || isAnimating}
          >
            {loading ? (
              <span className="loading-spinner"></span>
            ) : (
              <>
                <span className="button-icon">✨</span>
                <span>Discover Another Cat</span>
              </>
            )}
          </button>
        </footer>
      </div>
    </div>
  )
}

export default App
