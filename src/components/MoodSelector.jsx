import { useRoom } from '../context/RoomContext'
import { motion } from 'framer-motion'

const moods = [
  { key: 'calm', label: '🧘 Calm', color: 'bg-green-500' },
  { key: 'focused', label: '🎯 Focused', color: 'bg-blue-500' },
  { key: 'energetic', label: '⚡ Energetic', color: 'bg-orange-500' },
]

export default function MoodSelector() {
  const { currentMood, setCurrentMood } = useRoom()

  return (
    <div className="flex gap-2 bg-white/10 backdrop-blur-md p-2 rounded-full">
      {moods.map((mood) => (
        <motion.button
          key={mood.key}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentMood(mood.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            currentMood === mood.key
              ? `${mood.color} text-white shadow-lg`
              : 'bg-transparent text-white/70 hover:bg-white/20'
          }`}
        >
          {mood.label}
        </motion.button>
      ))}
    </div>
  )
}