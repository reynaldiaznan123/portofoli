import { useLanguage } from '../context/LanguageContext'
import { getTechIcon } from '../utils/techIcons'

const skillCategories = [
  {
    titleKey: 'programmingLanguages',
    skills: ['PHP', 'JavaScript', 'TypeScript', 'Go', 'Java', 'Kotlin', 'HTML', 'CSS', 'SCSS']
  },
  {
    titleKey: 'frameworksLibraries',
    skills: ['Laravel', 'CodeIgniter', 'NestJS', 'NextJS', 'Vue', 'Nuxt', 'jQuery', 'GoFiber', 'Flutter']
  },
  {
    titleKey: 'toolsTechnologies',
    skills: ['Docker', 'RESTful API', 'Event-Driven Systems', 'Git', 'Android SDK']
  },
  {
    titleKey: 'databases',
    skills: ['MySQL', 'Redis', 'PostgreSQL']
  }
]

function Skills() {
  const { t } = useLanguage()
  
  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <h2>{t('skillsTitle')}</h2>
          <p>{t('skillsSubtitle')}</p>
        </div>
        
        {skillCategories.map((category, index) => (
          <div key={index} className="skills-category">
            <h3>{t(category.titleKey)}</h3>
            <div className="skills-grid">
              {category.skills.map((skill, skillIndex) => {
                const { color, icon } = getTechIcon(skill)
                return (
                  <span 
                    key={skillIndex} 
                    className="skill-badge animated-skill"
                    style={{ '--skill-color': color }}
                  >
                    <span className="skill-icon">{icon}</span>
                    {skill}
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
