import { useLanguage } from '../context/LanguageContext'

function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()
  
  return (
    <button 
      className="language-toggle" 
      onClick={toggleLanguage}
      aria-label="Toggle language"
      title={language === 'en' ? 'Switch to Indonesian' : 'Switch to English'}
    >
      <span className="language-flag">
        {language === 'en' ? '🇺🇸' : '🇮🇩'}
      </span>
      <span className="language-code">{language.toUpperCase()}</span>
    </button>
  )
}

export default LanguageToggle
