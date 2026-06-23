import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Apartments from './components/Apartments'
import Location from './components/Location'
import VideoSection from './components/VideoSection'
import VirtualTour from './components/VirtualTour'
import Footer from './components/Footer'
import Amenities from './components/Amenities'
import Reviews from './components/Reviews'
import ElegantLiving from './components/ElegantLiving'
import BlogCommunity from './components/BlogCommunity'
import Lifestyle from './components/Lifestyle'
import SplashScreen from './components/SplashScreen'
import { useState } from 'react'

function App() {
  const [splash, setSplash] = useState(true)

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {splash && <SplashScreen onDone={() => setSplash(false)} />}
      <Navbar />
      <main>
        <Hero />
        <Apartments />
        <Amenities/>
        <Location />
        <Lifestyle />
        <VirtualTour/>
        <VideoSection />
        <BlogCommunity />
        <ElegantLiving />
        <Reviews />
      </main>
      <Footer />
    </div>
  )
}

export default App
