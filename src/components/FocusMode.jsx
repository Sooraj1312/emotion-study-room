import { useState, useEffect } from 'react'

export default function FocusMode() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'f' && e.ctrlKey) {
        e.preventDefault()
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <button
      onClick={toggleFullscreen}
      className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/20 transition"
    >
      {isFullscreen ? '🖥️ Exit Fullscreen' : '🖥️ Focus Mode'}
    </button>
  )
}