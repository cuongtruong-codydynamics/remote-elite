import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'

const roles = [
  'Radiology director',
  'Imaging technologist / lead',
  'IT / PACS administrator',
  'Hospital operations',
  'Other',
]

const interests = [
  'Remote acquisition with our own staff',
  'Marketplace / Elite Stars',
  'Remote support & training',
  'Multi-site network rollout',
]

type Status = 'idle' | 'submitting' | 'success'

export default function Demo() {
  const [status, setStatus] = useState<Status>('idle')
  const [interest, setInterest] = useState<string[]>([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    scanners: '',
    message: '',
  })

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function toggleInterest(item: string) {
    setInterest((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    )
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')
    window.setTimeout(() => setStatus('success'), 700)
  }

  return (
    <section className="section demo" id="demo">
      <div className="container demo-layout">
        <motion.div
          className="demo-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Book a demo</p>
          <h2 className="section-title">See remote diagnostic imaging in action</h2>
          <p className="section-lead">
            Tell us about your sites and systems — we’ll schedule a live walkthrough
            of Remote Elite with your team.
          </p>

          <ul className="demo-points">
            <li>Live console control & multi-camera suite view</li>
            <li>Vendor-neutral imaging connectivity</li>
            <li>Security, workflow, and marketplace overview</li>
          </ul>

          <p className="demo-alt">
            Prefer email?{' '}
            <a href="mailto:hello@remoteelite.com">hello@remoteelite.com</a>
          </p>
        </motion.div>

        <motion.div
          className="demo-form-wrap"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          {status === 'success' ? (
            <div className="demo-success" role="status">
              <p className="demo-success-kicker">Request received</p>
              <h3>Thanks — we’ll be in touch shortly.</h3>
              <p>
                A Remote Elite specialist will reach out to schedule your demo,
                usually within one business day.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setStatus('idle')
                  setForm({
                    name: '',
                    email: '',
                    organization: '',
                    role: '',
                    scanners: '',
                    message: '',
                  })
                  setInterest([])
                }}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form className="demo-form" onSubmit={onSubmit} noValidate>
              <div className="demo-grid">
                <label className="demo-field">
                  <span>Full name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Alex Nguyen"
                  />
                </label>

                <label className="demo-field">
                  <span>Work email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="alex@hospital.org"
                  />
                </label>

                <label className="demo-field">
                  <span>Organization</span>
                  <input
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    required
                    value={form.organization}
                    onChange={(e) => update('organization', e.target.value)}
                    placeholder="Hospital or imaging network"
                  />
                </label>

                <label className="demo-field">
                  <span>Role</span>
                  <span className="demo-select">
                    <select
                      name="role"
                      required
                      value={form.role}
                      onChange={(e) => update('role', e.target.value)}
                      className={form.role ? '' : 'is-placeholder'}
                    >
                      <option value="" disabled>
                        Select your role
                      </option>
                      {roles.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="demo-select-chevron"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.5 7.5 10 12l4.5-4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </label>

                <label className="demo-field demo-field-full">
                  <span>Number of imaging systems (optional)</span>
                  <input
                    type="text"
                    name="scanners"
                    inputMode="numeric"
                    value={form.scanners}
                    onChange={(e) => update('scanners', e.target.value)}
                    placeholder="e.g. 4 MRI, 2 CT, 1 US"
                  />
                </label>
              </div>

              <fieldset className="demo-interests">
                <legend>What are you interested in?</legend>
                <div className="demo-interest-list">
                  {interests.map((item) => {
                    const checked = interest.includes(item)
                    return (
                      <label
                        key={item}
                        className={`demo-chip${checked ? ' is-on' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(item)}
                        />
                        {item}
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <label className="demo-field demo-field-full">
                <span>Message (optional)</span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Sites, modalities, timelines, or questions for the walkthrough…"
                />
              </label>

              <div className="demo-submit">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending…' : 'Request a demo'}
                </button>
                <p className="demo-note">
                  By submitting, you agree we may contact you about Remote Elite.
                  No spam.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
