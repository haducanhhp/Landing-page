import { clinic, navLinks } from '../data'
import Icon from './Icon'

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-500"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
                <Icon name="whitening" className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold text-white">{clinic.name}</span>
            </div>
            <p className="mt-4 text-sm text-slate-400">{clinic.slogan}.</p>
            <div className="mt-5 flex gap-3">
              <Social href={clinic.facebook} label="Facebook">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1z" />
                </svg>
              </Social>
              <Social href={clinic.instagram} label="Instagram">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </Social>
              <Social href={clinic.zalo} label="Zalo">
                <span className="text-xs font-extrabold">Zalo</span>
              </Social>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Liên kết nhanh</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-slate-400 transition-colors hover:text-brand-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white">Thông tin liên hệ</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                <span className="text-slate-400">{clinic.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`tel:${clinic.hotlineRaw}`} className="text-slate-400 hover:text-brand-300">
                  {clinic.hotline}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="clock" className="h-5 w-5 shrink-0 text-brand-400" />
                <span className="text-slate-400">{clinic.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white">Bản đồ</h3>
            <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-white/10">
              <iframe
                title="Bản đồ Nha khoa ABC"
                src="https://www.google.com/maps?q=Hai%20Phong&output=embed"
                className="h-40 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © {year} {clinic.name}. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
  )
}
