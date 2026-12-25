import { Database, Monitor, Plug, Rocket, Server, type LucideIcon } from 'lucide-react'

export type SkillCategory = {
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
}

// Edit this list to change the Skills section.
export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Fast, responsive interfaces that are pleasant to use.',
    icon: Monitor,
    skills: ['React', 'TypeScript', 'HTML5 / CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    description: 'Reliable servers with clean, well-structured code.',
    icon: Server,
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'APIs',
    description: 'Designing, building and testing the layer between apps.',
    icon: Plug,
    skills: ['REST APIs', 'Postman'],
  },
  {
    title: 'Database',
    description: 'Modelling and storing data safely.',
    icon: Database,
    skills: ['MongoDB', 'Mongoose'],
  },
  {
    title: 'Tools & Deployment',
    description: 'Version control and getting projects live.',
    icon: Rocket,
    skills: ['GitHub', 'Vercel', 'Render'],
  },
]