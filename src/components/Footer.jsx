import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">© {new Date().getFullYear()} Jane Doe</p>

        <ul className="footer__links">
          <li>
            {/* Placeholder — replace with real email */}
            <a href="mailto:hello@placeholder.com">hello@placeholder.com</a>
          </li>
          <li>
            {/* Placeholder — replace with real LinkedIn URL */}
            <a href="https://www.linkedin.com/in/placeholder" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            {/* Placeholder — replace with real GitHub URL */}
            <a href="https://github.com/placeholder" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
