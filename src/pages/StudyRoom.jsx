import { useParams } from 'react-router-dom'
import { useRoom } from '../context/RoomContext'
import EmotionDetector from '../components/EmotionDetector'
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

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{ backgroundColor: room.primaryColor }}
    >
      {/* Animated background (rain, stars, etc.) */}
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
      
      {/* Real-time emotion AI */}
      <EmotionDetector />
    </div>
  )
}