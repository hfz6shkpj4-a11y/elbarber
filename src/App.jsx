import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion, useInView } from 'framer-motion'

const TEL = 'tel:+19725145451', PHONE = '+1 972-514-5451'
const A1 = '221 S Belt Line Rd', A2 = 'Irving, TX 75060, United States'
const DEST = 'El Barber Shop, ' + A1 + ', Irving, TX 75060'
const DIR = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(DEST)
const EMBED = 'https://maps.google.com/maps?q=' + encodeURIComponent(DEST) + '&output=embed'
const HOURS = [['Sunday', 9, 15], ['Monday', 10, 19], ['Tuesday', 10, 19], ['Wednesday', 10, 19], ['Thursday', 10, 19], ['Friday', 9, 20], ['Saturday', 9, 18]]
const fmt = h => (h % 12 || 12) + ' ' + (h < 12 ? 'AM' : 'PM')
const ease = [0.76, 0, 0.24, 1]
const D = 2.5
const im = n => `/img/e${n}.jpg`

const SERVICES = [
  ['Fades', 'Skin, low, mid or high. Clean gradients with sharp parts.', 2, '50% 30%'],
  ['Tapers & crops', 'Short, tidy and easy to keep between visits.', 18, '50% 40%'],
  ['Curls & texture', 'Shape and definition for curls, waves and thick hair.', 14, '50% 30%'],
  ['Beard grooming', 'Lines, blends and shape that sit right with your cut.', 10, '50% 40%'],
  ['Hair designs', 'Freehand patterns cut into the fade. Bring a photo.', 11, '62% 28%'],
]
const GALLERY = [
  [1, 'Hard part with a skin fade and beard'], [4, 'Textured top with a sharp fade'], [13, 'Curly top over a high taper'], [8, 'Side-swept top with a clean fade'],
  [6, 'Textured taper from behind'], [3, 'Short crop with a full beard'], [17, 'Textured mullet shape with a skin fade'], [7, 'Mid fade with a neat crop'],
]
const MARQ = ['Fades', 'Tapers', 'Curls', 'Beards', 'Designs', 'Line-ups']
const STORY = ['Clean', 'lines.', 'Easy', 'conversation.', 'Your', 'cut,', 'done', 'right.']

function Mask({ children, delay = 0, as: Tag = 'span', ...p }) {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '0px 0px -5% 0px' })
  return <Tag className="mask" ref={ref} {...p}><motion.span initial={{ y: '115%' }} animate={{ y: v ? 0 : '115%' }} transition={{ duration: .9, ease, delay }}>{children}</motion.span></Tag>
}
function Reveal({ children, className = '', delay = 0, style }) {
  return <motion.div className={className} style={style} initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: 1.1, ease, delay }}>{children}</motion.div>
}
function Magnetic({ children, className }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 })
  const rm = useReducedMotion()
  return <motion.div className={className} style={{ x: sx, y: sy, display: 'inline-flex' }} onMouseMove={e => { if (rm) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .25); y.set((e.clientY - r.top - r.height / 2) * .35) }} onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
}
function Cursor() {
  const [on, setOn] = useState(false), [big, setBig] = useState(false)
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 36 }), sy = useSpring(y, { stiffness: 500, damping: 36 })
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    setOn(true); document.body.classList.add('hascur')
    const mv = e => { x.set(e.clientX); y.set(e.clientY) }, ov = e => setBig(!!e.target.closest('a,button,[data-cur]'))
    window.addEventListener('mousemove', mv); window.addEventListener('mouseover', ov)
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseover', ov); document.body.classList.remove('hascur') }
  }, [])
  return on ? <motion.div className={'cur' + (big ? ' big' : '')} style={{ x: sx, y: sy }} aria-hidden="true" /> : null
}
function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div className="sbar" style={{ scaleX: sx }} aria-hidden="true" />
}
const Phone = ({ s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
const Pin = ({ s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.6" /></svg>
const Logo = () => <span className="logo" aria-hidden="true"><b>EL</b></span>

function Loader({ phase }) {
  return <AnimatePresence>{phase < 2 && <motion.div className="loader" exit={{ transition: { duration: 1.1 } }} role="status" aria-label="Loading">
    <motion.div className="half t" initial={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 1, ease }} />
    <motion.div className="half b" initial={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 1, ease }} />
    <motion.div className="lmid" exit={{ opacity: 0, scale: 1.2 }} transition={{ duration: .5 }}>
      <motion.b initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, ease, delay: .15 }}>EL BARBER SHOP</motion.b>
      <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease, delay: .3 }} />
      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>Irving, Texas</motion.span>
    </motion.div>
  </motion.div>}</AnimatePresence>
}

