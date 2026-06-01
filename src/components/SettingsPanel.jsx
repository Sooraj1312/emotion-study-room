import { motion, AnimatePresence } from 'framer-motion'
import { useRoom } from '../context/RoomContext'

export default function SettingsPanel({ isOpen, onClose }) {
  const {
    volume, setVolume,
    workDuration, setWorkDuration,
    breakDuration, setBreakDuration,
    videoEnabled, setVideoEnabled,
    detectorEnabled, setDetectorEnabled,
    resetProductivity,
  } = useRoom()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-full w-80 max-w-[90vw] bg-gray-900 text-white shadow-2xl p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">⚙️ Settings</h2>
              <button onClick={onClose} className="text-2xl">&times;</button>
            </div>

            {/* Volume */}
            <div className="mb-6">
              <label className="block text-sm mb-1">🔊 Ambient Volume</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-gray-400">{Math.round(volume * 100)}%</span>
            </div>

            {/* Work Duration */}
            <div className="mb-6">
              <label className="block text-sm mb-1">⏱️ Work Duration (minutes)</label>
              <input
                type="number"
                min="1"
                max="120"
                value={workDuration}
                onChange={(e) => setWorkDuration(Math.max(1, parseInt(e.target.value) || 25))}
                className="w-full p-2 rounded bg-gray-800 text-white outline-none"
              />
            </div>

            {/* Break Duration */}
            <div className="mb-6">
              <label className="block text-sm mb-1">☕ Break Duration (minutes)</label>
              <input
                type="number"
                min="1"
                max="30"
                value={breakDuration}
                onChange={(e) => setBreakDuration(Math.max(1, parseInt(e.target.value) || 5))}
                className="w-full p-2 rounded bg-gray-800 text-white outline-none"
              />
            </div>

            {/* Video Background Toggle */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm">🎥 Video Background</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={videoEnabled}
                  onChange={() => setVideoEnabled(!videoEnabled)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-600 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
              </label>
            </div>

            {/* Emotion Detection Toggle */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm">🤖 Emotion Detection</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={detectorEnabled}
                  onChange={() => setDetectorEnabled(!detectorEnabled)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-600 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
              </label>
            </div>

            {/* Reset Data */}
            <div className="mb-6">
              <button
                onClick={() => {
                  if (window.confirm('Delete all productivity data?')) {
                    resetProductivity()
                  }
                }}
                className="w-full py-2 bg-red-600 hover:bg-red-700 rounded text-sm font-medium transition"
              >
                🧹 Reset Productivity Data
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-8">
              Settings are saved automatically.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}