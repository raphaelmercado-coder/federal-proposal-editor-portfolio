import Hero from '../sections/Hero'
import Problem from '../sections/Problem'
import HowItWorks from '../sections/HowItWorks'
import Architecture from '../sections/Architecture'
import Demo from '../sections/Demo'
import Philosophy from '../sections/Philosophy'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-stone-900 antialiased">
      <Hero />
      <Problem />
      <HowItWorks />
      <Architecture />
      <Demo />
      <Philosophy />
      <Footer />
    </div>
  )
}
