import { useState } from 'react'
import styles from './FAQItem.module.css'

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleOpen = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className={styles.faqItem}>
      <button className={styles.questionButton} onClick={toggleOpen}>
        <span>{question}</span>
        <span className={styles.icon}>{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && <p className={styles.answer}>{answer}</p>}
    </div>
  )
}

export default FAQItem
