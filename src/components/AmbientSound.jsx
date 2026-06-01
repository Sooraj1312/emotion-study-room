import { useState, useRef, useEffect } from 'react'
import { useRoom } from '../context/RoomContext'

export default function AmbientSound({ soundFile }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const { volume } = useRoom()   // ← read volume from context

  // Apply volume whenever it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  useEffect(() => {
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
      audioRef.current.volume = volume   // set initial volume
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