import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../../components/Hero/Hero.jsx'
import FeatureCard from '../../components/FeatureCard/FeatureCard.jsx'
import features from '../../data/features.js'
import styles from './Home.module.css'

function Home() {
  useEffect(() => {
    document.title = 'LearnHub | Home'
  }, [])

  return (
    <div>
      <Hero />

      <section className={`container ${styles.section}`}>
        <h2 className={styles.sectionHeading}>Why Choose LearnHub</h2>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <section className={`container ${styles.benefits}`}>
        <div className={styles.benefitsText}>
          <h2 className={styles.sectionHeading}>Learn Skills That Matter</h2>
          <p className={styles.benefitsDescription}>
            Our courses are designed to be simple and practical, so you can
            build real skills without getting overwhelmed by unnecessary
            theory. Every course focuses on things you can actually use.
          </p>
          <Link to="/courses" className={styles.benefitsLink}>
            View All Courses →
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
