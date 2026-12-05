import { useEffect, useRef } from 'react'

/**
 * Particules de mana discrètes, rendues sur canvas.
 * Respecte prefers-reduced-motion et se met en pause hors écran.
 */
export default function Particles({ density = 60, className = 'hero__fx' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    let raf = 0
    let particles = []
    let running = true

    const colors = ['160, 107, 255', '242, 193, 78', '194, 47, 69', '88, 200, 232']

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    function spawn() {
      const count = Math.min(density, Math.floor((canvas.width * canvas.height) / 16000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.3 + 0.08),
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2,
        c: colors[Math.floor(Math.random() * colors.length)],
      }))
    }

    function tick() {
      if (!running) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.tw += 0.02
        if (p.y < -10) {
          p.y = canvas.height + 10
          p.x = Math.random() * canvas.width
        }
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.c}, ${alpha.toFixed(3)})`
        ctx.shadowColor = `rgba(${p.c}, 0.8)`
        ctx.shadowBlur = 6
        ctx.fill()
      }
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver((entries) => {
      running = entries[0]?.isIntersecting ?? true
      if (running) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(tick)
      } else {
        cancelAnimationFrame(raf)
      }
    })

    resize()
    spawn()
    raf = requestAnimationFrame(tick)
    observer.observe(canvas)
    window.addEventListener('resize', onResize)

    function onResize() {
      resize()
      spawn()
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [density])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
