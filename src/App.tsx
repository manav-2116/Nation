import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchWidget from './components/SearchWidget'
import Apartments from './components/Apartments'
import Amenities from './components/Amenities'
import IncludedBanner from './components/IncludedBanner'
import Location from './components/Location'
import Blog from './components/Blog'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <main>
        <Hero />
        <SearchWidget />
        <Apartments />
        <Amenities />
        <IncludedBanner />
        <Location />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}

export default App
