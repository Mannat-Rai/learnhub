import styles from './PricingCard.module.css'

function PricingCard({ planName, price, features, highlighted }) {
  return (
    <div className={highlighted ? `${styles.card} ${styles.highlighted}` : styles.card}>
      <h3 className={styles.planName}>{planName}</h3>
      <p className={styles.price}>{price}</p>
      <ul className={styles.featureList}>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  )
}

export default PricingCard
