import { motion } from 'framer-motion'

const columns = [
  {
    title: 'Planning',
    items: [
      'Shared calendars for technologists and physicians',
      'Marketplace booking for external specialists',
      'Qualification checks for marketplace talent',
    ],
  },
  {
    title: 'Acquisition',
    items: [
      'Real-time MRI console control & screen share',
      'Video, chat, and multi-camera suite view',
      'Multi-session parallel scanning support',
    ],
  },
  {
    title: 'Documentation',
    items: [
      'Session logs and quality evaluation',
      'Integrated invoicing and payments',
      'BI reports across scanners and sites',
    ],
  },
]

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <motion.div
          className="features-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Platform</p>
          <h2 className="section-title">Digitize the MRI acquisition workflow</h2>
          <p className="section-lead">
            From protocol planning to live scanning and session documentation.
          </p>
        </motion.div>

        <motion.div
          className="features-shot"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/mri-console.jpg"
            alt="MRI acquisition console showing a brain scan on the diagnostic workstation"
          />
          <div className="features-shot-caption">
            <strong>Remote console experience</strong>
            <span>Collaborate on sequences as if you were in the control room.</span>
          </div>
        </motion.div>

        <div className="features-grid">
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              className="feature-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h3>{col.title}</h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
