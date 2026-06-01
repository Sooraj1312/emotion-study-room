import { useEffect, useRef, useState } from 'react'
import * as faceapi from 'face-api.js'
import { useRoom } from '../context/RoomContext'

const EXPRESSION_TO_MOOD = {
  happy: 'energetic',
  neutral: 'focused',
  sad: 'calm',
  fearful: 'calm',
  angry: 'energetic',
  surprised: 'energetic',
  disgusted: 'calm',
}

export default function EmotionDetector() {
  const videoRef = useRef(null)
  const [isModelLoaded, setIsModelLoaded] = useState(false)
  const [detectedExpression, setDetectedExpression] = useState('')
  const { setCurrentMood, detectorEnabled } = useRoom()
  const streamRef = useRef(null)
  const intervalRef = useRef(null)

  const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models'

  // Load models only if detector is enabled
  useEffect(() => {
    if (!detectorEnabled) return

    const loadModels = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL)
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        setIsModelLoaded(true)
      } catch (err) {
        console.error('Failed to load models:', err)
      }
    }

    loadModels()

    return () => {
      // Cleanup when disabled or unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      if (intervalRef.current) clearInterval(intervalRef.current)
      setIsModelLoaded(false)
    }
  }, [detectorEnabled])

  // Start camera if model loaded and enabled
  useEffect(() => {
    if (!detectorEnabled || !isModelLoaded) return

    const startVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 320, height: 240 },
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
        streamRef.current = stream
      } catch (err) {
        console.error('Webcam access denied:', err)
      }
    }

    startVideo()

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
    }
  }, [detectorEnabled, isModelLoaded])

  // Detection loop
  useEffect(() => {
    if (!detectorEnabled || !isModelLoaded || !videoRef.current) return

    const onPlay = () => {
      intervalRef.current = setInterval(async () => {
        if (!videoRef.current || videoRef.current.paused) return

        const detections = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions()

        if (detections && detections.expressions) {
          const expression = detections.expressions.asSortedArray()[0].expression
          setDetectedExpression(expression)
          const mood = EXPRESSION_TO_MOOD[expression] || 'focused'
          setCurrentMood(mood)
        }
      }, 500)
    }

    videoRef.current.addEventListener('play', onPlay)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [detectorEnabled, isModelLoaded, setCurrentMood])

  if (!detectorEnabled) return null   // Don't render anything when disabled

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center">
      <div className="relative">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          width="160"
          height="120"
          className="rounded-lg shadow-lg border-2 border-white/30"
        />
      </div>
      {isModelLoaded ? (
        <p className="text-xs mt-1 bg-black/60 text-white px-2 py-0.5 rounded-full">
          Mood: {detectedExpression || 'detecting...'}
        </p>
      ) : (
        <p className="text-xs mt-1 bg-black/60 text-white px-2 py-0.5 rounded-full">
          Loading AI...
        </p>
      )}
    </div>
  )
}