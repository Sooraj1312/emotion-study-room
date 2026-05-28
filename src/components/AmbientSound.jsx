import { useState, useRef, useEffect } from 'react'

export default function AmbientSound({ soundFile }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    // If component unmounts or soundFile changes, pause
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [soundFile])

  const toggleSound = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(`/sounds/${soundFile}`)
      audioRef.current.loop = true
      audioRef.current.volume = 0.4
    }
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err))
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <button
      onClick={toggleSound}
      className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/20 transition"
    >
      {isPlaying ? '🔊 Sound On' : '🔇 Sound Off'}
    </button>
  )
}