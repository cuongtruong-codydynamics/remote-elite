import { motion } from 'framer-motion'

const steps = [
  {
    title: 'Connect your systems',
    body: 'Create your profile, invite technologists, and plug in imaging systems — no VPN required.',
    glyph: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <ellipse cx="32" cy="30" rx="22" ry="20" fill="none" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="32" cy="30" rx="10" ry="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="32" cy="30" r="3" fill="currentColor" />
        <path d="M32 40 L52 50" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Plan & book talent',
    body: 'Schedule internal staff or book Elite Stars from the marketplace for each slot.',
    glyph: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="12" y="16" width="40" height="36" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 28h40M24 16v-4M40 16v-4" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="40" r="3" fill="currentColor" />
        <circle cx="36" cy="40" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Acquire remotely',
    body: 'Drive the console in real time — protocols, patient care, and quality from anywhere.',
    glyph: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="14" width="48" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="32" cy="30" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 54h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 46v8" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="container">
        <motion.div
          className="how-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">How it works</p>
          <h2 className="section-title">From suite to remote console in three steps</h2>
          <p className="section-lead">
            A remote control platform for your own staff and external imaging professionals.
          </p>
        </motion.div>

        <div className="steps">
          {steps.map((step, i) => (
            <motion.article
              key={step.title}
              className="step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="step-glyph">{step.glyph}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="how-cta btn-group"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a href="#demo" className="btn btn-primary">
            Book a demo
          </a>
          <a href="#participation" className="btn btn-outline">
            Become a member
          </a>
        </motion.div>
      </div>
    </section>
  )
}
