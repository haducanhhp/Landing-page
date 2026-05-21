import { useEffect, useRef } from 'react'

// Quầng sáng mềm bám theo con trỏ trên toàn trang (không có vòng tròn viền).
// Chỉ bật trên thiết bị có chuột thật.
export default function CursorFx() {
  const glowRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)').matches
    if (!fine) return

    const glow = glowRef.current
    const onMove = (e) => {
      if (glow) glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }
    const hide = () => glow && (glow.style.opacity = '0')
    const show = () => glow && (glow.style.opacity = '1')

    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseenter', show)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseenter', show)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden="true">
      <div
        ref={glowRef}
        className="absolute left-0 top-0 -ml-[140px] -mt-[140px] h-[280px] w-[280px] rounded-full transition-opacity duration-300 will-change-transform"
        style={{ background: 'radial-gradient(circle, rgba(27,168,170,0.13), transparent 62%)' }}
      />
    </div>
  )
}
