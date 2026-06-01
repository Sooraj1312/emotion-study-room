import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const RoomContext = createContext()

const roomThemes = {
  rain: {
    name: 'Rain Room',
    bgType: 'rain',
    primaryColor: '#0f172a',
    accentColor: '#38bdf8',
    sound: 'rain.mp3',
    description: 'Calm rain & thunder',
    video: '/videos/rain-loop.mp4',
  },
  space: {
    name: 'Space Room',
    bgType: 'stars',
    primaryColor: '#0b0f19',
    accentColor: '#a78bfa',
    sound: 'space-ambient.mp3',
    description: 'Deep space silence',
    video: '/videos/space-loop.mp4',
  },
  library: {
    name: 'Library Room',
    bgType: 'particles',
    primaryColor: '#3e2723',
    accentColor: '#d4a373',
    sound: 'library-ambient.mp3',
    description: 'Old library fireplace',
    video: '/videos/library-loop.mp4',
  },
  cyber: {
    name: 'Neon Cyber Room',
    bgType: 'cyber',
    primaryColor: '#1a0f2e',
    accentColor: '#f72585',
    sound: 'cyberpunk.mp3',
    description: 'Neon city vibes',
    video: '/videos/cyber-loop.mp4',
  }
}

const moodPresets = {
  calm: {
    animationSpeed: 0.3,
    particleCount: 30,
    filter: 'blur(0px)',
    colorOverlay: 'rgba(0,0,0,0.2)'
  },
  focused: {
    animationSpeed: 0.1,
    particleCount: 10,
    filter: 'blur(0px)',
    colorOverlay: 'rgba(0,0,0,0.05)'
  },
  energetic: {
    animationSpeed: 1.2,
    particleCount: 80,
    filter: 'blur(0px)',
    colorOverlay: 'rgba(0,0,0,0.4)'
  }
}

// Helper to safely parse localStorage values
const getStoredValue = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function RoomProvider({ children }) {
  const [currentRoom, setCurrentRoom] = useState('rain')
  const [currentMood, setCurrentMood] = useState('calm')
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('studySessions')
    return saved ? JSON.parse(saved) : []
  })

  // ----- NEW SETTINGS STATE -----
  const [volume, setVolume] = useState(() => getStoredValue('settings_volume', 0.4))
  const [workDuration, setWorkDuration] = useState(() => getStoredValue('settings_workDuration', 25))
  const [breakDuration, setBreakDuration] = useState(() => getStoredValue('settings_breakDuration', 5))
  const [videoEnabled, setVideoEnabled] = useState(() => getStoredValue('settings_videoEnabled', true))
  const [detectorEnabled, setDetectorEnabled] = useState(() => getStoredValue('settings_detectorEnabled', true))

  // Persist settings to localStorage
  useEffect(() => { localStorage.setItem('settings_volume', JSON.stringify(volume)) }, [volume])
  useEffect(() => { localStorage.setItem('settings_workDuration', JSON.stringify(workDuration)) }, [workDuration])
  useEffect(() => { localStorage.setItem('settings_breakDuration', JSON.stringify(breakDuration)) }, [breakDuration])
  useEffect(() => { localStorage.setItem('settings_videoEnabled', JSON.stringify(videoEnabled)) }, [videoEnabled])
  useEffect(() => { localStorage.setItem('settings_detectorEnabled', JSON.stringify(detectorEnabled)) }, [detectorEnabled])

  // Save sessions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studySessions', JSON.stringify(sessions))
  }, [sessions])

  const addSession = (duration, room, mood) => {
    const newSession = {
      id: Date.now(),
      date: new Date().toISOString(),
      minutes: duration,
      room,
      mood
    }
    setSessions(prev => [...prev, newSession])
  }

  // Reset all productivity data
  const resetProductivity = useCallback(() => {
    setSessions([])
    localStorage.removeItem('studySessions')
  }, [])

  const value = {
    currentRoom,
    setCurrentRoom,
    currentMood,
    setCurrentMood,
    sessions,
    addSession,
    roomThemes,
    moodPresets,
    // New settings
    volume,
    setVolume,
    workDuration,
    setWorkDuration,
    breakDuration,
    setBreakDuration,
    videoEnabled,
    setVideoEnabled,
    detectorEnabled,
    setDetectorEnabled,
    resetProductivity,
  }

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>
}

export const useRoom = () => useContext(RoomContext)