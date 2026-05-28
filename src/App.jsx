import { Routes, Route } from 'react-router-dom'
import { RoomProvider } from './context/RoomContext'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import StudyRoom from './pages/StudyRoom'

function App() {
  return (
    <RoomProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/room/:roomId" element={<StudyRoom />} />
      </Routes>
    </RoomProvider>
  )
}

export default App