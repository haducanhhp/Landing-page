import { pricing } from '../data'
import Icon from './Icon'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Pricing() {
  return (
    <section id="bang-gia" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Bảng giá"
          title="Bảng giá dịch vụ tham khảo"
          subtitle="Chi phí minh bạch, rõ ràng. Liên hệ để được tư vấn và báo giá chính xác."
        />

        <FadeIn>
          <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-600 text-white">
                  <th className="px-5 py-4 text-sm font-semibold sm:px-7 sm:text-base">Dịch vụ</th>
                  <th className="px-5 py-4 text-right text-sm font-semibold sm:px-7 sm:text-base">
                    Giá tham khảo
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((row, i) => (
                  <tr
                    key={row.service}
                    className={`border-t border-slate-100 transition-colors hover:bg-brand-50/60 ${
                      i % 2 ? 'bg-slate-50/50' : 'bg-white'
                    }`}
                  >
                    <td className="px-5 py-4 font-medium text-slate-700 sm:px-7">{row.service}</td>
                    <td className="px-5 py-4 text-right font-bold text-brand-700 sm:px-7">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 flex items-center justify-center gap-2 text-sm italic text-slate-500">
            <Icon name="shield" className="h-4 w-4 text-brand-500" />
            Giá có thể thay đổi tùy tình trạng răng và phương pháp điều trị cụ thể.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
