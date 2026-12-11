import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { business } from '../data/business.js'
import ContactForm from './ContactForm.jsx'
import { Icon, ConsultButton } from './ui.jsx'

// Desktop: cursor leaves through the top of the window. Mobile: a fast scroll
// back toward the top after a while on the site. Once per session.
export default function ExitIntent() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('bwl_exit') === '1' || sessionStorage.getItem('bwl_lead') === '1' } catch {}
    if (seen || pathname === '/contact') return
    const start = Date.now()
    const armed = () => Date.now() - start > 6000
    const trigger = () => {
      try { sessionStorage.setItem('bwl_exit', '1') } catch {}
      setShow(true); cleanup()
    }
    const onMouseOut = e => { if (!e.relatedTarget && e.clientY <= 8 && armed()) trigger() }
    let lastY = window.scrollY, lastT = Date.now()
    const onScroll = () => {
      const y = window.scrollY, t = Date.now()
      const v = (lastY - y) / Math.max(1, t - lastT)
      if (window.innerWidth < 900 && Date.now() - start > 25000 && v > 2.2 && y < 1200) trigger()
      lastY = y; lastT = t
    }
    document.addEventListener('mouseout', onMouseOut)
    window.addEventListener('scroll', onScroll, { passive: true })
    function cleanup() {
      document.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('scroll', onScroll)
    }
    return cleanup
  }, [pathname])

  useEffect(() => {
    if (!show) return
    const onKey = e => e.key === 'Escape' && setShow(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="exit" role="dialog" aria-modal="true" aria-labelledby="exit-title"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="exit__backdrop" onClick={() => setShow(false)} />
          <motion.div className="exit__card"
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }} transition={{ type: 'spring', damping: 24, stiffness: 260 }}>
            <button className="exit__close" onClick={() => setShow(false)} aria-label="Close"><Icon name="close" /></button>
            <div className="exit__head">
              <p className="eyebrow">One more rep before you go</p>
              <h2 id="exit-title">Your first step is free.</h2>
              <p>Book a no-pressure consultation with Coach Bec, or leave your number and she’ll reach out.</p>
              <ConsultButton className="btn btn--blue btn--block" />
            </div>
            <div className="exit__or"><span>or get a call back</span></div>
            <ContactForm compact source="Exit popup" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
