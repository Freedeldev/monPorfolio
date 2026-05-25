export type IconName =
  | 'award'
  | 'book'
  | 'briefcase'
  | 'calendar'
  | 'cloud'
  | 'code'
  | 'database'
  | 'globe'
  | 'graduation'
  | 'map'
  | 'rocket'
  | 'shield'
  | 'terminal'
  | 'wallet'

export type TimelineIcon = 'graduation' | 'briefcase'

export type TimelineEntry = {
  title: string
  period: string
  bullets: string[]
  icon: TimelineIcon
}

export type SkillItem = {
  name: string
  level: number
}

export type SkillGroup = {
  title: string
  icon: IconName
  badge?: string
  skills: SkillItem[]
}

export type Project = {
  title: string
  badge: string
  image: string
  description: string
  tech: string[]
  liveUrl?: string
  sourceUrl?: string
}

export type Service = {
  title: string
  description: string
  icon: IconName
}

export const portfolio = {
  identity: {
    fullName: 'AVOCE Freedel Santa-Cruz Vitaly',
    displayName: 'Freedel AVOCE',
    handle: '@freedelcode',
    initials: 'FC',
    role: 'Développeur Web Junior',
    location: 'Abomey-Calavi, Bénin',
    school: 'HECM, Calavi',
    education: 'Licence 2 Informatique',
    diploma: 'BAC série C, CEG1 Allada, 2021',
    headline:
      'Développeur web junior au Bénin, passionné par le cloud et la cybersécurité.',
    intro:
      'Je construis des solutions web modernes, utiles et maintenables, tout en renforçant mes bases en systèmes, cloud AWS et cybersécurité.',
  },
  profile: [
    { label: 'Formation', value: 'Licence 2 Informatique — HECM' },
    { label: 'Localisation', value: 'Abomey-Calavi, Bénin' },
    { label: 'Statut', value: 'Étudiant & développeur freelance' },
    { label: 'Langues', value: 'Français, Anglais' },
    { label: 'Spécialités', value: 'Web, PHP, React, Linux' },
  ],
  seo: {
    url: 'https://freedelcode.vercel.app/',
    title:
      'Freedel AVOCE | Développeur Web Junior, Cloud & Cybersécurité',
    description:
      'Portfolio de Freedel AVOCE, développeur web junior au Bénin, spécialisé PHP, JavaScript, React, MySQL, Linux, cloud AWS et cybersécurité en apprentissage.',
    keywords:
      'Freedel AVOCE, freedelcode, développeur web Bénin, portfolio développeur, PHP, JavaScript, React, MySQL, AWS, cybersécurité, HECM Calavi',
  },
  nav: [
    { label: 'Accueil', href: '#home' },
    { label: 'À propos', href: '#about' },
    { label: 'Parcours', href: '#parcours' },
    { label: 'Compétences', href: '#skills' },
    { label: 'Projets', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  roles: ['Développeur Web', 'Futur Ingénieur Cloud', 'Passionné Cybersécurité'],
  techBadges: ['PHP', 'JavaScript', 'React', 'Linux', 'MySQL', 'AWS'],
  stats: [
    { value: '3+', label: 'Projets réalisés', icon: 'briefcase' as IconName },
    { value: '1', label: 'Site client en ligne', icon: 'globe' as IconName },
    { value: '2', label: 'Mois de stage pro', icon: 'award' as IconName },
    { value: 'L2', label: 'Informatique HECM', icon: 'graduation' as IconName },
  ],
  aboutHighlights: [
    {
      title: 'Développement orienté produit',
      description:
        'Sites vitrines, portfolios et plateformes e-commerce avec une attention portée à la clarté, la performance et l’expérience utilisateur.',
      icon: 'code' as IconName,
    },
    {
      title: 'Culture système',
      description:
        'Progression active sur Linux, Git, architecture serveur et fondamentaux cloud pour mieux comprendre les applications de bout en bout.',
      icon: 'terminal' as IconName,
    },
    {
      title: 'Sécurité & bonnes pratiques',
      description:
        'Apprentissage des bases de sécurité applicative, de la signature de données et de la protection des systèmes.',
      icon: 'shield' as IconName,
    },
  ],
  timeline: [
    {
      title: 'BAC série C',
      period: '2021',
      bullets: [
        'Obtenue au CEG1 Allada',
        'Orientation vers les sciences et la rigueur académique',
      ],
      icon: 'graduation',
    },
    {
      title: 'Licence 1 — Informatique | HECM',
      period: '2024 – 2025',
      bullets: [
        'Bases solides en programmation et développement web',
        'Introduction aux réseaux informatiques',
      ],
      icon: 'graduation',
    },
    {
      title: 'Stage — BETA2-AFRIQUE TECHNOLOGIES',
      period: '2025',
      bullets: [
        'Stage professionnel de 2 mois en développement web et mobile',
        'Participation à des projets concrets en environnement pro',
      ],
      icon: 'briefcase',
    },
    {
      title: 'Licence 2 — Informatique | HECM',
      period: '2025 – Présent',
      bullets: [
        'Approfondissement en développement logiciel',
        'Projets académiques et personnels en cours',
      ],
      icon: 'graduation',
    },
  ] satisfies TimelineEntry[],
  skills: [
    {
      title: 'Frontend',
      icon: 'code' as IconName,
      skills: [
        { name: 'HTML5', level: 80 },
        { name: 'CSS3', level: 80 },
        { name: 'JavaScript', level: 70 },
        { name: 'React', level: 50 },
      ],
    },
    {
      title: 'Backend',
      icon: 'database' as IconName,
      skills: [
        { name: 'PHP natif MVC', level: 80 },
        { name: 'Node.js + Express.js', level: 60 },
        { name: 'MySQL', level: 70 },
        { name: 'PostgreSQL', level: 50 },
      ],
    },
    {
      title: 'Systèmes & Cloud',
      icon: 'cloud' as IconName,
      badge: 'En formation active',
      skills: [
        { name: 'Linux Ubuntu Server', level: 60 },
        { name: 'Git & GitHub', level: 70 },
        { name: 'AWS Cloud', level: 40 },
        { name: 'Cybersécurité', level: 35 },
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: 'TechShop Africa',
      badge: 'Projet phare',
      image: '/project-techshop.svg',
      description:
        'Plateforme e-commerce complète en PHP natif avec paiement Mobile Money via QR Code sécurisé HMAC-SHA256, dashboard administrateur et gestion des livraisons.',
      tech: ['PHP', 'MySQL', 'JavaScript', 'Kkiapay', 'HMAC-SHA256'],
    },
    {
      title: 'Dynamique Photo Studio',
      badge: 'Site client en ligne',
      image: '/project-dynamique.png',
      description:
        'Site vitrine moderne pour un studio photo professionnel, avec hero immersif, navigation claire, présentation des services, galerie et contact.',
      tech: ['React', 'TypeScript', 'CSS', 'Vite', 'Responsive'],
      liveUrl: 'https://dynamiquestudio.freedeldev.online/',
      sourceUrl: 'https://github.com/Freedeldev/DynamiqueStudio',
    },
    {
      title: 'Portfolio Personnel',
      badge: 'Projet vitrine',
      image: '/project-portfolio.svg',
      description:
        'Portfolio responsive présentant le parcours, les compétences, les services et les réalisations de Freedel.',
      tech: ['React', 'TypeScript', 'Vite', 'SEO'],
    },
  ] satisfies Project[],
  services: [
    {
      title: 'Création de sites web',
      description:
        'Sites vitrines, e-commerce et portfolios développés sur mesure en PHP ou React, adaptés à votre activité.',
      icon: 'code' as IconName,
    },
    {
      title: 'Intégration Mobile Money',
      description:
        'Paiement MTN, Moov ou Celtiis via Kkiapay, avec QR Code sécurisé pour e-commerce au Bénin.',
      icon: 'wallet' as IconName,
    },
    {
      title: 'Formation & accompagnement',
      description:
        'Cours particuliers et accompagnement JavaScript, PHP ou Linux pour débutants francophones.',
      icon: 'book' as IconName,
    },
    {
      title: 'Maintenance & corrections',
      description:
        'Correction de bugs, mises à jour de contenu et amélioration de sites existants.',
      icon: 'terminal' as IconName,
    },
    {
      title: 'Refonte & UI moderne',
      description:
        'Modernisation du design, responsive mobile et amélioration de l’expérience utilisateur.',
      icon: 'globe' as IconName,
    },
    {
      title: 'API & backends',
      description:
        'Développement d’API REST, bases de données et logique métier pour applications web.',
      icon: 'database' as IconName,
    },
  ] satisfies Service[],
  contact: {
    email: 'devsys229@gmail.com',
    phone: '+229 55 12 66 83',
    whatsapp: '22955126683',
    whatsappMessage:
      'Bonjour Freedel, je vous contacte depuis votre portfolio.',
    handle: '@freedelcode',
    availability:
      'Disponible pour projets freelance web, stages et opportunités professionnelles.',
  },
  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/Freedeldev',
      icon: 'github' as const,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/',
      icon: 'linkedin' as const,
    },
    {
      label: 'WhatsApp',
      url: 'https://wa.me/22955126683',
      icon: 'whatsapp' as const,
    },
  ],
}
