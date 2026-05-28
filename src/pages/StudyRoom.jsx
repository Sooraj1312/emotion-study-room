import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useRoom } from '../context/RoomContext'
import EmotionDetector from '../components/EmotionDetector'
import VideoBackground from '../components/VideoBackground'
import BackgroundCanvas from '../components/BackgroundCanvas'
import MoodSelector from '../components/MoodSelector'
import PomodoroTimer from '../components/PomodoroTimer'
import AmbientSound from '../components/AmbientSound'
import ProductivityChart from '../components/ProductivityChart'
import FocusMode from '../components/FocusMode'
import { motion } from 'framer-motion'

export default function StudyRoom() {
  const { roomId } = useParams()
  const { currentRoom, setCurrentRoom, roomThemes, currentMood } = useRoom()

  // Update current room when URL changes
  if (currentRoom !== roomId && roomThemes[roomId]) {
    setCurrentRoom(roomId)
  }

  const room = roomThemes[roomId] || roomThemes.rain
  const [videoEnabled, setVideoEnabled] = useState(true)

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{ backgroundColor: room.primaryColor }}
    >
      {/* Video background (real footage) */}
      <VideoBackground enabled={videoEnabled} />

      {/* Keep your animated effects as overlay (particles, rain) */}
      <BackgroundCanvas type={room.bgType} mood={currentMood} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-2"
        >
          {room.name}
        </motion.h1>
        <p className="text-lg opacity-80 mb-8">{room.description}</p>

        {/* Top controls */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <MoodSelector />
          <AmbientSound soundFile={room.sound} />
          <FocusMode />
        </div>

        {/* Timer */}
        <PomodoroTimer />

        {/* Chart (shown below timer) */}
        <div className="mt-12 w-full max-w-2xl">
          <ProductivityChart />
        </div>
      </div>
      
      <button
        onClick={() => setVideoEnabled(!videoEnabled)}
        className="absolute top-4 right-4 z-20 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white shadow-lg shadow-black/20 transition hover:bg-white/20 backdrop-blur-sm"
      >
        {videoEnabled ? '🎥 Video On' : '🎥 Video Off'}
      </button>

      {/* Real-time emotion AI */}
      <EmotionDetector />
    </div>
  )
}