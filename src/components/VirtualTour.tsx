import { useState, useRef } from 'react'
import virtualTourPhoto from '../assets/virtual_tour_photo.png'
import virtualTourVideo from '../assets/virtual_tour_video.mp4'

export default function VirtualTour() {
  const [modalOpen, setModalOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const openModal = () => {
    setModalOpen(true)
    setPlaying(false)
  }

  const closeModal = () => {
    setModalOpen(false)
    setPlaying(false)
    videoRef.current?.pause()
  }

  const handlePlay = () => {
    videoRef.current?.play()
    setPlaying(true)
  }

  return (
    <>
      <section className="flex" style={{ minHeight: '95vh' }}>

        {/* Left — plain white, text content */}
        <div className="w-[42%] bg-white flex flex-col justify-center px-16 lg:px-24">
          <p
            className="uppercase mb-6"
            style={{ fontSize: '10px', letterSpacing: '0.42em', color: '#8a8a72' }}
          >
            Virtual Tour
          </p>

          <h2
            className="mb-12"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              color: '#3a3a28',
              lineHeight: 1.02,
            }}
          >
            <span className="block" style={{ fontSize: 'clamp(42px, 5vw, 80px)', fontWeight: 900 }}>
              STEP IN,
            </span>
            <span className="block" style={{ fontSize: 'clamp(40px, 4.8vw, 76px)', fontWeight: 300, fontStyle: 'italic' }}>
              take a look
            </span>
            <span className="block" style={{ fontSize: 'clamp(40px, 4.8vw, 76px)', fontWeight: 300, fontStyle: 'italic' }}>
              around
            </span>
          </h2>

          <button
            onClick={openModal}
            className="w-fit rounded-full font-bold uppercase transition-transform duration-200 hover:scale-105"
            style={{
              backgroundColor: '#000000',
              color: '#fff',
              fontSize: '11px',
              letterSpacing: '0.3em',
              padding: '16px 32px',
            }}
          >
            Take a Virtual Tour
          </button>
        </div>

        {/* Right — green strip (4/5 wide), photo, green strip (4/5 wide) */}
        <div className="flex-1 flex flex-col">
          <div style={{ height: '110px', flexShrink: 0 }}>
            <div className="w-4/5 h-full ml-auto" style={{ backgroundColor: '#000000' }} />
          </div>
          <div className="flex-1 relative overflow-hidden">
            <img
              src={virtualTourPhoto}
              alt="Rooftop terrace virtual tour"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div style={{ height: '110px', flexShrink: 0 }}>
            <div className="w-4/5 h-full ml-auto" style={{ backgroundColor: '#000000' }} />
          </div>
        </div>

      </section>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
          onClick={closeModal}
        >
          <div
            className="relative w-[82vw] max-w-5xl"
            style={{ border: '6px solid #fff' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute -top-5 -right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-opacity hover:opacity-80"
              style={{ backgroundColor: '#3a3a28', fontSize: '16px' }}
            >
              ✕
            </button>

            {/* Video container */}
            <div className="relative bg-black" style={{ aspectRatio: '16/9' }}>
              <video
                ref={videoRef}
                src={virtualTourVideo}
                className="w-full h-full object-cover"
                playsInline
                preload="auto"
                controls={playing}
              />

              {/* Overlay when not playing */}
              {!playing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                  {/* Title */}
                  <p
                    className="font-bold text-black text-center px-8"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(20px, 3vw, 36px)',
                      fontWeight: 800,
                    }}
                  >
                    MASON & MAIN — Virtual Tour
                  </p>

                  {/* Play button */}
                  <button
                    onClick={handlePlay}
                    className="w-20 h-20 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-105"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 ml-1" style={{ color: '#2a2a1a' }}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>

                  {/* Explore label */}
                  <p
                    className="uppercase"
                    style={{ fontSize: '15px', letterSpacing: '0.3em', fontWeight: 800, }}
                  >
                    Explore 3D Space
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
