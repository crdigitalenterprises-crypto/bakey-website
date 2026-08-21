import { useMemo } from 'react'

export default function ParticleBackground() {
  const sparkles = useMemo(() => {
    return Array.from({ length: 45 }).map((_, i) => {
      const size = Math.random() * 5 + 2
      return {
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size,
        dur: Math.random() * 6 + 4,
        delay: Math.random() * 6,
        peak: Math.random() * 0.5 + 0.4,
      }
    })
  }, [])

  return (
    <div className="bg-canvas" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            ['--dur' as string]: `${s.dur}s`,
            ['--delay' as string]: `${s.delay}s`,
            ['--peak' as string]: s.peak,
          }}
        />
      ))}
    </div>
  )
}
