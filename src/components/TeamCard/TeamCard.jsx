import styles from './TeamCard.module.css'

function TeamCard({ image, name, role, bio }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={`Photo of ${name}`} className={styles.image} />
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>
      <p className={styles.bio}>{bio}</p>
    </div>
  )
}

export default TeamCard
