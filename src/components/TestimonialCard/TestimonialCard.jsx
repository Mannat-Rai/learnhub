import styles from './TestimonialCard.module.css'

function TestimonialCard({ name, role, feedback }) {
  return (
    <div className={styles.card}>
      <p className={styles.feedback}>"{feedback}"</p>
      <h4 className={styles.name}>{name}</h4>
      <p className={styles.role}>{role}</p>
    </div>
  )
}

export default TestimonialCard
