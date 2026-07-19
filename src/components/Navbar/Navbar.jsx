import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const linkClass = ({ isActive }) => {
    return isActive ? `${styles.link} ${styles.activeLink}` : styles.link
  }

  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.navbarInner}`}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          Learn<span>Hub</span>
        </NavLink>

        <button className={styles.menuButton} onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ''}`}>
          <NavLink to="/" className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/courses" className={linkClass} onClick={closeMenu}>
            Courses
          </NavLink>
          <NavLink to="/about" className={linkClass} onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
