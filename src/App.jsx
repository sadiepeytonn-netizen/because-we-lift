import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ExitIntent from './components/ExitIntent.jsx'
import MobileCallBar from './components/MobileCallBar.jsx'
import Seo from './components/Seo.jsx'
import Home from './pages/Home.jsx'
import CoachingPage from './pages/CoachingPage.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import About from './pages/About.jsx'
import Membership from './pages/Membership.jsx'
import Store from './pages/Store.jsx'
import Reviews from './pages/Reviews.jsx'
import Locations from './pages/Locations.jsx'
import { FaqPage, Contact, NotFound } from './pages/Simple.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <Seo />
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coaching" element={<CoachingPage />} />
          <Route path="/coaching/:slug" element={<ServiceDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/store" element={<Store />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileCallBar />
      <ExitIntent />
    </>
  )
}
