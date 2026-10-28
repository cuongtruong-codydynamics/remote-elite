import { useState } from 'react'
import { motion } from 'framer-motion'

const modes = [
  {
    short: 'In-network',
    meta: 'Own staff · same organization',
    title: 'Decentralized remote access within your healthcare organization',
    body: 'Experienced MedTech experts support colleagues remotely at other sites while they continue to perform routine examinations.',
    cases: [
      'Ad-hoc expert involvement — looking over a colleague’s shoulder with tips and tricks',
      'Short-term coverage for staffing shortages',
    ],
  },
  {
    short: 'From home',
    meta: 'Own staff · remote hybrid',
    title: 'Decentralized remote access from outside your organization',
    body: 'Experienced MedTech experts support colleagues across all sites in your network — remotely from home.',
    cases: [
      'Hybrid work models for your talent',
      'Optimized night-shift coverage',
      'Return-to-work programs after parental leave, sabbaticals, and other career breaks',
      'Retention through continuing education and professional development',
    ],
  },
  {
    short: 'Ops center',
    meta: 'Own staff · centralized hub',
    title: 'Centralized remote access from an on-site operations center',
    body: 'Experienced MedTech experts support colleagues remotely from a central remote operations center that you set up on site.',
    cases: [
      'Optimized workflows and staffing capacity (e.g. parallel multi-exam coverage)',
      'Image acquisition service center for partnered healthcare organizations',
    ],
  },
  {
    short: 'Marketplace',
    meta: 'External Elite Stars',
    title: 'Book external MedTech professionals via the marketplace',
    body: 'Experienced external MedTech experts can be booked through the Remote Elite marketplace to complement or support your team — once or ongoing.',
    cases: [
      'Covering absences (illness / vacation)',
      'Addressing structural staffing shortages during core and off-peak hours',
      'Offering specialty exams your team is not yet qualified for',
      'Knowledge transfer (continuous training, application support, onboarding)',
    ],
  },
]

export default function Participation() {
  const [active, setActive] = useState(0)
  const mode = modes[active]

  return (
    <section className="section participation" id="participation">
      <div className="container">
        <motion.div
          className="participation-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Membership</p>
          <h2 className="section-title">Participation options that fit your needs</h2>
          <p className="section-lead">
            Choose the application models that work best for your organization.
          </p>
        </motion.div>

        <motion.div
          className="mode-shell"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="mode-tabs" role="tablist" aria-label="Participation modes">
            {modes.map((m, i) => (
              <button
                key={m.short}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`mode-tab${active === i ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="mode-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="mode-tab-text">
                  <strong>{m.short}</strong>
                  <em>{m.meta}</em>
                </span>
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            className="mode-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mode-panel-kicker">
              Option {String(active + 1).padStart(2, '0')}
            </p>
            <h3>{mode.title}</h3>
            <p className="mode-panel-body">{mode.body}</p>

            <div className="mode-usecases">
              <h4>Example use cases</h4>
              <ul>
                {mode.cases.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="btn-group">
              <a href="#demo" className="btn btn-primary">
                Book a demo
              </a>
              <a href="#how" className="btn btn-outline">
                Become a member
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
