/**
 * Centralized text and data for the HomeView.
 * All labels, titles, descriptions, links, and static content
 * used by home sections live here — edit in one place, reflect everywhere.
 */

export const navLinks = [
  { label: 'Início', target: 'hero' },
  { label: 'Tecnologias', target: 'tecnologias' },
  { label: 'Projetos', target: 'projetos' },
  { label: 'Sobre mim', target: 'sobre' },
]

export const contactEmail = 'faccinmatheus@gmail.com'

export const heroBadge = {
  text: 'Ciência de Dados · Inteligência Artificial',
  color: 'text-orange-400',
}

export const heroTitle = {
  prefix: 'Matheus',
  highlight: 'Faccin',
  gradient: 'from-orange-400 to-orange-600',
}

export const heroSubtitle =
  'Modelos preditivos, análise de dados e sistemas inteligentes que geram impacto real para o seu negócio.'

export const heroCta = {
  label: 'Explorar Projetos',
  target: 'projetos',
  icon: 'bi-arrow-down-short',
}

export const heroResume = {
  label: 'Baixar Currículo',
  file: '/Curriculo.pdf',
  icon: 'bi-file-earmark-pdf',
}

export const projectsSection = {
  badge: 'Portfólio',
  title: 'Projetos',
  graphDescription:
    'Explore o grafo interativo abaixo. Clique nos nós para ver detalhes de cada projeto e as tecnologias utilizadas.',
  badgeColor: 'text-orange-400',
  githubLabel: 'Ver no GitHub',
  privateLabel: 'Repositório privado',
}

export const contactForm = {
  name: {
    label: 'Nome',
    placeholder: 'Seu nome',
    id: 'contact-name',
  },
  email: {
    label: 'Email',
    placeholder: 'seu@email.com',
    id: 'contact-email',
  },
  message: {
    label: 'Mensagem',
    placeholder: 'Como posso ajudar?',
    id: 'contact-message',
  },
  submitLabel: 'Enviar Mensagem',
  sendingLabel: 'Enviando...',
  successMessage: 'Mensagem enviada com sucesso!',
  errorGeneric: 'Erro ao enviar. Tente novamente.',
}

export const apiConfig = {
  baseUrl: '',
  endpoints: {
    contact: '/api/contact',
  },
}

export const socialLinks = [
  {
    href: 'https://github.com/MatheusMFaccin',
    icon: 'bi bi-github',
    label: 'GitHub',
    hoverColor: 'hover:text-orange-400',
    hoverBorder: 'hover:border-orange-500/30',
    hoverBg: 'hover:bg-orange-500/10',
  },
  {
    href: 'https://www.linkedin.com/in/matheus-faccin-407ba0219/',
    icon: 'bi bi-linkedin',
    label: 'LinkedIn',
    hoverColor: 'hover:text-orange-400',
    hoverBorder: 'hover:border-orange-500/30',
    hoverBg: 'hover:bg-orange-500/10',
  },
  {
    href: 'https://www.instagram.com/matheusmfaccin/',
    icon: 'bi bi-instagram',
    label: 'Instagram',
    hoverColor: 'hover:text-orange-400',
    hoverBorder: 'hover:border-orange-500/30',
    hoverBg: 'hover:bg-orange-500/10',
  },
  {
    href: 'mailto:' + contactEmail,
    icon: 'bi bi-envelope',
    label: 'Email',
    hoverColor: 'hover:text-orange-400',
    hoverBorder: 'hover:border-orange-500/30',
    hoverBg: 'hover:bg-orange-500/10',
  },
]

export const footer = {
  copyright: '© 2026 Matheus Faccin. Todos os direitos reservados.',
  madeWith: 'Feito com',
  icon: 'bi bi-heart-fill',
  iconColor: 'text-orange-500/60',
  suffix: 'e muito café',
}

/* ───────────────────────────────────────────────────────
   hud/sections — text data for the orphaned section
   components (ProfileHeader, AboutMe, TechStack,
   ProjectsList, ServicesList, ContactInfo)
   ─────────────────────────────────────────────────────── */

export const profileHeaderData = {
  initials: 'MF',
  name: 'Matheus Faccin',
  role: 'Desenvolvedor Full-Stack · ML · DevOps',
}

export const aboutMeData = {
  badge: 'Quem sou eu',
  title: 'Sobre mim',
  paragraphs: [
    'Meu nome é Matheus Faccin e tenho 23 anos.',
    'Entrei na faculdade de Ciência da Computação em 2021 e tenho mais de 3 anos de experiência trabalhando como freelancer.',
  ],
}

export const techStackSection = {
  badge: 'Habilidades',
  title: 'Tecnologias',
  description: 'Selecione uma tecnologia para ver como eu a utilizo.',
}

export const projectsListSection = {
  title: 'Projetos',
  githubLabel: 'GitHub',
}

export const servicesListSection = {
  title: 'Serviços',
}

export const contactInfoSection = {
  title: 'Contato',
}
