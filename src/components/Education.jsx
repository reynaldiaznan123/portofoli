import { useLanguage } from '../context/LanguageContext'

const education = [
  {
    school: 'SMK Mekanik Masmur',
    degree: 'High School Diploma',
    year: 'May 2018',
    icon: '🎓'
  },
  {
    school: 'HSI Edu',
    degree: 'Pendidikan Aqidah',
    year: '',
    icon: '📚'
  }
]

function Education() {
  const { t } = useLanguage()
  
  return (
    <section id="education">
      <div className="container">
        <div className="section-header">
          <h2>{t('educationTitle')}</h2>
          <p>{t('educationSubtitle')}</p>
        </div>
        
        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="glass-card education-card">
              <div className="education-icon">{edu.icon}</div>
              <h3>{edu.school}</h3>
              <p className="degree">{edu.degree}</p>
              {edu.year && <p className="year">{edu.year}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
