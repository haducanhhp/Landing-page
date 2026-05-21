import FadeIn from './FadeIn'

export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <FadeIn className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="text-sm font-bold uppercase tracking-wider text-brand-600">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-slate-600">{subtitle}</p>}
    </FadeIn>
  )
}
