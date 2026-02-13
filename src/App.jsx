import { useState, useRef, useEffect } from 'react'
import Confetti from 'react-confetti'
import './App.css'

function App() {
  const [showMeme, setShowMeme] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [hearts, setHearts] = useState([])
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })
  
  const containerRef = useRef(null)
  const noButtonRef = useRef(null)
  const yesButtonRef = useRef(null)
  const contentRef = useRef(null)

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Create floating hearts
  useEffect(() => {
    const newHearts = []
    const heartCount = window.innerWidth <= 768 ? 12 : 20
    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: window.innerWidth <= 768 ? Math.random() * 20 + 10 : Math.random() * 30 + 15,
        delay: Math.random() * 5,
        speed: Math.random() * 3 + 2,
        rotation: Math.random() * 360
      })
    }
    setHearts(newHearts)
  }, [])

  const handleYesClick = () => {
    setShowMeme(true)
    const celebrationHearts = []
    const heartCount = window.innerWidth <= 768 ? 25 : 40
    for (let i = 0; i < heartCount; i++) {
      celebrationHearts.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: window.innerWidth <= 768 ? Math.random() * 25 + 8 : Math.random() * 35 + 10,
        delay: 0,
        speed: Math.random() * 4 + 2,
        rotation: Math.random() * 360
      })
    }
    setHearts(prev => [...prev, ...celebrationHearts])
  }

  const handleNoHover = () => {
    if (!contentRef.current || !noButtonRef.current) return
    
    const container = contentRef.current
    const button = noButtonRef.current
    
    const containerRect = container.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()
    
    const isMobile = window.innerWidth <= 768
    const padding = isMobile ? 5 : 15
    const maxX = Math.max(0, containerRect.width - buttonRect.width - padding * 2)
    const maxY = Math.max(0, containerRect.height - buttonRect.height - padding * 2)
    
    if (maxX <= 0 || maxY <= 0) return
    
    let newX, newY
    let attempts = 0
    const maxAttempts = 20
    
    do {
      newX = Math.random() * maxX
      newY = Math.random() * maxY
      attempts++
      
      if (yesButtonRef.current) {
        const yesRect = yesButtonRef.current.getBoundingClientRect()
        const yesCenterX = yesRect.left + yesRect.width / 2
        const yesCenterY = yesRect.top + yesRect.height / 2
        
        const newCenterX = containerRect.left + newX + buttonRect.width / 2
        const newCenterY = containerRect.top + newY + buttonRect.height / 2
        
        const distance = Math.sqrt(
          Math.pow(newCenterX - yesCenterX, 2) + 
          Math.pow(newCenterY - yesCenterY, 2)
        )
        
        const minDistance = isMobile ? 80 : 120
        if (distance > minDistance) break
      }
    } while (attempts < maxAttempts)
    
    setNoButtonPosition({ 
      x: Math.max(padding, Math.min(newX, maxX)), 
      y: Math.max(padding, Math.min(newY, maxY)) 
    })
  }

  const handleNoClick = (e) => {
    e.preventDefault()
    if (window.innerWidth <= 768) {
      handleNoHover()
    }
  }

  return (
    <div className="app-container">
      {/* Confetti */}
      {showMeme && (
        <Confetti 
          width={windowSize.width} 
          height={windowSize.height}
          numberOfPieces={window.innerWidth <= 768 ? 100 : 200}
          recycle={false}
          colors={['#ff4d8d', '#ff85a2', '#ffb6c1', '#ff69b4', '#ff1493']}
        />
      )}
      
      {/* Floating hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            fontSize: `${heart.size}px`,
            animation: `float ${heart.speed}s ease-in-out ${heart.delay}s infinite`,
            transform: `rotate(${heart.rotation}deg)`,
            opacity: 0.6
          }}
        >
          ❤️
        </div>
      ))}
      
      <div className="content-wrapper" ref={contentRef}>
        {!showMeme ? (
          <>
            <div className="heart-icon">💖</div>
            <h1 className="title">For Edvina 💕</h1>
            <p className="question">
              Will you be my Valentine? 🌹
            </p>
            
            <div className="buttons-container">
              <button
                ref={yesButtonRef}
                className="yes-button"
                onClick={handleYesClick}
              >
                YES! 💝
              </button>
              
              <button
                ref={noButtonRef}
                className="no-button"
                style={{
                  left: window.innerWidth <= 768 ? 'auto' : `${noButtonPosition.x}px`,
                  top: window.innerWidth <= 768 ? 'auto' : `${noButtonPosition.y}px`,
                  position: window.innerWidth <= 768 ? 'relative' : 'absolute'
                }}
                onMouseEnter={window.innerWidth > 768 ? handleNoHover : undefined}
                onClick={handleNoClick}
                onTouchStart={window.innerWidth <= 768 ? handleNoHover : undefined}
              >
                No 😢
              </button>
            </div>
            
            <p className="instruction">
              {window.innerWidth <= 768 
                ? "👆 Tap 'No' - it's shy!" 
                : "👆 Hover over 'No' - it runs away!"}
            </p>
          </>
        ) : (
          <div className="meme-container">
            <div className="heart-icon">🎉</div>
            <h2 className="meme-text">She said YES! 💘</h2>
            <div className="image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop" 
                alt="Celebration" 
                className="meme-image"
                loading="lazy"
              />
            </div>
            <p className="celebration-text">
              You made my day, Edvina! 🌟
            </p>
            <p className="sub-text">
              Can't wait to celebrate with you! 🥂
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App