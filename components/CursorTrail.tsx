// 'use client'
// import { useEffect, useRef } from 'react'

// interface Particle {
//   x: number
//   y: number
//   vx: number
//   vy: number
//   life: number
//   maxLife: number
//   size: number
//   color: string
// }

// const COLORS = ['#b388ff', '#00e5cc', '#ff6ec7', '#7c3aed', '#22d3ee']

// export default function CursorTrail() {
//   const canvasRef = useRef<HTMLCanvasElement>(null)
//   const particles = useRef<Particle[]>([])
//   const mouse = useRef({ x: -100, y: -100, lastX: -100, lastY: -100 })

//   useEffect(() => {
//     const canvas = canvasRef.current
//     if (!canvas) return
//     const ctx = canvas.getContext('2d')
//     if (!ctx) return

//     const resize = () => {
//       canvas.width = window.innerWidth
//       canvas.height = window.innerHeight
//     }
//     resize()
//     window.addEventListener('resize', resize)

//     const spawnTrail = (x: number, y: number, count = 2) => {
//       for (let i = 0; i < count; i++) {
//         particles.current.push({
//           x,
//           y,
//           vx: (Math.random() - 0.5) * 1.2,
//           vy: (Math.random() - 0.5) * 1.2,
//           life: 0,
//           maxLife: 40 + Math.random() * 20,
//           size: 2 + Math.random() * 3,
//           color: COLORS[Math.floor(Math.random() * COLORS.length)],
//         })
//       }
//     }

//     const spawnBurst = (x: number, y: number) => {
//       for (let i = 0; i < 28; i++) {
//         const angle = (Math.PI * 2 * i) / 28
//         const speed = 2 + Math.random() * 4
//         particles.current.push({
//           x,
//           y,
//           vx: Math.cos(angle) * speed,
//           vy: Math.sin(angle) * speed,
//           life: 0,
//           maxLife: 50 + Math.random() * 25,
//           size: 2 + Math.random() * 4,
//           color: COLORS[Math.floor(Math.random() * COLORS.length)],
//         })
//       }
//     }

//     const handleMove = (e: MouseEvent) => {
//       mouse.current.x = e.clientX
//       mouse.current.y = e.clientY
//       const dist = Math.hypot(
//         mouse.current.x - mouse.current.lastX,
//         mouse.current.y - mouse.current.lastY
//       )
//       if (dist > 6) {
//         spawnTrail(e.clientX, e.clientY, 1)
//         mouse.current.lastX = e.clientX
//         mouse.current.lastY = e.clientY
//       }
//     }

//     const handleClick = (e: MouseEvent) => spawnBurst(e.clientX, e.clientY)

//     window.addEventListener('mousemove', handleMove)
//     window.addEventListener('click', handleClick)

//     let raf: number
//     const animate = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height)

//       particles.current = particles.current.filter((p) => p.life < p.maxLife)
//       for (const p of particles.current) {
//         p.x += p.vx
//         p.y += p.vy
//         p.vx *= 0.98
//         p.vy *= 0.98
//         p.life++

//         const t = 1 - p.life / p.maxLife
//         ctx.globalAlpha = Math.max(t, 0)
//         ctx.beginPath()
//         ctx.fillStyle = p.color
//         ctx.shadowBlur = 8
//         ctx.shadowColor = p.color
//         const radius = Math.max(p.size * t, 0.01)
// ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
//         ctx.fill()
//       }
//       ctx.globalAlpha = 1
//       ctx.shadowBlur = 0

//       raf = requestAnimationFrame(animate)
//     }
//     animate()

//     return () => {
//       window.removeEventListener('resize', resize)
//       window.removeEventListener('mousemove', handleMove)
//       window.removeEventListener('click', handleClick)
//       cancelAnimationFrame(raf)
//     }
//   }, [])

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 pointer-events-none z-[60] hidden md:block"
//     />
//   )
// }

'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
}

const COLORS = ['#b388ff', '#00e5cc', '#ff6ec7', '#7c3aed', '#22d3ee']

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const mouse = useRef({ lastX: -1000, lastY: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const spawnTrail = (x: number, y: number, count = 1) => {
      for (let i = 0; i < count; i++) {
        particles.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          life: 0,
          maxLife: 35 + Math.random() * 15,
          size: 2.5 + Math.random() * 3,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }

    const spawnBurst = (x: number, y: number) => {
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24
        const speed = 2 + Math.random() * 4
        particles.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 45 + Math.random() * 20,
          size: 2.5 + Math.random() * 3.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }

    const handleMove = (e: MouseEvent) => {
      const dist = Math.hypot(e.clientX - mouse.current.lastX, e.clientY - mouse.current.lastY)
      if (dist > 4) {
        spawnTrail(e.clientX, e.clientY, 1)
        mouse.current.lastX = e.clientX
        mouse.current.lastY = e.clientY
      }
    }

    const handleClick = (e: MouseEvent) => spawnBurst(e.clientX, e.clientY)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('click', handleClick)

    if (particles.current.length > 400) particles.current.length = 400

    let raf: number
    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      if (particles.current.length > 300) {
        particles.current.splice(0, particles.current.length - 300)
      }

      particles.current = particles.current.filter((p) => p.life < p.maxLife)

      for (const p of particles.current) {
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.97
        p.vy *= 0.97
        p.life++

        const t = Math.max(1 - p.life / p.maxLife, 0)
        const radius = Math.max(p.size * t, 0.01)

        ctx.globalAlpha = t
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('click', handleClick)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[60] hidden md:block"
    />
  )
}