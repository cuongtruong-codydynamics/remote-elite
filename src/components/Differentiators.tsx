import { motion } from 'framer-motion'

const items = [
  {
    title: 'Multi-vendor connectivity',
    body: 'Connect medical imaging systems from all manufacturers — including Siemens, Philips, GE, and Canon.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="14" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="26" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M14 20h12" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    title: 'Global marketplace for MedTech talent',
    body: 'Easily book the additional MedTech experts your facility needs — once or on an ongoing basis.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="14" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M9 30c1.8-5 5.5-8 11-8s9.2 3 11 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path d="M28 12l2.5 2.5L36 9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Highly secure & quality-assured',
    body: 'Multi-factor authentication, end-to-end encryption, and continuous cloud security monitoring.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 7 30 11v8c0 7-4.5 11.5-10 13-5.5-1.5-10-6-10-13v-8L20 7z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M16.5 20.5 19 23l5-5.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Multi-modality connectivity',
    body: 'Connect diagnostic imaging systems today — MRI, CT, and more modalities as your network grows.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="7" y="10" width="11" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <rect x="22" y="10" width="11" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="12.5" cy="18" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M25 16h5M25 20h5M25 24h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Plug-and-play — no VPN required',
    body: 'Connect your imaging systems in minutes for vendor-independent remote access.',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M14 18V12a6 6 0 0 1 12 0v6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <rect x="11" y="18" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="20" cy="25" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'EliteCover',
    body: 'Comprehensive liability insurance for external staff booked via the Remote Elite marketplace. Always included. Always free.',
    featured: true,
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 8l3.2 6.5 7.2 1-5.2 5.1 1.2 7.2L20 24.5 13.6 27.8l1.2-7.2-5.2-5.1 7.2-1L20 8z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export default function Differentiators() {
  return (
    <section className="section diff" id="apart">
      <div className="container">
        <motion.div
          className="diff-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">What sets us apart</p>
          <h2 className="section-title">Engineered for diagnostic imaging</h2>
          <p className="section-lead">
            Built around real acquisition workflows — secure, vendor-neutral, ready in minutes.
          </p>
        </motion.div>

        <div className="diff-grid">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              className={`diff-item${item.featured ? ' is-featured' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <div className="diff-top">
                <span className="diff-icon">{item.icon}</span>
                <span className="diff-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.featured ? (
                <span className="diff-badge">Always included</span>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
