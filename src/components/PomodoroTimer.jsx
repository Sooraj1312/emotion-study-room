import { useState, useEffect, useRef } from 'react'
import { useRoom } from '../context/RoomContext'

export default function PomodoroTimer() {
  const { addSession, currentRoom, currentMood, workDuration, breakDuration } = useRoom()

  const WORK_TIME = workDuration * 60   // convert minutes to seconds
  const BREAK_TIME = breakDuration * 60

  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const intervalRef = useRef(null)

  // Reset timer if durations change while timer is not running
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(isBreak ? BREAK_TIME : WORK_TIME)
    }
  }, [workDuration, breakDuration, isBreak, isRunning, WORK_TIME, BREAK_TIME])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            if (!isBreak) {
              // Work session completed
              addSession(workDuration, currentRoom, currentMood) // save actual minutes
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
  }, [isRunning, isBreak, WORK_TIME, BREAK_TIME, addSession, currentRoom, currentMood, workDuration])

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