function Nav() {
  const [open, setOpen] = useState(false), [stuck, setStuck] = useState(false)
  useEffect(() => { const f = () => setStuck(window.scrollY > 30); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { document.body.classList.toggle('lock', open); const k = e => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open])
  const L = [['Services', '#services'], ['The shop', '#shop'], ['Gallery', '#gallery'], ['Hours & location', '#visit']]
  return <>
    <motion.header className={'nav' + (stuck || open ? ' stuck' : '')} initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: .9, ease, delay: D + .3 }}>
      <a href="#top" className="brand" aria-label="El Barber Shop, home" onClick={() => setOpen(false)}><Logo /><span>El Barber Shop</span></a>
      <nav className="links" aria-label="Main">{L.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
      <div className="nr"><a className="btn sm" href={TEL}><Phone s={16} />Call to book</a>
        <button className={'burger' + (open ? ' on' : '')} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /></button></div>
    </motion.header>
    <AnimatePresence>{open && <motion.div className="menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .7, ease }}>
      <nav aria-label="Mobile">{L.map(([t, h], i) => <motion.a key={h} href={h} onClick={() => setOpen(false)} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .3 + i * .08, duration: .6, ease }}>{t}</motion.a>)}</nav>
      <motion.div className="mf" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75 }}>
        <a className="btn" href={TEL}><Phone s={18} />Call {PHONE}</a><a className="btn out" href={DIR} target="_blank" rel="noopener noreferrer"><Pin s={18} />Get directions</a><p>{A1}, {A2}</p></motion.div>
    </motion.div>}</AnimatePresence>
  </>
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-26%'])
  const line = (t, d, c = '') => <span className="mask"><motion.span className={'hl ' + c} initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: D + d }}>{t}</motion.span></span>
  return <section id="top" className="hero" ref={ref}>
    <div className="glow" aria-hidden="true" />
    <div className="hcopy">
      <motion.div className="chip" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: D, duration: .8, ease }}><span className="dot" />Irving, Texas</motion.div>
      <h1 aria-label="El Barber Shop"><span className="elrow">{line('EL', 0)}</span>{line('BARBER', .12)}{line('SHOP', .24, 'tl')}</h1>
      <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + .7, duration: .8, ease }}>Fades, tapers, curls, beards and custom designs on S Belt Line Rd.</motion.p>
      <motion.div className="hcta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + .85, duration: .8, ease }}>
        <Magnetic><a className="btn pulse" href={TEL}><Phone s={18} />Call to book</a></Magnetic>
        <Magnetic><a className="btn out" href="#shop">Discover the shop</a></Magnetic></motion.div>
    </div>
    <div className="hvis">
      <motion.div className="arch" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.4, ease, delay: D + .1 }}>
        <motion.div className="in" style={{ y: y1 }}><motion.img src={im(5)} alt="Skin fade with a side part and a full beard" initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={{ duration: 2, ease, delay: D + .1 }} /></motion.div>
      </motion.div>
      <motion.div className="orb" style={{ y: y2 }}><motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: .9, ease, delay: D + .9 }}><img src={im(9)} alt="Fade with a hand-cut number design" /></motion.div></motion.div>
      <motion.a href={TEL} className="badge" aria-label={'Call to book ' + PHONE} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 14, delay: D + 1.2 }} whileTap={{ scale: .92 }}>
        <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="cp" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs><circle cx="60" cy="60" r="59" fill="#2fb8b3" /><g className="spin"><text fontSize="10.5" fontWeight="800" fill="#0b1826" fontFamily="Archivo,Arial,sans-serif"><textPath href="#cp" textLength="268" lengthAdjust="spacing">CALL TO BOOK • CALL TO BOOK • </textPath></text></g></svg>
        <span className="bi"><Phone s={26} /></span>
      </motion.a>
    </div>
    <motion.div className="scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 1.5 }} aria-hidden="true"><i />Scroll</motion.div>
  </section>
}

