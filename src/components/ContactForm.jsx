import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

function ContactForm() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState('idle') // idle, sending, success, error

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    
    try {
      // Using formsubmit.co for email without backend
      const response = await fetch('https://formsubmit.co/ajax/reyaznan@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.name}`
        })
      })
      
      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <form className="contact-form glass-card" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">{t('yourName')}</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="John Doe"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="email">{t('yourEmail')}</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="john@example.com"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="message">{t('message')}</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Your message here..."
        />
      </div>
      
      <button 
        type="submit" 
        className="btn btn-primary form-submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? (
          <>
            <span className="spinner"></span>
            {t('sending')}
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
            {t('sendMessage')}
          </>
        )}
      </button>
      
      {status === 'success' && (
        <div className="form-message success">
          ✓ {t('messageSent')}
        </div>
      )}
      
      {status === 'error' && (
        <div className="form-message error">
          ✗ {t('messageError')}
        </div>
      )}
    </form>
  )
}

export default ContactForm
