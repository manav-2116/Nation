import { useRef, useState } from 'react'
import videoSrc from '../assets/video1.mp4'
import posterSrc from '../assets/initial frame.png'

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const handlePlay = () => {
    const v = videoRef.current
    if (!v) return
    v.play()
    setPlaying(true)
  }

  return (
    <section className="relative w-full overflow-hidden" style={{ height: '75vh' }}>
      {/* Video — starts paused, controls appear after play is clicked */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        playsInline
        preload="auto"
        controls={playing}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Centered PLAY button — hidden once playing */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="w-28 h-28 rounded-full flex items-center justify-center font-bold text-[20px] uppercase tracking-[0.18em] text-white transition-transform duration-200 hover:scale-105"
            style={{ backgroundColor: '#000000' }}
          >
            PLAY
          </button>
        </div>
      )}
    </section>
  )
}
