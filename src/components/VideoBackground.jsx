import { useRoom } from '../context/RoomContext'

export default function VideoBackground({ enabled = true }) {
  const { currentRoom, roomThemes, currentMood } = useRoom()
  const room = roomThemes[currentRoom] || roomThemes.rain
  const videoSrc = room.video

  // Mood-based CSS filter mapping
  const moodFilters = {
    calm: 'blur(2px) brightness(0.9)',
    focused: 'none',
    energetic: 'saturate(1.5) brightness(1.1)',
  }

  if (!enabled || !videoSrc) {
    return (
      <div
        className="absolute inset-0 z-0"
        style={{ backgroundColor: room.primaryColor }}
      />
    )
  }

  return (
    <video
      key={currentRoom}  // force re-mount when room changes
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover z-0"
      style={{ filter: moodFilters[currentMood] || 'none' }}
    >
      <source src={videoSrc} type="video/mp4" />
      Your browser does not support video backgrounds.
    </video>
  )
}
