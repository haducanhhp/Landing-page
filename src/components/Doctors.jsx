import { doctors } from '../data'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'
import { useTilt } from '../hooks/useTilt'

function DoctorCard({ doctor }) {
  const tilt = useTilt({ max: 7, lift: 6 })
  return (
    <article
      {...tilt}
      className="group flex h-full flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm transition-shadow duration-300 [transform-style:preserve-3d] hover:shadow-xl"
    >
      <div className="relative">
        <span className="absolute inset-0 scale-110 rounded-full bg-brand-200/50 blur-md transition-transform duration-500 group-hover:scale-125 group-hover:bg-brand-300/60" />
        <img
          src={doctor.img}
          alt={doctor.name}
          loading="lazy"
          className="relative h-28 w-28 rounded-full object-cover ring-4 ring-white transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-800">{doctor.name}</h3>
      <p className="mt-1 text-sm font-semibold text-brand-600">{doctor.role}</p>
      <p className="mt-3 text-sm text-slate-600">{doctor.desc}</p>
    </article>
  )
}

export default function Doctors() {
  return (
    <section id="bac-si" className="bg-brand-100/30 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Đội ngũ"
          title="Đội ngũ bác sĩ chuyên môn cao"
          subtitle="Tận tâm, giàu kinh nghiệm và luôn cập nhật kỹ thuật điều trị tiên tiến nhất."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d, i) => (
            <FadeIn key={d.name} delay={i * 100} variant="zoom">
              <DoctorCard doctor={d} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
