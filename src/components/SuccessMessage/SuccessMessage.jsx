import styles from './SuccessMessage.module.css'

function SuccessMessage({ name }) {
  return (
    <div className={styles.successBox}>
      <p className={styles.title}>Thank you{name ? `, ${name}` : ''}!</p>
      <p className={styles.text}>
        Your message has been submitted successfully. We will get back to
        you soon.
      </p>
    </div>
  )
}

export default SuccessMessage
