import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.heading}>
          Learn New Skills, Anytime, Anywhere
        </h1>
        <p className={styles.description}>
          LearnHub gives you access to beginner friendly courses in web
          development, design and programming, taught by experienced
          instructors and built to fit your own schedule.
        </p>
        <Link to="/courses" className={styles.ctaButton}>
          Explore Courses
        </Link>
      </div>
    </section>
  )
}

export default Hero
