import { useLanguage } from '../context/LanguageContext'
import ContactForm from './ContactForm'

function Contact() {
  const { t } = useLanguage()
  
  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <h2>{t('contactTitle')}</h2>
          <p>{t('contactSubtitle')}</p>
        </div>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <p className="contact-description">{t('contactDescription')}</p>
            
            <div className="contact-cards">
              <a 
                href="tel:+6287845081925" 
                className="glass-card contact-card"
              >
                <div className="contact-icon">📱</div>
                <h4>{t('phone')}</h4>
                <p>+62 878 4508 1925</p>
              </a>
              
              <a 
                href="https://t.me/reyaznan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card contact-card"
              >
                <div className="contact-icon">✈️</div>
                <h4>{t('telegram')}</h4>
                <p>@reyaznan</p>
              </a>
              
              <div className="glass-card contact-card">
                <div className="contact-icon">📍</div>
                <h4>{t('location')}</h4>
                <p>Riau, Indonesia</p>
              </div>
            </div>
          </div>
          
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default Contact
