export interface Experience {
  company: string
  location: string
  role: string
  startDate: string
  endDate: string | null
  technologies: string[]
}

export interface Education {
  institution: string
  location: string
  degree: string
  startDate: string
  endDate: string | null
}

export interface Publication {
  title: string
  event: string
  year: number
}

export interface Language {
  name: string
  level: string
}

export interface Tool {
  name: string
  category: 'vcs' | 'devops' | 'cicd' | 'database'
}

export interface SoftSkill {
  name: string
  category: 'teamwork' | 'methodology'
}

export interface ResumeData {
  name: string
  title: string
  email: string
  phone: string
  address: string
  github: string
  linkedin: string
  experiences: Experience[]
  education: Education[]
  skills: string[]
  publications: Publication[]
  languages: Language[]
  tools: Tool[]
  softSkills: SoftSkill[]
}

export const resumeData: ResumeData = {
  name: 'Michel Sauceda Marques',
  title: 'Software Engineer | Full Stack Developer',
  email: 'michel.sauceda@gmail.com',
  phone: '+55 55 997001993',
  address: 'Rua Graciliano Alves Siqueira, Alegrete - RS, 97547-583',
  github: 'michelmaarques',
  linkedin: 'michel-marques',
  experiences: [
    {
      company: 'Brtk - Foreducation EdTech',
      location: 'São Paulo',
      role: 'Engenheiro de Software',
      startDate: '2023-01',
      endDate: null,
      technologies: [
        'Google Cloud',
        'Google Chrome Extensions',
        'Node.js',
        'React.js',
        'GCP',
        'Firestore',
        'Firebase',
        'Cloud Run',
        'Compute Engine',
      ],
    },
    {
      company: 'Expresso Fronteira',
      location: 'Alegrete',
      role: 'Engenheiro de Software',
      startDate: '2020-01',
      endDate: '2022-12',
      technologies: ['Node.js', 'React.js', 'React Native', 'Jest'],
    },
    {
      company: 'Unipampa',
      location: 'Alegrete',
      role: 'Bolsista de Engenharia de SW',
      startDate: '2016-01',
      endDate: '2019-12',
      technologies: [
        'Java SE/EE',
        'JUnit',
        'Selenium',
        'JMeter',
        'React.js',
        'React Native',
        'Node.js',
        'Jest',
        'Flutter',
        'TypeScript',
      ],
    },
  ],
  education: [
    {
      institution: 'Universidade Federal do Pampa',
      location: 'Alegrete-RS',
      degree: 'Mestrado em Engenharia de Software',
      startDate: '2025-02',
      endDate: null,
    },
    {
      institution: 'Universidade Federal do Pampa',
      location: 'Alegrete-RS',
      degree: 'Bacharelado em Engenharia de Software',
      startDate: '2015-01',
      endDate: '2022-12',
    },
  ],
  skills: [
    'Google Cloud Platform (GCP)',
    'JavaScript',
    'React',
    'React Native',
    'Node.js',
    'Java SE/EE',
    'TypeScript',
    'Flutter',
  ],
  publications: [
    {
      title: 'Desenvolvimento Socialmente Responsável',
      event: 'VI Escola Regional de Engenharia de Software (ERES)',
      year: 2022,
    },
  ],
  languages: [
    { name: 'Português', level: 'native' },
    { name: 'Inglês', level: 'intermediate' },
    { name: 'Espanhol', level: 'intermediate' },
  ],
  tools: [
    { name: 'Git', category: 'vcs' },
    { name: 'Docker', category: 'devops' },
    { name: 'Kubernetes', category: 'devops' },
    { name: 'GitHub Actions', category: 'cicd' },
    { name: 'Google Cloud Build', category: 'cicd' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'MySQL', category: 'database' },
    { name: 'MongoDB', category: 'database' },
    { name: 'Firestore', category: 'database' },
  ],
  softSkills: [
    { name: 'Trabalho em Equipe', category: 'teamwork' },
    { name: 'Comunicação', category: 'teamwork' },
    { name: 'Proatividade', category: 'teamwork' },
    { name: 'Resolução de Problemas', category: 'teamwork' },
    { name: 'Scrum', category: 'methodology' },
    { name: 'Kanban', category: 'methodology' },
  ],
}
