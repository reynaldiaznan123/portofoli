import { useLanguage } from '../context/LanguageContext'

function About() {
  const { t } = useLanguage()
  
  return (
    <section id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div className="about-image-wrapper">
              <div className="about-image-placeholder">R</div>
            </div>
          </div>
          
          <div className="about-text">
            <h3>{t('aboutMe')}</h3>
            <h2>{t('aboutTitle')}</h2>
            
            <p>{t('aboutP1')}</p>
            <p>{t('aboutP2')}</p>
            
            <div className="about-info">
              <div className="about-info-item">
                <span className="label">{t('location')}</span>
                <span className="value">Riau, Indonesia</span>
              </div>
              <div className="about-info-item">
                <span className="label">{t('experienceLabel')}</span>
                <span className="value">7+ {t('years')}</span>
              </div>
              <div className="about-info-item">
                <span className="label">{t('specialization')}</span>
                <span className="value">{t('fullStack')}</span>
              </div>
              <div className="about-info-item">
                <span className="label">{t('status')}</span>
                <span className="value">{t('availableStatus')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
