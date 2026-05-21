import { useState } from 'react'
import { clinic, services } from '../data'
import Icon from './Icon'
import FadeIn from './FadeIn'

const emptyForm = { name: '', phone: '', service: '', date: '', note: '' }

// Endpoint nhận booking ở admin (dental-clinic).
// Dev: cần admin chạy ở localhost:3000. Prod: set VITE_BOOKING_API_URL.
const BOOKING_URL =
  import.meta.env.VITE_BOOKING_API_URL || 'http://localhost:3000/api/public/booking'

export default function BookingForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Vui lòng nhập họ tên'
    if (!form.phone.trim()) next.phone = 'Vui lòng nhập số điện thoại'
    else if (!/^0\d{9,10}$/.test(form.phone.replace(/\s/g, '')))
      next.phone = 'Số điện thoại không hợp lệ (VD: 0123456789)'
    if (!form.service) next.service = 'Vui lòng chọn dịch vụ'
    if (!form.date) next.date = 'Vui lòng chọn ngày mong muốn'
    return next
  }

  const handleSubmit = async () => {
    setServerError('')
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch(BOOKING_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:           form.name.trim(),
          phone:          form.phone.replace(/\s/g, ''),
          service:        form.service,
          preferred_date: form.date,
          note:           form.note.trim() || null,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setServerError(json.error || 'Không gửi được yêu cầu, vui lòng gọi điện trực tiếp')
        return
      }
      setForm(emptyForm)
      setToast(true)
      setTimeout(() => setToast(false), 4500)
    } catch (e) {
      setServerError('Mất kết nối, vui lòng thử lại')
    } finally {
      setSubmitting(false)
    }
  }

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-slate-700 outline-none transition focus:ring-4 focus:ring-brand-100'
  const errClass = (field) =>
    errors[field] ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-400'

  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="lien-he" className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <FadeIn variant="left" className="text-white">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-100">Đặt lịch hẹn</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Đặt lịch khám ngay hôm nay
          </h2>
          <p className="mt-4 text-brand-50">
            Để lại thông tin, đội ngũ của chúng tôi sẽ liên hệ xác nhận lịch hẹn trong thời gian
            sớm nhất. Khám và tư vấn hoàn toàn miễn phí.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-brand-100">Hotline / Zalo</p>
                <a href={`tel:${clinic.hotlineRaw}`} className="font-bold hover:underline">
                  {clinic.hotline}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                <Icon name="clock" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-brand-100">Giờ làm việc</p>
                <p className="font-bold">{clinic.hours}</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                <Icon name="mapPin" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-brand-100">Địa chỉ</p>
                <p className="font-bold">{clinic.address}</p>
              </div>
            </li>
          </ul>
        </FadeIn>

        <FadeIn variant="right" delay={120}>
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="space-y-4">
              <div>
                <label htmlFor="bk-name" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  id="bk-name"
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Nguyễn Văn A"
                  className={`${inputBase} ${errClass('name')}`}
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="bk-phone" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  inputMode="numeric"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="0123 456 789"
                  className={`${inputBase} ${errClass('phone')}`}
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="bk-service" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Dịch vụ quan tâm <span className="text-red-500">*</span>
                </label>
                <select
                  id="bk-service"
                  value={form.service}
                  onChange={update('service')}
                  className={`${inputBase} ${errClass('service')} ${form.service ? '' : 'text-slate-400'}`}
                >
                  <option value="">-- Chọn dịch vụ --</option>
                  {services.map((s) => (
                    <option key={s.name} value={s.name} className="text-slate-700">
                      {s.name}
                    </option>
                  ))}
                  <option value="Khác" className="text-slate-700">Tư vấn khác</option>
                </select>
                {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
              </div>

              <div>
                <label htmlFor="bk-date" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Ngày mong muốn <span className="text-red-500">*</span>
                </label>
                <input
                  id="bk-date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={update('date')}
                  className={`${inputBase} ${errClass('date')}`}
                />
                {errors.date && <p className="mt-1 text-sm text-red-500">{errors.date}</p>}
              </div>

              <div>
                <label htmlFor="bk-note" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Ghi chú
                </label>
                <textarea
                  id="bk-note"
                  rows={3}
                  value={form.note}
                  onChange={update('note')}
                  placeholder="Mô tả tình trạng hoặc khung giờ thuận tiện..."
                  className={`${inputBase} resize-none border-slate-200 focus:border-brand-400`}
                />
              </div>

              {serverError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {serverError}
                </div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-shine flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {submitting && (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
                )}
                {submitting ? 'Đang gửi...' : 'Gửi yêu cầu đặt lịch'}
              </button>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Toast thông báo thành công */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-2xl ring-1 ring-slate-100">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
            <Icon name="check" className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-slate-800">Đặt lịch thành công!</p>
            <p className="text-sm text-slate-500">Chúng tôi sẽ liên hệ xác nhận trong giây lát.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
