import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Pricing from './components/Pricing'
import Doctors from './components/Doctors'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import BookingForm from './components/BookingForm'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingContact from './components/FloatingContact'
import CursorFx from './components/CursorFx'
import ParticleField from './components/ParticleField'

export default function App() {
  return (
    <>
      {/* Nền cố định toàn trang: gradient sáng + mạng lưới hạt tương tác theo chuột */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-brand-50/70 via-white to-brand-50/50" />
      <ParticleField
        className="fixed inset-0 -z-10 h-full w-full"
        dotColor="rgba(16, 135, 137, 0.45)"
        lineRgb="16, 135, 137"
        density={16000}
        maxCount={80}
      />

      <CursorFx />
      <Navbar />
      <main className="relative">
        <Hero />
        <Services />
        <WhyUs />
        <Pricing />
        <Doctors />
        <Gallery />
        <Testimonials />
        <BookingForm />
        <FAQ />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
