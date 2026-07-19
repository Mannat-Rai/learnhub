import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.column}>
          <h3 className={styles.logo}>
            Learn<span>Hub</span>
          </h3>
          <p className={styles.text}>
            Simple and affordable online courses to help you build real
            skills at your own pace.
          </p>
        </div>

        <div className={styles.column}>
          <h4 className={styles.heading}>Quick Links</h4>
          <ul className={styles.linkList}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4 className={styles.heading}>Contact Us</h4>
          <p className={styles.text}>Email: support@learnhub.com</p>
          <p className={styles.text}>Phone: +91 98765 43210</p>
          <p className={styles.text}>Lucknow, Uttar Pradesh, India</p>
        </div>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} LearnHub. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
