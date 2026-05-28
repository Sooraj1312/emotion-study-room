import { useState, useEffect, useRef } from 'react'
import { useRoom } from '../context/RoomContext'

const WORK_TIME = 25 * 60 // 25 minutes in seconds
const BREAK_TIME = 5 * 60

export default function PomodoroTimer() {
  const { addSession, currentRoom, currentMood } = useRoom()
  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            if (!isBreak) {
              // Work session completed
              addSession(25, currentRoom, currentMood) // save 25 min
              setIsBreak(true)
              return BREAK_TIME
            } else {
              setIsBreak(false)
              return WORK_TIME
            }
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, isBreak])

  const toggleTimer = () => setIsRunning(!isRunning)
  const resetTimer = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setTimeLeft(isBreak ? BREAK_TIME : WORK_TIME)
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl flex flex-col items-center gap-4">
      <p className="text-lg font-semibold">
        {isBreak ? '☕ Break Time' : '🍅 Focus Time'}
      </p>
      <p className="text-6xl font-mono font-bold tracking-wider">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </p>
      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 transition font-medium"
        >
          Reset
        </button>
      </div>
    </div>
  )
}