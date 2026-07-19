import { useEffect } from 'react'
import CourseCard from '../../components/CourseCard/CourseCard.jsx'
import PricingCard from '../../components/PricingCard/PricingCard.jsx'
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard.jsx'
import FAQItem from '../../components/FAQItem/FAQItem.jsx'
import courses from '../../data/courses.js'
import testimonials from '../../data/testimonials.js'
import faqData from '../../data/faq.js'
import styles from './Courses.module.css'

const pricingPlans = [
  {
    id: 1,
    planName: 'Basic',
    price: '₹999 / month',
    features: ['Access to 2 courses', 'Community forum access', 'Email support'],
    highlighted: false
  },
  {
    id: 2,
    planName: 'Standard',
    price: '₹1,999 / month',
    features: ['Access to 5 courses', 'Community forum access', 'Priority email support'],
    highlighted: true
  },
  {
    id: 3,
    planName: 'Premium',
    price: '₹2,999 / month',
    features: ['Access to all courses', 'Community forum access', '24x7 support'],
    highlighted: false
  }
]

function Courses() {
  useEffect(() => {
    document.title = 'LearnHub | Courses'
  }, [])

  return (
    <div className="container">
      <section className={styles.overview}>
        <h1 className={styles.heading}>Our Courses</h1>
        <p className={styles.description}>
          Browse through our beginner friendly courses and pick the one
          that matches your interest. Every course is self paced and
          comes with lifetime access to the material.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.courseGrid}>
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={course.instructor}
              duration={course.duration}
              price={course.price}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Pricing Plans</h2>
        <div className={styles.pricingGrid}>
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              planName={plan.planName}
              price={plan.price}
              features={plan.features}
              highlighted={plan.highlighted}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>What Our Students Say</h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              feedback={testimonial.feedback}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqData.map((item) => (
            <FAQItem
              key={item.id}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Courses
