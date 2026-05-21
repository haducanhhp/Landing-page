import { reasons } from '../data'
import Icon from './Icon'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'
import { useTilt } from '../hooks/useTilt'

function ReasonCard({ reason }) {
  const tilt = useTilt({ max: 7, lift: 6 })
  return (
    <div
      {...tilt}
      className="group flex h-full flex-col items-center rounded-2xl bg-white p-7 text-center shadow-sm transition-shadow duration-300 [transform-style:preserve-3d] hover:shadow-xl"
    >
      <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
        <Icon name={reason.icon} className="h-8 w-8" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-slate-800">{reason.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{reason.desc}</p>
    </div>
  )
}

export default function WhyUs() {
  return (
    <section className="bg-brand-100/30 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cam kết của chúng tôi"
          title="Tại sao chọn Nha khoa ABC?"
          subtitle="Hơn 10.000 khách hàng đã tin tưởng lựa chọn chúng tôi cho nụ cười của mình."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <FadeIn key={r.title} delay={i * 80} variant="zoom">
              <ReasonCard reason={r} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
