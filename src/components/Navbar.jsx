import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Logo, Icon } from './ui.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const [mobileSub, setMobileSub] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef()
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setDd(false); setMobileSub(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const enter = () => { clearTimeout(closeTimer.current); setDd(true) }
  const leave = () => { closeTimer.current = setTimeout(() => setDd(false), 140) }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav" aria-label="Main">
        <div className="container nav__inner">
          <Link to="/" className="nav__brand" aria-label="BecauseWeLift home"><Logo small /></Link>

          <ul className="nav__links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li className="has-dd" onMouseEnter={enter} onMouseLeave={leave}
                onFocus={enter} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) leave() }}>
              <NavLink to="/coaching" aria-haspopup="true" aria-expanded={dd}>
                Coaching <Icon name="chevron" className="dd-chev" />
              </NavLink>
              <AnimatePresence>
                {dd && (
                  <motion.div className="dropdown"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}>
                    <div className="dropdown__grid">
                      {services.map(s => (
                        <Link key={s.slug} to={`/coaching/${s.slug}`} className="dropdown__item">
                          <span className="dropdown__icon"><Icon name={s.icon} /></span>
                          <span><strong>{s.name}{s.tier && <em> · {s.tier}</em>}</strong><small>{s.short}</small></span>
                        </Link>
                      ))}
                    </div>
                    <div className="dropdown__foot">
                      <Link to="/coaching">Compare all coaching <Icon name="arrow" /></Link>
                      <span>In person in Fredericksburg &amp; Spotsylvania, online anywhere.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            <li><NavLink to="/about">Coach Bec</NavLink></li>
            <li><NavLink to="/membership">Membership</NavLink></li>
            <li><NavLink to="/store">Store</NavLink></li>
            <li><NavLink to="/reviews">Reviews</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>

          <a href={business.consultUrl} target="_blank" rel="noopener" className="btn btn--blue nav__cta">Free consult</a>
          <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.22 }}>
            <Link to="/">Home</Link>
            <button className="mobile-menu__acc" aria-expanded={mobileSub} onClick={() => setMobileSub(v => !v)}>
              Coaching <Icon name="chevron" className={mobileSub ? 'rot' : ''} />
            </button>
            {mobileSub && (
              <div className="mobile-menu__sub">
                <Link to="/coaching">Compare all coaching</Link>
                {services.map(s => <Link key={s.slug} to={`/coaching/${s.slug}`}>{s.name}</Link>)}
              </div>
            )}
            <Link to="/about">Coach Bec</Link>
            <Link to="/membership">Membership</Link>
            <Link to="/store">Store</Link>
            <Link to="/locations">Where We Train</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
            <a href={business.consultUrl} target="_blank" rel="noopener" className="btn btn--blue btn--block">Book a free consultation</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
