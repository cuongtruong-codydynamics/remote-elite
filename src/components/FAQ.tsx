import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

type Category = 'Security' | 'Technical' | 'Legal' | 'Process'

interface FaqItem {
  cat: Category
  q: string
  a: string
}

const faqs: FaqItem[] = [
  {
    cat: 'Security',
    q: 'Does the Remote Elite platform meet security and data protection requirements?',
    a: 'The remote control platform is a full SaaS solution designed to meet the highest standards for data protection and security. Multi-factor authentication is built in. Independent security reviews were conducted during design and implementation, and we work with an external provider for continuous cloud security monitoring. GDPR conformity has been reviewed and confirmed by an independent institute.',
  },
  {
    cat: 'Security',
    q: 'What makes the IT security architecture unique?',
    a: 'Remote Elite is fully cloud-based — no on-premise servers to provision or maintain, and no VPN between remote staff and your internal network. Connected scanners and all participants need only an internet connection to establish an encrypted link to the Remote Elite cloud. Access is fully browser-based, so no local installations are required.',
  },
  {
    cat: 'Security',
    q: 'Is VPN or access to the internal network required to connect scanners?',
    a: 'No. Connecting scanners does not require access to your organization’s internal network, so there is no risk of external intrusion into that network. No VPN is needed. Scanners connect via a Remote Elite connector that only needs internet access for an encrypted HTTPS connection to the cloud. If desired, that connection can run through a segregated subnet.',
  },
  {
    cat: 'Security',
    q: 'How do you ensure remote device control cannot access the internal network?',
    a: 'There is no direct connection between the remote professional and your internal network (no VPN). The remote professional only accesses the connector through an HTTPS connection to the Remote Elite cloud.',
  },
  {
    cat: 'Technical',
    q: 'Can scanners from different manufacturers be connected?',
    a: 'Yes. The platform is fully vendor-neutral. Any scanner can be connected as long as the scanner workstation has monitor and keyboard interfaces.',
  },
  {
    cat: 'Technical',
    q: 'What are the minimum on-site technical requirements?',
    a: 'The scanner workstation needs a LAN port with internet (minimum 10 Mbit/s upload). Local staff need a PC with a standard browser and internet (minimum 16 Mbit/s download; 50 Mbit/s recommended).',
  },
  {
    cat: 'Technical',
    q: 'What are the minimum requirements for the remote professional?',
    a: 'Remote professionals only need a PC with internet (minimum 16 Mbit/s download; 50 Mbit/s recommended). Access is fully browser-based.',
  },
  {
    cat: 'Legal',
    q: 'Is remote scanner control legally permissible in clinical use?',
    a: 'The medical-law permissibility of using the Remote Elite platform (with its purpose-built features) for examinations in outpatient and inpatient settings has been reviewed by leading medical law firms for our pilot markets. Legal opinions for additional countries are prepared as we expand internationally.',
  },
  {
    cat: 'Process',
    q: 'Do I need intensive IT department support to connect my systems?',
    a: 'No. Installation is plug-and-play and can be performed by any staff member. You only need a LAN port with internet at the workstation.',
  },
  {
    cat: 'Process',
    q: 'Do our on-site processes need to change?',
    a: 'Remote Elite provides a structured set of SOPs for remote diagnostic imaging examinations. You can use them as a baseline or adapt them with our help to fit your needs.',
  },
  {
    cat: 'Process',
    q: 'Can physicians also connect to imaging systems through the platform?',
    a: 'Yes. Physicians in your organization can access the scanner during an examination once the local staff member grants access. Access is location-independent and fully browser-based, with multi-factor authentication.',
  },
]

const cats: Category[] = ['Security', 'Technical', 'Legal', 'Process']

export default function FAQ() {
  const [cat, setCat] = useState<Category>('Security')
  const [open, setOpen] = useState<number | null>(0)

  const filtered = useMemo(() => faqs.filter((f) => f.cat === cat), [cat])

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <motion.div
          className="faq-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Answers to your questions</h2>
        </motion.div>

        <div className="faq-cats" role="tablist" aria-label="FAQ categories">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={`faq-cat${cat === c ? ' is-active' : ''}`}
              onClick={() => {
                setCat(c)
                setOpen(0)
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="faq-list">
          {filtered.map((item, i) => (
            <div key={item.q} className={`faq-item${open === i ? ' is-open' : ''}`}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {item.q}
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>
              <div className="faq-a">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
