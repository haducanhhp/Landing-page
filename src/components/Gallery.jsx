import { useEffect, useRef, useState } from 'react'
import { gallery } from '../data'
import Icon from './Icon'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Gallery() {
  const [active, setActive] = useState(0)
  const paused = useRef(false)
  const n = gallery.length

  const go = (i) => setActive(((i % n) + n) % n)

  // Tự chuyển ảnh, tạm dừng khi rê chuột vào.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % n)
    }, 4500)
    return () => clearInterval(id)
  }, [n])

  return (
    <section id="thu-vien" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Thư viện"
          title="Hình ảnh phòng khám"
          subtitle="Bấm vào ảnh hoặc các ảnh nhỏ để xem không gian và cơ sở vật chất của chúng tôi."
        />

        <FadeIn>
          {/* Ảnh lớn: bấm để chuyển ảnh kế tiếp, crossfade + zoom nhẹ */}
          <div
            className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-brand-900/10 ring-1 ring-slate-100"
            onClick={() => go(active + 1)}
            onMouseEnter={() => (paused.current = true)}
            onMouseLeave={() => (paused.current = false)}
          >
            {gallery.map((g, i) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            ))}

            {/* Lớp phủ + chú thích */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-12">
              <p className="text-sm font-semibold text-white drop-shadow sm:text-base">
                {gallery[active].alt}
              </p>
            </div>

            {/* Nút trước / sau */}
            <button
              type="button"
              aria-label="Ảnh trước"
              onClick={(e) => {
                e.stopPropagation()
                go(active - 1)
              }}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-slate-700 opacity-0 shadow-md transition-all hover:bg-white group-hover:opacity-100"
            >
              <Icon name="chevron" className="h-5 w-5 rotate-90" />
            </button>
            <button
              type="button"
              aria-label="Ảnh kế tiếp"
              onClick={(e) => {
                e.stopPropagation()
                go(active + 1)
              }}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-slate-700 opacity-0 shadow-md transition-all hover:bg-white group-hover:opacity-100"
            >
              <Icon name="chevron" className="h-5 w-5 -rotate-90" />
            </button>

            {/* Số thứ tự */}
            <span className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
              {active + 1} / {n}
            </span>
          </div>

          {/* Dải ảnh nhỏ */}
          <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
            {gallery.map((g, i) => (
              <button
                key={g.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Xem ${g.alt}`}
                className={`relative aspect-video overflow-hidden rounded-xl ring-2 transition-all duration-300 ${
                  i === active
                    ? 'scale-100 ring-brand-500'
                    : 'opacity-70 ring-transparent hover:opacity-100'
                }`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </button>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
