import { useNavigate } from 'react-router-dom'
import { useRoom } from '../context/RoomContext'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const navigate = useNavigate()
  const { roomThemes } = useRoom()

  const rooms = Object.keys(roomThemes)

  return (
    <div className="min-h-screen bg-gray-950 p-8 text-white">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Welcome, {localStorage.getItem('userName') || 'User'}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {rooms.map((roomKey) => {
          const room = roomThemes[roomKey]
          return (
            <motion.div
              key={roomKey}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/room/${roomKey}`)}
              className="cursor-pointer rounded-2xl p-6 h-60 flex flex-col justify-end"
              style={{
                background: `linear-gradient(135deg, ${room.primaryColor}, ${room.accentColor})`,
              }}
            >
              <h2 className="text-2xl font-bold">{room.name}</h2>
              <p className="text-sm opacity-80 mt-1">{room.description}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}