import { NavLink } from 'react-router-dom'
import './Nav.css'

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner container">
        <NavLink to="/" className="nav__logo" end>
          Jane Doe
        </NavLink>

        <nav aria-label="Primary">
          <ul className="nav__links">
            <li>
              <NavLink to="/" end>
                Work
              </NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <a href="/cv.pdf" download>
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
