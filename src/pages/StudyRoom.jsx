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
import SettingsPanel from '../components/SettingsPanel'
import { motion } from 'framer-motion'

export default function StudyRoom() {
  const { roomId } = useParams()
  const { currentRoom, setCurrentRoom, roomThemes, currentMood } = useRoom()
  const [settingsOpen, setSettingsOpen] = useState(false)

  if (currentRoom !== roomId && roomThemes[roomId]) {
    setCurrentRoom(roomId)
  }

  const room = roomThemes[roomId] || roomThemes.rain

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{ backgroundColor: room.primaryColor }}
    >
      <VideoBackground />
      <BackgroundCanvas type={room.bgType} mood={currentMood} />

      {/* Settings gear button */}
      <button
        onClick={() => setSettingsOpen(true)}
        className="absolute top-4 right-4 z-20 rounded-full border border-white/15 bg-white/10 p-2 text-white shadow-lg hover:bg-white/20 transition backdrop-blur-sm"
        title="Settings"
      >
        ⚙️
      </button>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-2"
        >
          {room.name}
        </motion.h1>
        <p className="text-lg opacity-80 mb-8">{room.description}</p>

        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <MoodSelector />
          <AmbientSound soundFile={room.sound} />
          <FocusMode />
        </div>

        <PomodoroTimer />

        <div className="mt-12 w-full max-w-2xl">
          <ProductivityChart />
        </div>
      </div>

      {/* Settings side panel */}
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <EmotionDetector />
    </div>
  )
}