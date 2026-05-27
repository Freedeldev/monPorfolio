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
  description?: string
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
  status?: string
  focus?: string
}

export type Service = {
  title: string
  description: string
  icon: IconName
}

export type JourneyStep = {
  title: string
  period: string
  description: string
  signal: string
}

export const portfolio = {
  identity: {
    fullName: 'AVOCE Freedel Santa-Cruz Vitaly',
    displayName: 'Freedel AVOCE',
    handle: '@freedelcode',
    initials: 'FA',
    role: 'Développeur Web Junior',
    location: 'Abomey-Calavi, Bénin',
    school: 'HECM, Calavi',
    education: 'Licence 2 Informatique',
    diploma: 'BAC série C, CEG1 Allada, 2021',
    headline:
      'Développeur web junior au Bénin, orienté Linux, cloud engineering et cybersécurité.',
    slogan:
      'Je transforme des idées en produits web rapides, utiles et prêts à évoluer.',
    intro:
      'Je conçois des interfaces modernes, des backends simples à maintenir et des environnements Linux propres, avec une trajectoire claire vers le cloud et la sécurité.',
  },
  profile: [
    { label: 'Formation', value: 'Licence 2 Informatique - HECM' },
    { label: 'Localisation', value: 'Abomey-Calavi, Bénin' },
    { label: 'Statut', value: 'Étudiant & développeur freelance' },
    { label: 'Langues', value: 'Français, Anglais technique' },
    { label: 'Direction', value: 'Cloud engineering & cybersécurité' },
  ],
  seo: {
    url: 'https://freedelcode.vercel.app/',
    title:
      'Freedel AVOCE | Développeur Web, Linux, Cloud & Cybersécurité',
    description:
      'Portfolio premium de Freedel AVOCE, développeur web junior au Bénin, spécialisé React, TypeScript, PHP, Linux, réseaux, cloud et cybersécurité en progression.',
    keywords:
      'Freedel AVOCE, freedelcode, développeur web Bénin, React, TypeScript, PHP, Linux, cloud engineering, AWS, cybersécurité, freelance, HECM Calavi',
  },
  nav: [
    { label: 'Accueil', href: '#home' },
    { label: 'À propos', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projets', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],
  roles: [
    'Développeur web React & PHP',
    'Linux learner orienté systèmes',
    'Futur cloud & security engineer',
  ],
  techBadges: ['React', 'TypeScript', 'PHP', 'Linux', 'Réseaux', 'AWS'],
  stats: [
    { value: '3+', label: 'Projets web livrés', icon: 'briefcase' as IconName },
    { value: '6', label: 'Domaines techniques suivis', icon: 'cloud' as IconName },
    { value: '2 mois', label: 'Stage en environnement pro', icon: 'award' as IconName },
    { value: '24/7', label: 'Curiosité systèmes', icon: 'terminal' as IconName },
  ],
  githubStats: [
    { label: 'Stack active', value: 'React / PHP / Linux' },
    { label: 'Objectif 2026', value: 'AWS + Sécurité' },
    { label: 'Mode actuel', value: 'Available for freelance' },
  ],
  aboutHighlights: [
    {
      title: 'Produit web crédible',
      description:
        'Interfaces rapides, responsive et propres, pensées pour inspirer confiance aux visiteurs et convertir les prospects.',
      icon: 'code' as IconName,
    },
    {
      title: 'Culture Linux & systèmes',
      description:
        'Progression régulière sur Ubuntu Server, lignes de commande, permissions, services, déploiement et automatisation.',
      icon: 'terminal' as IconName,
    },
    {
      title: 'Vision cloud & sécurité',
      description:
        'Montée en compétence sur l’architecture cloud, les réseaux, les bases de sécurité applicative et la fiabilité opérationnelle.',
      icon: 'shield' as IconName,
    },
  ],
  timeline: [
    {
      title: 'BAC série C',
      period: '2021',
      bullets: [
        'Obtenu au CEG1 Allada',
        'Base scientifique, logique et rigueur de travail',
      ],
      icon: 'graduation',
    },
    {
      title: 'Licence 1 Informatique - HECM',
      period: '2024 - 2025',
      bullets: [
        'Bases solides en algorithmique, web et programmation',
        'Premiers projets académiques et personnels',
      ],
      icon: 'graduation',
    },
    {
      title: 'Stage - BETA2-AFRIQUE TECHNOLOGIES',
      period: '2025',
      bullets: [
        'Stage professionnel de 2 mois en développement web et mobile',
        'Collaboration sur des besoins réels avec contraintes de livraison',
      ],
      icon: 'briefcase',
    },
    {
      title: 'Licence 2 Informatique - HECM',
      period: '2025 - Présent',
      bullets: [
        'Approfondissement logiciel, systèmes et réseaux',
        'Construction d’un positionnement cloud et cybersécurité',
      ],
      icon: 'graduation',
    },
  ] satisfies TimelineEntry[],
  journey: [
    {
      title: 'Linux foundations',
      period: 'Étape 01',
      description:
        'Terminal, filesystem, permissions, packages, services systemd et administration Ubuntu Server.',
      signal: 'Comprendre la machine avant de déployer.',
    },
    {
      title: 'Développement web',
      period: 'Étape 02',
      description:
        'Sites vitrines, e-commerce, interfaces React et backends PHP/MySQL propres pour besoins réels.',
      signal: 'Construire vite sans sacrifier la maintenabilité.',
    },
    {
      title: 'Systèmes & réseaux',
      period: 'Étape 03',
      description:
        'Adresses IP, DNS, HTTP, SSH, pare-feu, architecture client-serveur et diagnostics réseau.',
      signal: 'Savoir pourquoi une application répond ou tombe.',
    },
    {
      title: 'Cloud engineering',
      period: 'Étape 04',
      description:
        'Déploiement, stockage, compute, observabilité, automatisation et bases AWS en progression active.',
      signal: 'Préparer des produits fiables et évolutifs.',
    },
    {
      title: 'Cybersécurité',
      period: 'Étape 05',
      description:
        'OWASP, durcissement, secrets, sauvegardes, signatures HMAC et réflexes de défense applicative.',
      signal: 'Livrer avec une vraie conscience du risque.',
    },
  ] satisfies JourneyStep[],
  skills: [
    {
      title: 'Frontend',
      icon: 'code' as IconName,
      description: 'Interfaces modernes, responsive et accessibles.',
      skills: [
        { name: 'HTML5 / CSS3', level: 86 },
        { name: 'JavaScript', level: 74 },
        { name: 'React + TypeScript', level: 64 },
        { name: 'UI responsive', level: 78 },
      ],
    },
    {
      title: 'Backend',
      icon: 'database' as IconName,
      description: 'Logique métier, API, données et sécurité de base.',
      skills: [
        { name: 'PHP natif MVC', level: 82 },
        { name: 'Node.js / Express', level: 58 },
        { name: 'MySQL', level: 72 },
        { name: 'API REST', level: 62 },
      ],
    },
    {
      title: 'Linux',
      icon: 'terminal' as IconName,
      badge: 'En progression',
      description: 'Administration, CLI et bases serveur.',
      skills: [
        { name: 'Ubuntu Server', level: 64 },
        { name: 'Shell & permissions', level: 66 },
        { name: 'Systemd / packages', level: 52 },
        { name: 'SSH & logs', level: 58 },
      ],
    },
    {
      title: 'Réseaux',
      icon: 'globe' as IconName,
      description: 'Fondations réseau pour comprendre le web en profondeur.',
      skills: [
        { name: 'TCP/IP', level: 54 },
        { name: 'DNS / HTTP', level: 62 },
        { name: 'Firewall basics', level: 46 },
        { name: 'Diagnostic réseau', level: 50 },
      ],
    },
    {
      title: 'Cloud',
      icon: 'cloud' as IconName,
      badge: 'Objectif 2026',
      description: 'Déploiement et architecture cloud en construction.',
      skills: [
        { name: 'AWS fundamentals', level: 42 },
        { name: 'Vercel deploy', level: 70 },
        { name: 'Storage / compute', level: 40 },
        { name: 'Monitoring basics', level: 36 },
      ],
    },
    {
      title: 'Outils DevOps',
      icon: 'rocket' as IconName,
      description: 'Workflow propre, versions et automatisation.',
      skills: [
        { name: 'Git & GitHub', level: 76 },
        { name: 'NPM / Vite', level: 70 },
        { name: 'CI/CD basics', level: 38 },
        { name: 'Documentation', level: 68 },
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: 'TechShop Africa',
      badge: 'E-commerce local',
      image: '/project-techshop.svg',
      description:
        'Plateforme e-commerce en PHP natif avec panier, dashboard administrateur, livraison et paiement Mobile Money sécurisé par QR Code et HMAC-SHA256.',
      tech: ['PHP', 'MySQL', 'JavaScript', 'Kkiapay', 'HMAC'],
      status: 'Projet phare',
      focus: 'Commerce local au Bénin',
    },
    {
      title: 'Dynamique Photo Studio',
      badge: 'Client réel',
      image: '/project-dynamique.png',
      description:
        'Site vitrine moderne pour studio photo professionnel, avec hero immersif, galerie, services, contact et optimisation mobile.',
      tech: ['React', 'TypeScript', 'Vite', 'Responsive'],
      liveUrl: 'https://dynamiquestudio.freedeldev.online/',
      sourceUrl: 'https://github.com/Freedeldev/DynamiqueStudio',
      status: 'En ligne',
      focus: 'Branding & conversion',
    },
    {
      title: 'Linux Server Lab',
      badge: 'Projet Linux',
      image: '/project-portfolio.svg',
      description:
        'Laboratoire personnel pour pratiquer SSH, utilisateurs, permissions, services, logs, firewall et déploiement web sur Ubuntu Server.',
      tech: ['Linux', 'Ubuntu', 'SSH', 'Nginx', 'Bash'],
      status: 'En construction',
      focus: 'Administration système',
    },
    {
      title: 'Network Notes',
      badge: 'Systèmes & réseaux',
      image: '/project-portfolio.svg',
      description:
        'Base de connaissances structurée sur TCP/IP, DNS, HTTP, commandes de diagnostic et scénarios de panne côté serveur.',
      tech: ['Réseaux', 'DNS', 'HTTP', 'Docs', 'Troubleshooting'],
      status: 'Roadmap',
      focus: 'Compréhension réseau',
    },
    {
      title: 'Cloud Deploy Blueprint',
      badge: 'Futur projet cloud',
      image: '/project-portfolio.svg',
      description:
        'Blueprint de déploiement pour une application React/API avec variables d’environnement, monitoring, sauvegardes et checklist sécurité.',
      tech: ['AWS', 'Vercel', 'CI/CD', 'Security', 'Monitoring'],
      status: 'Prévu',
      focus: 'Cloud engineering',
    },
    {
      title: 'Portfolio Premium',
      badge: 'Personal branding',
      image: '/og-image.svg',
      description:
        'Refonte complète du portfolio avec React, TypeScript, TailwindCSS, Framer Motion, SEO et design premium orienté freelance.',
      tech: ['React', 'TypeScript', 'Tailwind', 'Motion', 'SEO'],
      status: 'Actuel',
      focus: 'Crédibilité professionnelle',
    },
  ] satisfies Project[],
  services: [
    {
      title: 'Création de sites web',
      description:
        'Sites vitrines, portfolios et plateformes e-commerce développés sur mesure avec une interface claire et responsive.',
      icon: 'code' as IconName,
    },
    {
      title: 'Intégration Mobile Money',
      description:
        'Paiement MTN, Moov ou Celtiis via Kkiapay, avec QR Code sécurisé pour e-commerce local.',
      icon: 'wallet' as IconName,
    },
    {
      title: 'Maintenance & corrections',
      description:
        'Correction de bugs, amélioration mobile, optimisation de performance et mise à jour de contenu.',
      icon: 'terminal' as IconName,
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
      'Disponible pour projets freelance web, stages et opportunités junior en développement, systèmes, cloud ou cybersécurité.',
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
