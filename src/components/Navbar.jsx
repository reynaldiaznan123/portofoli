import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'

function Navbar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="navbar-logo">RA</a>
        
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#about" onClick={handleLinkClick}>{t('about')}</a></li>
          <li><a href="#skills" onClick={handleLinkClick}>{t('skills')}</a></li>
          <li><a href="#projects" onClick={handleLinkClick}>{t('projects')}</a></li>
          <li><a href="#experience" onClick={handleLinkClick}>{t('experience')}</a></li>
          <li><a href="#education" onClick={handleLinkClick}>{t('education')}</a></li>
          <li><a href="#contact" onClick={handleLinkClick}>{t('contact')}</a></li>
        </ul>

        <div className="navbar-actions">
          <LanguageToggle />
          <ThemeToggle />
          <div 
            className="navbar-toggle" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
