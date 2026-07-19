import { useEffect } from 'react'
import TeamCard from '../../components/TeamCard/TeamCard.jsx'
import team from '../../data/team.js'
import styles from './About.module.css'

const timeline = [
  { id: 1, year: '2021', event: 'LearnHub started with just 2 courses and a handful of students.' },
  { id: 2, year: '2022', event: 'Expanded to 10+ courses and introduced student discussion forums.' },
  { id: 3, year: '2023', event: 'Crossed 1,000 students and added new instructors to the team.' },
  { id: 4, year: '2024', event: 'Redesigned the platform to make it simpler and easier to use.' }
]

function About() {
  useEffect(() => {
    document.title = 'LearnHub | About'
  }, [])

  return (
    <div className="container">
      <section className={styles.intro}>
        <h1 className={styles.heading}>About LearnHub</h1>
        <p className={styles.description}>
          LearnHub is a small online learning platform built to help
          students pick up practical skills through simple, self paced
          courses.
        </p>
      </section>

      <section className={styles.mvSection}>
        <div className={styles.mvCard}>
          <h2 className={styles.mvHeading}>Our Mission</h2>
          <p className={styles.mvText}>
            To make good quality learning material accessible and easy to
            understand for every student, regardless of their background.
          </p>
        </div>
        <div className={styles.mvCard}>
          <h2 className={styles.mvHeading}>Our Vision</h2>
          <p className={styles.mvText}>
            To become a trusted place where students can learn practical
            skills that help them grow personally and professionally.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Meet Our Team</h2>
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <TeamCard
              key={member.id}
              image={member.image}
              name={member.name}
              role={member.role}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Our Journey</h2>
        <div className={styles.timeline}>
          {timeline.map((item) => (
            <div className={styles.timelineItem} key={item.id}>
              <div className={styles.timelineYear}>{item.year}</div>
              <div className={styles.timelineEvent}>{item.event}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
