import { useLanguage } from '../context/LanguageContext'
import { getTechIcon } from '../utils/techIcons'

const projects = [
  {
    id: 1,
    title: 'Masjidpedia',
    category: 'mobileApp',
    description: 'A digital platform designed to support mosques with features such as prayer schedules, donation management, mosque profiles, Al-Quran, Hadist, and event announcements.',
    tech: ['Flutter', 'Laravel', 'MySQL', 'RESTful API'],
    image: '/assets/masjidpedia/home.jpeg',
    year: '2023 - 2025'
  },
  {
    id: 2,
    title: 'EWS Monitoring PLN',
    category: 'webApp',
    description: 'Early Warning System (EWS) application for monitoring temperature sensors on R, S, and T phases (Busbar and Terminating) at PT. Deco Internusa Cermelang, currently in use by PT. PLN.',
    tech: ['NestJS', 'Vue', 'PostgreSQL', 'Docker', 'MQTT'],
    image: '/assets/ews/dashboard.png',
    year: '2024 - 2025'
  },
  {
    id: 3,
    title: 'AshiilApp',
    category: 'mobileApp',
    description: 'Islamic application with Live TV Streaming, Radio Streaming, Al-Quran, Hadist, Infaq/Zakat management, Kajian, Fiqih, and Murottal features.',
    tech: ['Flutter', 'GoFiber', 'MySQL'],
    image: '/assets/ashiilapp/home.jpeg',
    year: '2024'
  }
]

function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <h2>{t('projectsTitle')}</h2>
          <p>{t('projectsSubtitle')}</p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card glass-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-category">{t(project.category)}</span>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className="project-year">{project.year}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, index) => {
                    const { color } = getTechIcon(tech)
                    return (
                      <span 
                        key={index} 
                        className="tech-tag"
                        style={{ '--tech-color': color }}
                      >
                        {tech}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
