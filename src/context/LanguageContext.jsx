import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

const translations = {
  en: {
    // Navbar
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact',
    
    // Hero
    availableForWork: 'Available for Work',
    greeting: "Hi, I'm",
    heroTitle: 'Senior Programmer',
    heroDescription: "I am capable of developing mobile applications, websites, and creating designs. I am persistent and never give up easily when it comes to seeking out the latest technological information — a habit I've maintained since vocational high school up to now.",
    getInTouch: 'Get in Touch',
    viewExperience: 'View Experience',
    
    // About
    aboutMe: 'About Me',
    aboutTitle: 'Passionate Developer & Problem Solver',
    aboutP1: 'With over 7 years of experience in software development, I specialize in building robust mobile applications, dynamic websites, and scalable backend systems.',
    aboutP2: "My journey started at vocational high school where I learned multiple programming languages including Pascal, C, C++, PHP, Visual Basic, and graphic design with Adobe Photoshop. Since then, I've continuously expanded my skill set to embrace modern technologies and best practices.",
    location: 'Location',
    experienceLabel: 'Experience',
    years: 'Years',
    specialization: 'Specialization',
    fullStack: 'Full Stack Development',
    status: 'Status',
    availableStatus: 'Available for Work',
    
    // Skills
    skillsTitle: 'Skills & Expertise',
    skillsSubtitle: 'Technologies and tools I work with to bring ideas to life',
    programmingLanguages: 'Programming Languages',
    frameworksLibraries: 'Frameworks & Libraries',
    toolsTechnologies: 'Tools & Technologies',
    databases: 'Databases',
    
    // Projects
    projectsTitle: 'Featured Projects',
    projectsSubtitle: 'Some of my recent work that I\'m proud of',
    mobileApp: 'Mobile App',
    webApp: 'Web Application',
    
    // Experience
    experienceTitle: 'Work Experience',
    experienceSubtitle: 'My professional journey and contributions',
    
    // Education
    educationTitle: 'Education',
    educationSubtitle: 'My academic background and foundation',
    
    // Contact
    contactTitle: 'Get In Touch',
    contactSubtitle: 'Let\'s discuss your next project or opportunity',
    contactDescription: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of the following channels.",
    phone: 'Phone',
    telegram: 'Telegram',
    sendMessage: 'Send Message',
    yourName: 'Your Name',
    yourEmail: 'Your Email',
    message: 'Message',
    sending: 'Sending...',
    messageSent: 'Message sent successfully!',
    messageError: 'Failed to send message. Please try again.',
    
    // Footer
    builtWith: 'Built with',
    using: 'using React'
  },
  id: {
    // Navbar
    about: 'Tentang',
    skills: 'Keahlian',
    projects: 'Proyek',
    experience: 'Pengalaman',
    education: 'Pendidikan',
    contact: 'Kontak',
    
    // Hero
    availableForWork: 'Tersedia untuk Bekerja',
    greeting: 'Hai, Saya',
    heroTitle: 'Senior Programmer',
    heroDescription: 'Saya mampu mengembangkan aplikasi mobile, website, dan membuat desain. Saya gigih dan tidak mudah menyerah dalam mencari informasi teknologi terbaru — kebiasaan yang saya pertahankan sejak SMK hingga sekarang.',
    getInTouch: 'Hubungi Saya',
    viewExperience: 'Lihat Pengalaman',
    
    // About
    aboutMe: 'Tentang Saya',
    aboutTitle: 'Developer Berpengalaman & Problem Solver',
    aboutP1: 'Dengan pengalaman lebih dari 7 tahun dalam pengembangan perangkat lunak, saya mengkhususkan diri dalam membangun aplikasi mobile yang handal, website dinamis, dan sistem backend yang skalabel.',
    aboutP2: 'Perjalanan saya dimulai di SMK di mana saya mempelajari berbagai bahasa pemrograman termasuk Pascal, C, C++, PHP, Visual Basic, dan desain grafis dengan Adobe Photoshop. Sejak itu, saya terus mengembangkan keahlian untuk menguasai teknologi dan praktik terbaik modern.',
    location: 'Lokasi',
    experienceLabel: 'Pengalaman',
    years: 'Tahun',
    specialization: 'Spesialisasi',
    fullStack: 'Full Stack Development',
    status: 'Status',
    availableStatus: 'Tersedia untuk Bekerja',
    
    // Skills
    skillsTitle: 'Keahlian & Kompetensi',
    skillsSubtitle: 'Teknologi dan tools yang saya gunakan untuk mewujudkan ide',
    programmingLanguages: 'Bahasa Pemrograman',
    frameworksLibraries: 'Framework & Library',
    toolsTechnologies: 'Tools & Teknologi',
    databases: 'Database',
    
    // Projects
    projectsTitle: 'Proyek Unggulan',
    projectsSubtitle: 'Beberapa karya terbaru yang saya banggakan',
    mobileApp: 'Aplikasi Mobile',
    webApp: 'Aplikasi Web',
    
    // Experience
    experienceTitle: 'Pengalaman Kerja',
    experienceSubtitle: 'Perjalanan profesional dan kontribusi saya',
    
    // Education
    educationTitle: 'Pendidikan',
    educationSubtitle: 'Latar belakang akademis dan fondasi saya',
    
    // Contact
    contactTitle: 'Hubungi Saya',
    contactSubtitle: 'Mari diskusikan proyek atau peluang Anda',
    contactDescription: 'Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang untuk menjadi bagian dari visi Anda. Silakan hubungi melalui salah satu channel berikut.',
    phone: 'Telepon',
    telegram: 'Telegram',
    sendMessage: 'Kirim Pesan',
    yourName: 'Nama Anda',
    yourEmail: 'Email Anda',
    message: 'Pesan',
    sending: 'Mengirim...',
    messageSent: 'Pesan berhasil dikirim!',
    messageError: 'Gagal mengirim pesan. Silakan coba lagi.',
    
    // Footer
    builtWith: 'Dibuat dengan',
    using: 'menggunakan React'
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language')
    return saved || 'en'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en')
  }

  const t = (key) => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
