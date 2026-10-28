import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Participation from './components/Participation'
import Benefits from './components/Benefits'
import Differentiators from './components/Differentiators'
import HowItWorks from './components/HowItWorks'
import Demo from './components/Demo'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Participation />
        <Benefits />
        <Differentiators />
        <HowItWorks />
        <Demo />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
