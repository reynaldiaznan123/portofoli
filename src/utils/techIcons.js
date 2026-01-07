// Tech stack icons with brand colors
export const techIcons = {
  // Languages
  'PHP': { color: '#777BB4', icon: '🐘' },
  'JavaScript': { color: '#F7DF1E', icon: 'JS' },
  'TypeScript': { color: '#3178C6', icon: 'TS' },
  'Go': { color: '#00ADD8', icon: '🔷' },
  'Java': { color: '#ED8B00', icon: '☕' },
  'Kotlin': { color: '#7F52FF', icon: 'K' },
  'HTML': { color: '#E34F26', icon: '🌐' },
  'CSS': { color: '#1572B6', icon: '🎨' },
  'SCSS': { color: '#CC6699', icon: '💅' },
  
  // Frameworks
  'Laravel': { color: '#FF2D20', icon: '🔺' },
  'CodeIgniter': { color: '#EF4223', icon: '🔥' },
  'NestJS': { color: '#E0234E', icon: '🐱' },
  'NextJS': { color: '#000000', icon: '▲' },
  'Vue': { color: '#4FC08D', icon: '💚' },
  'Nuxt': { color: '#00DC82', icon: '💚' },
  'jQuery': { color: '#0769AD', icon: '$' },
  'GoFiber': { color: '#00ACD7', icon: '⚡' },
  'Flutter': { color: '#02569B', icon: '🦋' },
  'React': { color: '#61DAFB', icon: '⚛️' },
  
  // Tools
  'Docker': { color: '#2496ED', icon: '🐳' },
  'RESTful API': { color: '#FF6C37', icon: '🔌' },
  'Event-Driven Systems': { color: '#FF9900', icon: '⚡' },
  'Git': { color: '#F05032', icon: '📦' },
  'Android SDK': { color: '#3DDC84', icon: '🤖' },
  
  // Databases
  'MySQL': { color: '#4479A1', icon: '🗄️' },
  'Redis': { color: '#DC382D', icon: '🔴' },
  'PostgreSQL': { color: '#4169E1', icon: '🐘' },
  'MQTT': { color: '#660066', icon: '📡' }
}

export function getTechIcon(name) {
  return techIcons[name] || { color: '#8b5cf6', icon: '💻' }
}
