import { useEffect, useRef } from 'react'
import { clinic, stats, media } from '../data'
import Icon from './Icon'
import CountUp from './CountUp'
import ParticleField from './ParticleField'

export default function Hero() {
  const sectionRef = useRef(null)

  // Theo dõi con trỏ -> đặt biến CSS để spotlight & parallax phản ứng theo chuột.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    let raf = 0
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const px = x / r.width - 0.5
      const py = y / r.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
        el.style.setProperty('--px', px.toFixed(3))
        el.style.setProperty('--py', py.toFixed(3))
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-slate-900 pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      {/* Video nền tự phát (muted + loop). Poster hiển thị khi video đang tải. */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={media.heroPoster}
      >
        <source src={media.heroVideo} type="video/mp4" />
        <source src={media.heroVideoSd} type="video/mp4" />
      </video>

      {/* Lớp phủ tối để chữ trắng nổi rõ, dễ đọc trên video */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-brand-900/85 to-slate-900/90" />
      <div className="absolute inset-0 bg-slate-900/30" />

      {/* Mạng lưới hạt tương tác đẩy theo chuột */}
      <ParticleField className="absolute inset-0 h-full w-full" />

      {/* Spotlight bám theo con trỏ */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 35%), rgba(60,196,195,0.28), transparent 65%)',
        }}
      />

      {/* Khối nền trang trí trôi chậm + parallax theo chuột */}
      <div
        className="pointer-events-none absolute -right-24 -top-24"
        style={{ transform: 'translate(calc(var(--px, 0) * 40px), calc(var(--py, 0) * 40px))' }}
      >
        <div className="h-72 w-72 animate-floatSlow rounded-full bg-brand-500/25 blur-3xl" />
      </div>
      <div
        className="pointer-events-none absolute -left-20 top-40"
        style={{ transform: 'translate(calc(var(--px, 0) * -55px), calc(var(--py, 0) * -35px))' }}
      >
        <div className="h-64 w-64 animate-floatSlow rounded-full bg-sky-500/20 blur-3xl [animation-delay:3s]" />
      </div>

      {/* Dải chuyển mượt xuống section trắng phía dưới */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div
          className="animate-fadeUp text-center lg:text-left"
          style={{ transform: 'translate(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 10px))' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-300" />
            Phòng khám nha khoa uy tín tại Hải Phòng
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {clinic.slogan.split(', ')[0]},{' '}
            <span className="text-shimmer">{clinic.slogan.split(', ')[1]}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-200 lg:mx-0">
            {clinic.name} mang đến dịch vụ chăm sóc răng miệng toàn diện với đội ngũ bác sĩ
            giàu kinh nghiệm, công nghệ hiện đại và quy trình vô trùng đạt chuẩn.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#lien-he"
              className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-400/40 active:scale-95 sm:w-auto"
            >
              <Icon name="calendar" className="h-5 w-5" />
              Đặt lịch ngay
            </a>
            <a
              href={`tel:${clinic.hotlineRaw}`}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/40 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 active:scale-95 sm:w-auto"
            >
              <Icon name="phone" className="h-5 w-5 transition-transform group-hover:animate-wiggle" />
              Gọi {clinic.hotline}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <dt className="text-2xl font-extrabold text-white sm:text-3xl">
                  <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-xs text-slate-300 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="relative animate-fadeUp"
          style={{
            animationDelay: '150ms',
            transform: 'translate(calc(var(--px, 0) * -26px), calc(var(--py, 0) * -20px))',
          }}
        >
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-0 -rotate-6 rounded-[2.5rem] bg-brand-400/30" />
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80"
              alt="Bác sĩ nha khoa đang tư vấn cho khách hàng"
              loading="eager"
              className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-black/40 ring-1 ring-white/10"
            />
            <div className="absolute -bottom-5 -left-5 flex animate-floatY items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand-600">
                <Icon name="shield" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">Vô trùng tuyệt đối</p>
                <p className="text-xs text-slate-500">Đạt chuẩn Bộ Y tế</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
