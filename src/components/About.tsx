import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-layout">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">About Remote Elite</p>
          <h2 className="section-title">
            Built for the MRI suite — this is only the beginning
          </h2>
          <div className="about-body">
            <p>
              Remotely operate your <strong>MRI and CT</strong> fleet with a
              platform designed around real scanning workflows.
            </p>
            <p>
              <strong>Remote Elite</strong> enables{' '}
              <strong>Remote Scanning</strong> and{' '}
              <strong>Remote Support</strong> — so technologists can acquire
              images, coach colleagues, and keep magnets productive from
              anywhere.
            </p>
            <p>
              Use it with your own staff for hybrid work, or book{' '}
              <strong>Elite Stars</strong> from the marketplace when you need
              extra capacity.
            </p>
          </div>
        </motion.div>

        <motion.figure
          className="about-visual"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <img
            src="/mri-suite.png"
            alt="Modern MRI scanner in a clinical imaging suite with patient table ready"
          />
          <figcaption>
            <span>1.5T MRI suite</span>
            <span>Ready for remote scanning</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
