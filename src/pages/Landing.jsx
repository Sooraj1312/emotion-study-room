import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const [name, setName] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (name.trim()) {
      // Store user name in localStorage for later use
      localStorage.setItem('userName', name)
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <form onSubmit={handleLogin} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 text-white">
        <h1 className="text-3xl font-bold mb-6 text-center">✨ Study Room</h1>
        <p className="text-sm mb-6 text-center text-gray-300">Emotion Adaptive Environment</p>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400 mb-4"
        />
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold"
        >
          Enter Study Room
        </button>
        <p className="text-xs text-center mt-4 text-gray-400">No real auth, just a demo</p>
      </form>
    </div>
  )
}