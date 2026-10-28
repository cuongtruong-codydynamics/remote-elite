export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="footer-logo">
              <img src="/logo-mark.png" alt="" className="footer-mark" />
              <span className="footer-logo-text">
                <span className="logo-name">
                  Remote<span>Elite</span>
                </span>
                <span className="logo-tag">Expert Diagnostic Imaging. Anywhere.</span>
              </span>
            </a>
            <p>
              The remote control platform for diagnostic imaging — acquire and
              support exams from anywhere, with secure remote expertise for your team.
            </p>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li>
                <a href="#faq">Help Center</a>
              </li>
              <li>
                <a href="mailto:hello@remoteelite.com">Contact</a>
              </li>
              <li>
                <a href="#demo">Book a demo</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <a href="#top">Imprint</a>
              </li>
              <li>
                <a href="#top">Privacy</a>
              </li>
              <li>
                <a href="#top">Cookie settings</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Remote Elite</span>
          <span>Inspired by modern remote imaging platforms</span>
        </div>
      </div>
    </footer>
  )
}