function Marquee() {
  const r = MARQ.map(t => <span key={t}>{t}</span>)
  return <div className="marq" aria-hidden="true"><div className="t"><div>{r}</div><div>{r}</div></div></div>
}

function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], ['6%', '-8%'])
  const b = useTransform(scrollYProgress, [0, 1], ['-4%', '10%'])
  return <section id="shop" className="story sheet light" ref={ref}>
    <div className="sgrid">
      <div className="stxt">
        <h2 aria-label="Clean lines. Easy conversation. Your cut, done right.">{[['Clean lines.', 0], ['Easy conversation.', .1], ['Your cut, done right.', .2]].map(([t, d]) => <Mask key={t} delay={d}>{t}</Mask>)}</h2>
        <p>El Barber Shop is a barbershop on S Belt Line Rd in Irving, Texas. Fades, tapers, curls, beards and custom designs. Bring a photo or an idea and tell your barber exactly what you want.</p>
        <Magnetic><a className="btn dark" href={TEL}><Phone s={18} />Call to book</a></Magnetic>
      </div>
      <div className="simgs">
        <Reveal className="s1"><motion.img src={im(12)} alt="Clean fade and pompadour in the shop" style={{ y: a }} loading="lazy" /></Reveal>
        <Reveal className="s2" delay={.15}><motion.img src={im(16)} alt="Textured top with a low fade, shop mirrors behind" style={{ y: b }} loading="lazy" /></Reveal>
      </div>
    </div>
  </section>
}

function Services() {
  const [a, setA] = useState(0)
  return <section id="services" className="svc sheet dark">
    <div className="shead"><h2><Mask>What we</Mask><Mask delay={.1}>do best.</Mask></h2><p>Tap a style to explore. Prices depend on the cut, so call the shop and ask.</p></div>
    <div className="panels" role="list">{SERVICES.map(([t, d, n, pos], i) => <motion.article role="listitem" key={t} tabIndex={0} className={'panel' + (a === i ? ' on' : '')} onMouseEnter={() => matchMedia('(hover:hover)').matches && setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)} data-cur
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: .8, ease, delay: i * .07 }}>
      <img src={im(n)} alt="" loading="lazy" style={{ objectPosition: pos }} />
      <div className="pov"><h3>{t}</h3><p>{d}</p><a href={TEL} className="plink"><Phone s={16} />Ask about pricing</a></div>
    </motion.article>)}</div>
  </section>
}

function Gallery() {
  const [o, setO] = useState(null), n = GALLERY.length
  useEffect(() => {
    if (o === null) return
    document.body.classList.add('lock')
    const k = e => { if (e.key === 'Escape') setO(null); if (e.key === 'ArrowRight') setO(v => (v + 1) % n); if (e.key === 'ArrowLeft') setO(v => (v - 1 + n) % n) }
    window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); document.body.classList.remove('lock') }
  }, [o])
  return <section id="gallery" className="gal sheet sand">
    <h2><Mask>Fresh out</Mask><Mask delay={.1}>the chair.</Mask></h2>
    <div className="cols">{GALLERY.map(([p, c], k) => <Reveal key={p} delay={(k % 2) * .1}><figure><motion.button whileTap={{ scale: .96 }} onClick={() => setO(k)} aria-label={'Open photo: ' + c} data-cur><img src={im(p)} alt={c} loading="lazy" /><span className="cap">{c}</span></motion.button></figure></Reveal>)}</div>
    <AnimatePresence>{o !== null && <motion.div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setO(null)}>
      <button className="x" aria-label="Close" onClick={() => setO(null)} autoFocus>✕</button>
      <button className="pv" aria-label="Previous photo" onClick={e => { e.stopPropagation(); setO((o - 1 + n) % n) }}>←</button>
      <button className="nx" aria-label="Next photo" onClick={e => { e.stopPropagation(); setO((o + 1) % n) }}>→</button>
      <AnimatePresence mode="wait"><motion.img key={o} src={im(GALLERY[o][0])} alt={GALLERY[o][1]} onClick={e => e.stopPropagation()} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} /></AnimatePresence>
      <div className="c">{GALLERY[o][1]} ({o + 1} of {n})</div>
    </motion.div>}</AnimatePresence>
  </section>
}

