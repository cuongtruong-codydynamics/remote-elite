import { motion } from 'framer-motion'
import MriGantry from './MriGantry'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <MriGantry />

      <div className="hero-content">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Remote control platform for diagnostic imaging
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-title-remote">Remote</span>
          <span className="hero-title-elite">Elite</span>
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
        >
          Expert Diagnostic Imaging. Anywhere.
        </motion.p>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26 }}
        >
          Drive imaging systems in real time — secure, vendor-neutral, built for
          healthcare networks.
        </motion.p>

        <motion.div
          className="btn-group"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
        >
          <a href="#demo" className="btn btn-primary">
            Book a demo
          </a>
          <a href="#about" className="btn btn-ghost">
            Explore the platform
          </a>
        </motion.div>
      </div>
    </section>
  )
}
