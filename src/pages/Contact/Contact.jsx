import { useState, useEffect } from 'react'
import SuccessMessage from '../../components/SuccessMessage/SuccessMessage.jsx'
import styles from './Contact.module.css'

function Contact() {
  useEffect(() => {
    document.title = 'LearnHub | Contact'
  }, [])

  const initialFormData = {
    name: '',
    email: '',
    phone: '',
    startDate: '',
    category: '',
    mode: '',
    interests: [],
    message: ''
  }

  const [formData, setFormData] = useState(initialFormData)

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    if (type === 'checkbox') {
      setFormData((prevData) => {
        const updatedInterests = checked
          ? [...prevData.interests, value]
          : prevData.interests.filter((item) => item !== value)
        return { ...prevData, interests: updatedInterests }
      })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (formData.name.trim() === '') {
      newErrors.name = 'Name is required.'
    }

    if (formData.email.trim() === '') {
      newErrors.email = 'Email is required.'
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (formData.phone.trim() === '') {
      newErrors.phone = 'Phone number is required.'
    } else if (formData.phone.trim().length < 10) {
      newErrors.phone = 'Phone number should be at least 10 digits.'
    }

    if (formData.startDate.trim() === '') {
      newErrors.startDate = 'Please select a preferred start date.'
    }

    if (formData.category.trim() === '') {
      newErrors.category = 'Please select a course category.'
    }

    if (formData.mode.trim() === '') {
      newErrors.mode = 'Please select a learning mode.'
    }

    if (formData.interests.length === 0) {
      newErrors.interests = 'Please select at least one interest.'
    }

    if (formData.message.trim() === '') {
      newErrors.message = 'Message is required.'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters long.'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setSubmitted(false)
      return
    }

    setErrors({})
    setSubmitted(true)
    setFormData(initialFormData)
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className={`container ${styles.contactPage}`}>
      <h1 className={styles.heading}>Contact Us</h1>
      <p className={styles.description}>
        Have a question about a course or need help? Fill out the form
        below and we will get back to you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.formGroup}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className={styles.error}>{errors.name}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone">Phone Number</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className={styles.error}>{errors.phone}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="startDate">Preferred Start Date</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
          />
          {errors.startDate && <p className={styles.error}>{errors.startDate}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="category">Course Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">-- Select a category --</option>
            <option value="Web Development">Web Development</option>
            <option value="React">React</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Data Structures">Data Structures</option>
            <option value="Python">Python</option>
            <option value="Database Management">Database Management</option>
          </select>
          {errors.category && <p className={styles.error}>{errors.category}</p>}
        </div>

        <div className={styles.formGroup}>
          <span className={styles.groupLabel}>Learning Mode</span>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="mode"
                value="Online"
                checked={formData.mode === 'Online'}
                onChange={handleChange}
              />
              Online
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="mode"
                value="Offline"
                checked={formData.mode === 'Offline'}
                onChange={handleChange}
              />
              Offline
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="mode"
                value="Hybrid"
                checked={formData.mode === 'Hybrid'}
                onChange={handleChange}
              />
              Hybrid
            </label>
          </div>
          {errors.mode && <p className={styles.error}>{errors.mode}</p>}
        </div>

        <div className={styles.formGroup}>
          <span className={styles.groupLabel}>Interests</span>
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="interests"
                value="Web Development"
                checked={formData.interests.includes('Web Development')}
                onChange={handleChange}
              />
              Web Development
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="interests"
                value="UI/UX Design"
                checked={formData.interests.includes('UI/UX Design')}
                onChange={handleChange}
              />
              UI/UX Design
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="interests"
                value="Data Science"
                checked={formData.interests.includes('Data Science')}
                onChange={handleChange}
              />
              Data Science
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="interests"
                value="Mobile Development"
                checked={formData.interests.includes('Mobile Development')}
                onChange={handleChange}
              />
              Mobile Development
            </label>
          </div>
          {errors.interests && <p className={styles.error}>{errors.interests}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && <p className={styles.error}>{errors.message}</p>}
        </div>

        <div className={styles.buttonRow}>
          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>
          <button type="button" className={styles.resetButton} onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {submitted && <SuccessMessage />}
    </div>
  )
}

export default Contact