function BookBand() {
  return <section className="band sheet teal" id="book">
    <h2><Mask>Ready for a</Mask><Mask delay={.1}>fresh cut?</Mask></h2>
    <div className="bnum"><a href={TEL} className="num"><small>Call to book</small>{PHONE}</a>
      <div className="act"><Magnetic><a className="btn dark pulse2" href={TEL}><Phone s={18} />Call now</a></Magnetic><Magnetic><a className="btn out darkout" href={DIR} target="_blank" rel="noopener noreferrer"><Pin s={18} />Directions</a></Magnetic></div></div>
  </section>
}

function Visit() {
  const [now, setNow] = useState(null)
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })); setNow({ day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }) }; f(); const t = setInterval(f, 60000); return () => clearInterval(t) }, [])
  const open = now && now.h >= HOURS[now.day][1] && now.h < HOURS[now.day][2]
  return <section id="visit" className="visit sheet dark">
    <div className="vcol">
      <h2><Mask>Find us.</Mask></h2>
      <address>{A1}<br />{A2}</address>
      <div className="vact"><a className="btn" href={DIR} target="_blank" rel="noopener noreferrer"><Pin s={18} />Get directions</a><a className="btn out" href={TEL}><Phone s={18} />{PHONE}</a></div>
      <Reveal className="map"><iframe title="Map showing El Barber Shop in Irving, Texas" src={EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></Reveal>
    </div>
    <div className="vcol">
      <h2><Mask>Opening hours</Mask></h2>
      {now && <div className={'status' + (open ? ' open' : '')}>{open ? 'Open now' : 'Closed right now'}</div>}
      <ul className="hrs">{HOURS.map(([d, a, b], k) => <motion.li key={d} className={now && now.day === k ? 'today' : ''} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * .06, duration: .6, ease }}><b>{d}{now && now.day === k && <em>Today</em>}</b><span>{fmt(a)} – {fmt(b)}</span></motion.li>)}</ul>
    </div>
  </section>
}

function Final() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return <section className="final sheet" ref={ref}>
    <div className="fbg"><motion.img src={im(19)} alt="El Barber Shop storefront with its pink neon sign" style={{ y }} loading="lazy" /></div>
    <div className="fov">
      <h2><Mask>Your next cut</Mask><Mask delay={.1}>starts with</Mask><Mask delay={.2}>a call.</Mask></h2>
      <Magnetic><a className="btn big pulse" href={TEL}><Phone s={22} />{PHONE}</a></Magnetic>
      <p>{A1}, Irving, TX</p>
    </div>
  </section>
}

function Footer() {
  return <footer className="foot">
    <div className="ftop">
      <div><a href="#top" className="brand"><Logo /><span>El Barber Shop</span></a><p className="fp">Barbershop in Irving, Texas.</p></div>
      <div><h4>Visit</h4><ul><li><a href={DIR} target="_blank" rel="noopener noreferrer">{A1}<br />{A2}</a></li><li><a href={TEL}>{PHONE}</a></li></ul></div>
      <div><h4>Hours</h4><ul>{HOURS.map(([d, a, b]) => <li key={d}>{d.slice(0, 3)}: {fmt(a)} – {fmt(b)}</li>)}</ul></div>
      <div><h4>Explore</h4><ul><li><a href="#services">Services</a></li><li><a href="#shop">The shop</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#visit">Hours & location</a></li></ul></div>
    </div>
    <div className="fbt"><span>© {new Date().getFullYear()} El Barber Shop</span><a href={TEL}>Call to book: {PHONE}</a></div>
  </footer>
}

function Sticky({ show }) {
  return <AnimatePresence>{show && <motion.div className="sticky" initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ duration: .6, ease }}>
    <a className="btn grow pulse" href={TEL}><Phone s={20} />Call to book</a>
    <a className="btn alt sq" href={DIR} target="_blank" rel="noopener noreferrer" aria-label="Get directions"><Pin s={22} /></a>
  </motion.div>}</AnimatePresence>
}

export default function App() {
  const [phase, setPhase] = useState(0)
  useEffect(() => { document.body.classList.add('lock'); const a = setTimeout(() => setPhase(2), 1900), b = setTimeout(() => { document.body.classList.remove('lock'); setPhase(3) }, 2200); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  return <MotionConfig reducedMotion="user"><Cursor /><ScrollBar /><Loader phase={phase} /><Nav /><main><Hero /><Marquee /><Story /><Services /><Gallery /><BookBand /><Visit /><Final /></main><Footer /><Sticky show={phase >= 3} /></MotionConfig>
}
