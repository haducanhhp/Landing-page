import { useRef } from 'react'

// Nghiêng 3D theo vị trí con trỏ. Trả về props gắn vào phần tử cần hiệu ứng.
export function useTilt({ max = 9, lift = 8 } = {}) {
  const ref = useRef(null)

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el || reduce || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transition = 'transform 0s'
    el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(
      px * max
    ).toFixed(2)}deg) translateY(-${lift}px)`
  }

  const onPointerLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.5s ease'
    el.style.transform = ''
  }

  return { ref, onPointerMove, onPointerLeave, style: { willChange: 'transform' } }
}
