import { motion } from 'framer-motion'

const packetsToMri = ['SEQ', 'CMD', 'CTRL']
const packetsToPc = ['IMG', 'LOG', 'ACK']

/** Hero stage — remote PC + MRI with bidirectional data streams */
export default function MriGantry() {
  return (
    <div className="mri-stage" aria-hidden="true">
      <div className="mri-room" />

      <div className="mri-visual">
        {/* Remote workstation */}
        <motion.div
          className="mri-pc"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="mri-pc-screen">
            <div className="mri-pc-bar">
              <span />
              <span />
              <span />
              <em>REMOTE ELITE · CONSOLE</em>
            </div>
            <div className="mri-pc-ui">
              <div className="mri-pc-scan" />
              <div className="mri-pc-cols">
                <i />
                <i />
                <i />
              </div>
              <div className="mri-pc-wave">
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <motion.b
                    key={n}
                    animate={{ scaleY: [0.4, 1, 0.55, 0.9, 0.4] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      delay: n * 0.12,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mri-pc-stand" />
          <div className="mri-pc-base" />
          <div className="mri-pc-label">Remote console</div>
        </motion.div>

        {/* Overlay link: console → MRI gantry */}
        <svg className="mri-link" viewBox="0 0 1000 320" preserveAspectRatio="none">
          <defs>
            <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4fd4ff" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#4fd4ff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#4fd4ff" stopOpacity="0.25" />
            </linearGradient>
            <filter id="linkGlow">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* console → MRI with upward arc */}
          <path
            id="pathToMri"
            d="M30 215 C 280 8, 620 8, 970 200"
            fill="none"
            stroke="url(#linkGrad)"
            strokeWidth="2.5"
            strokeDasharray="5 9"
          />
          <path
            id="pathToPc"
            d="M970 235 C 620 55, 280 55, 30 245"
            fill="none"
            stroke="url(#linkGrad)"
            strokeWidth="2.5"
            strokeDasharray="5 9"
            opacity="0.75"
          />

          <circle cx="30" cy="215" r="5" fill="#4fd4ff" opacity="0.9" filter="url(#linkGlow)" />
          <circle cx="970" cy="200" r="6" fill="#4fd4ff" opacity="0.95" filter="url(#linkGlow)" />
          <circle cx="970" cy="235" r="5" fill="#3dffb0" opacity="0.9" filter="url(#linkGlow)" />
          <circle cx="30" cy="245" r="4" fill="#3dffb0" opacity="0.85" filter="url(#linkGlow)" />

          {packetsToMri.map((label, i) => (
            <g key={`to-mri-${label}`} filter="url(#linkGlow)">
              <circle r="6" fill="#4fd4ff">
                <animateMotion
                  dur={`${2.4 + i * 0.35}s`}
                  repeatCount="indefinite"
                  begin={`${i * 0.7}s`}
                >
                  <mpath href="#pathToMri" />
                </animateMotion>
              </circle>
              <text
                fill="#e8fbff"
                fontSize="20"
                fontFamily="IBM Plex Sans, sans-serif"
                fontWeight="700"
                dy="-14"
                textAnchor="middle"
              >
                {label}
                <animateMotion
                  dur={`${2.4 + i * 0.35}s`}
                  repeatCount="indefinite"
                  begin={`${i * 0.7}s`}
                >
                  <mpath href="#pathToMri" />
                </animateMotion>
              </text>
            </g>
          ))}

          {packetsToPc.map((label, i) => (
            <g key={`to-pc-${label}`} filter="url(#linkGlow)">
              <circle r="5.5" fill="#3dffb0">
                <animateMotion
                  dur={`${2.8 + i * 0.3}s`}
                  repeatCount="indefinite"
                  begin={`${0.4 + i * 0.65}s`}
                >
                  <mpath href="#pathToPc" />
                </animateMotion>
              </circle>
              <text
                fill="#e8fff4"
                fontSize="20"
                fontFamily="IBM Plex Sans, sans-serif"
                fontWeight="700"
                dy="-14"
                textAnchor="middle"
              >
                {label}
                <animateMotion
                  dur={`${2.8 + i * 0.3}s`}
                  repeatCount="indefinite"
                  begin={`${0.4 + i * 0.65}s`}
                >
                  <mpath href="#pathToPc" />
                </animateMotion>
              </text>
            </g>
          ))}
        </svg>

        <div className="mri-machine">
          <motion.img
            className="mri-hero-img"
            src="/mri-hero.png"
            alt=""
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="mri-gantry-orbits">
            <motion.span
              className="mri-orbit o1"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="mri-orbit o2"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="mri-orbit o3"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />

            <motion.span
              className="mri-sat s1"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <i />
            </motion.span>
            <motion.span
              className="mri-sat s2"
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            >
              <i />
            </motion.span>
            <motion.span
              className="mri-sat s3"
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            >
              <i />
            </motion.span>
          </div>
        </div>
      </div>

      <div className="mri-vignette" />
    </div>
  )
}
