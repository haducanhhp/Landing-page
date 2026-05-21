import { services } from '../data'
import Icon from './Icon'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'
import { useTilt } from '../hooks/useTilt'

function ServiceCard({ service }) {
  const tilt = useTilt({ max: 9, lift: 6 })
  return (
    <article
      {...tilt}
      className="group h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-shadow duration-300 [transform-style:preserve-3d] hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
    >
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-xl font-bold text-slate-800">{service.name}</h3>
      <p className="mt-2 text-slate-600">{service.desc}</p>
    </article>
  )
}

export default function Services() {
  return (
    <section id="dich-vu" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Dịch vụ"
          title="Dịch vụ nha khoa toàn diện"
          subtitle="Đáp ứng mọi nhu cầu chăm sóc và thẩm mỹ răng miệng cho cả gia đình bạn."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeIn key={s.name} delay={i * 80}>
              <ServiceCard service={s} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
