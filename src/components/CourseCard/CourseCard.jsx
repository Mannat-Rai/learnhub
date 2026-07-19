import styles from './CourseCard.module.css'

function CourseCard({ title, instructor, duration, price }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.instructor}>Instructor: {instructor}</p>
      <p className={styles.duration}>Duration: {duration}</p>
      <p className={styles.price}>{price}</p>
    </div>
  )
}

export default CourseCard
