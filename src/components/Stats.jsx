import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 180, suffix: ' MWp', label: 'in technischer Betriebsführung' },
  { value: 320, suffix: ' GWh', label: 'p. a. an Spot & Intraday vermarktet' },
  { value: 99.4, suffix: ' %', label: 'technische Verfügbarkeit (PR-basiert)', decimals: 1 },
  { value: 24, suffix: ' / 7', label: 'Monitoring, Handel & Bilanzkreis' },
]

function useCountUp(target, decimals = 0, run) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf
    const start = performance.now()
    const dur = 1400
    const tick = now => {
      const t = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setVal(target * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  return val.toFixed(decimals)
}

function Stat({ value, suffix, label, decimals, run }) {
  const shown = useCountUp(value, decimals || 0, run)
  return (
    <div className="stat">
      <div className="stat__value">{shown}<span>{suffix}</span></div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRun(true); io.disconnect() }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section className="stats" id="stats" ref={ref}>
      <div className="container stats__grid">
        {stats.map(s => <Stat key={s.label} {...s} run={run} />)}
      </div>
    </section>
  )
}
