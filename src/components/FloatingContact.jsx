import { clinic } from '../data'
import Icon from './Icon'

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Zalo */}
      <a
        href={clinic.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo"
        className="group flex items-center gap-2"
      >
        <span className="hidden rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-md group-hover:block">
          Chat Zalo
        </span>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/40 transition-transform hover:scale-105">
          <span className="absolute inset-0 animate-ping rounded-full bg-sky-500/40" />
          <span className="relative text-sm font-extrabold">Zalo</span>
        </span>
      </a>

      {/* Hotline */}
      <a
        href={`tel:${clinic.hotlineRaw}`}
        aria-label={`Gọi hotline ${clinic.hotline}`}
        className="group flex items-center gap-2"
      >
        <span className="hidden rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-md group-hover:block">
          {clinic.hotline}
        </span>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/40 transition-transform hover:scale-105">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-600/40" />
          <Icon name="phone" className="relative h-6 w-6" />
        </span>
      </a>
    </div>
  )
}
