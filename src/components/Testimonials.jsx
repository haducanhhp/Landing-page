import { testimonials } from '../data'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'
import Stars from './Stars'
import { useTilt } from '../hooks/useTilt'

function TestimonialCard({ item }) {
  const tilt = useTilt({ max: 6, lift: 5 })
  return (
    <figure
      {...tilt}
      className="flex h-full flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-7 shadow-sm transition-shadow duration-300 [transform-style:preserve-3d] hover:border-brand-200 hover:bg-white hover:shadow-lg"
    >
      <Stars rating={item.rating} />
      <blockquote className="mt-4 flex-1 text-slate-700">“{item.content}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="h-11 w-11 rounded-full object-cover"
        />
        <div>
          <p className="font-bold text-slate-800">{item.name}</p>
          <p className="text-sm text-slate-500">Khách hàng</p>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section id="danh-gia" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Đánh giá"
          title="Khách hàng nói gì về chúng tôi"
          subtitle="Niềm tin và sự hài lòng của khách hàng là động lực lớn nhất của Nha khoa ABC."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 100} variant={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
              <TestimonialCard item={t} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
