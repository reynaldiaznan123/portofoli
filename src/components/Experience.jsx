import { useLanguage } from '../context/LanguageContext'

function Experience() {
  const { t } = useLanguage()
  
  const experiences = [
    {
      date: 'January 2025 – Present',
      title: 'Programming Lessons Teacher',
      company: 'Private',
      description: 'Teaching programming lessons for vocational school children and college students, sharing knowledge and mentoring the next generation of developers.'
    },
    {
      date: 'January 2024 – 2025',
      title: 'Senior Programmer',
      company: 'Digitaloxi',
      description: 'Developed an Early Warning System (EWS) application for monitoring temperature sensors on R, S, and T phases (Busbar and Terminating) at PT. Deco Internusa Cermelang, currently in use by PT. PLN.'
    },
    {
      date: 'November 2023 – May 2025',
      title: 'Senior Programmer',
      company: 'Masjidpedia Inovasi Bersama',
      description: 'Developing Masjidpedia, a digital platform designed to support mosques with features such as prayer schedules, donation management, mosque profiles, and event announcements.'
    },
    {
      date: 'April 2022 – October 2023',
      title: 'Senior Programmer',
      company: 'Riaukurir',
      description: 'Developed RiauKurir, a web and mobile-based application designed for courier and delivery services. The application supports order tracking, real-time status updates, and user-friendly interfaces.'
    },
    {
      date: 'March 2017 – July 2017',
      title: 'Internship',
      company: 'Diskominfo',
      description: 'Developed a news portal system along with a Content Management System (CMS) using PHP 5.6. The system was designed to manage news content dynamically.'
    }
  ]

  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <h2>{t('experienceTitle')}</h2>
          <p>{t('experienceSubtitle')}</p>
        </div>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <span className="timeline-date">{exp.date}</span>
              <h3 className="timeline-title">{exp.title}</h3>
              <p className="timeline-company">{exp.company}</p>
              <p className="timeline-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
