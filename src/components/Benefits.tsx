import { motion } from 'framer-motion'

const items = [
  {
    label: 'Securing patient care',
    title: 'Always ready',
    detail:
      'Cover routine exams, off-peak hours, and specialty protocols — so patients are never waiting on staffing gaps.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="20" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M20 6v4M20 30v4M6 20h4M30 20h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Productivity',
    title: 'Optimize workflows. Scale expertise. Reduce costs.',
    detail:
      'Run more exams with the same team — share specialists across sites and keep every system productive.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M8 28 16 16l7 8 9-16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 32h24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Knowledge building & transfer',
    title: 'On-the-job training — from home or on site',
    detail:
      'Coach colleagues live on the console. Transfer protocols, tips, and specialty skills without travel.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="7" y="10" width="26" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="20" cy="19" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M14 32h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Staff satisfaction & retention',
    title: 'Hybrid work environment',
    detail:
      'Offer a mix of on-site and remote shifts — better coverage for the network, better balance for your team.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="14" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="27" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M6 30c1.5-4.5 5-7 8-7s6.5 2.5 8 7M19 30c1.2-3.5 4-5.5 6.5-5.5S31.5 26.5 33 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

export default function Benefits() {
  return (
    <section className="section benefits" id="why">
      <div className="benefits-glow" aria-hidden="true" />
      <div className="container">
        <motion.div
          className="benefits-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Why Remote Elite</p>
          <h2 className="section-title">
            Keep every system productive — for every patient
          </h2>
          <p className="section-lead">
            Solve staffing and expertise gaps across your diagnostic imaging fleet.
          </p>
        </motion.div>

        <div className="benefits-grid">
          {items.map((item, i) => (
            <motion.article
              key={item.label}
              className="benefit-item"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
            >
              <div className="benefit-top">
                <span className="benefit-icon">{item.icon}</span>
                <span className="benefit-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <small>{item.label}</small>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
