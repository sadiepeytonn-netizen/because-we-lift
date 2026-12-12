import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { steps } from '../data/content.js'
import { ConsultButton } from './ui.jsx'

// Signature animation: each step of the coaching process slides a pair of
// plates onto the bar as you scroll. At the end, the bar lifts.
const PLATE_W = 34
const SLEEVE_L = 292, SLEEVE_R = 708
const heights = [300, 262, 224, 186]

function Plate({ i, side, progress, label, reduce }) {
  const start = 0.06 + i * 0.2
  const x = useTransform(progress, [start, start + 0.12], [side * 420, 0], { clamp: true })
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1], { clamp: true })
  const h = heights[i]
  const px = side < 0 ? SLEEVE_L - 8 - (i + 1) * (PLATE_W + 4) : SLEEVE_R + 8 + i * (PLATE_W + 4)
  const y = 180 - h / 2
  const blue = i % 2 === 0
  return (
    <motion.g style={reduce ? undefined : { x, opacity }}>
      <rect x={px} y={y} width={PLATE_W} height={h} rx="7" fill={blue ? 'url(#plateBlue)' : 'url(#platePink)'} stroke="url(#chrome)" strokeWidth="2.5" />
      <rect x={px + 6} y={y + 10} width={PLATE_W - 12} height={h - 20} rx="4" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
      <text x={px + PLATE_W / 2} y="180" transform={`rotate(-90 ${px + PLATE_W / 2} 180)`} textAnchor="middle" dominantBaseline="central" className="plate-label">{label}</text>
    </motion.g>
  )
}

export default function BarbellScroll() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const a = Math.max(0, Math.min(3, Math.floor((v - 0.06) / 0.2)))
    setActive(a)
  })
  const lift = useTransform(scrollYProgress, [0.86, 0.96], [0, -46], { clamp: true })
  const shadow = useTransform(scrollYProgress, [0.86, 0.96], [1, 0.7], { clamp: true })
  const doneOpacity = useTransform(scrollYProgress, [0.88, 0.97], [0, 1], { clamp: true })

  return (
    <section className="load" ref={ref} aria-labelledby="load-title">
      <div className="load__sticky">
        <div className="container load__grid">
          <div className="load__copy">
            <p className="eyebrow">How it works</p>
            <h2 id="load-title">Build it <span className="chrome">plate by plate.</span></h2>
            <ol className="load__steps">
              {steps.map((s, i) => (
                <li key={s.n} className={i === active || reduce ? 'is-active' : i < active ? 'is-done' : ''}>
                  <span className="load__num">0{s.n}</span>
                  <div><h3>{s.title}</h3><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="load__stage">
            <svg viewBox="0 0 1000 400" role="img" aria-label="A barbell loading one pair of plates for each coaching step, then lifting">
              <defs>
                <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f4f6f8" /><stop offset=".45" stopColor="#9aa3ad" />
                  <stop offset=".55" stopColor="#5c646d" /><stop offset="1" stopColor="#d9dee3" />
                </linearGradient>
                <linearGradient id="plateBlue" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#0f3f8f" /><stop offset=".5" stopColor="#2f86ff" /><stop offset="1" stopColor="#0f3f8f" />
                </linearGradient>
                <linearGradient id="plateBlack" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#060708" /><stop offset=".5" stopColor="#2a2d31" /><stop offset="1" stopColor="#060708" />
                </linearGradient>
                <linearGradient id="platePink" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#a8245f" /><stop offset=".5" stopColor="#ff74b1" /><stop offset="1" stopColor="#a8245f" />
                </linearGradient>
                <radialGradient id="floorGlow" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="rgba(255,116,177,.45)" /><stop offset="1" stopColor="rgba(255,116,177,0)" />
                </radialGradient>
              </defs>
              <motion.ellipse cx="500" cy="370" rx="420" ry="22" fill="url(#floorGlow)" style={reduce ? undefined : { scale: shadow }} />
              <motion.g style={reduce ? undefined : { y: lift }}>
                {/* bar + knurling */}
                <rect x="40" y="172" width="920" height="16" rx="8" fill="url(#chrome)" />
                {Array.from({ length: 34 }, (_, k) => (
                  <line key={k} x1={392 + k * 6.5} y1="174" x2={386 + k * 6.5} y2="186" stroke="rgba(30,34,40,.35)" strokeWidth="1.2" />
                ))}
                {/* sleeves + collars */}
                <rect x="40" y="168" width={SLEEVE_L - 40} height="24" rx="6" fill="url(#chrome)" />
                <rect x={SLEEVE_R} y="168" width={960 - SLEEVE_R} height="24" rx="6" fill="url(#chrome)" />
                <rect x={SLEEVE_L - 6} y="150" width="18" height="60" rx="5" fill="url(#chrome)" />
                <rect x={SLEEVE_R - 12} y="150" width="18" height="60" rx="5" fill="url(#chrome)" />
                {steps.map((s, i) => (
                  <g key={s.n}>
                    <Plate i={i} side={-1} progress={scrollYProgress} label={s.plate} reduce={reduce} />
                    <Plate i={i} side={1} progress={scrollYProgress} label={s.plate} reduce={reduce} />
                  </g>
                ))}
              </motion.g>
            </svg>
            <motion.div className="load__done" style={reduce ? undefined : { opacity: doneOpacity }}>
              <p>Strength that fits your life.</p>
              <ConsultButton />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
