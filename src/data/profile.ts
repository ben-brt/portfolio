export interface Experience {
  period: string;
  title: string;
  company: string;
  context?: string;
  description: string;
  tracks?: Track[];
  tech?: string[];
}

export interface Track {
  label: string;
  description: string;
  tech: string[];
}

export interface Education {
  period: string;
  school: string;
  degree: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  url?: string;
}

export const profile = {
  name: 'Benjamin Berthet',
  title: 'Ingénieur en développement Java Full-Stack',
  role: 'Référent IA',
  tagline:
    "Je conçois des applications web robustes et accompagne les équipes dans l'intégration de l'IA au développement logiciel.",
  location: 'Paris, France',
  email: 'benjaminberthet44@gmail.com',
  linkedin: 'https://www.linkedin.com/in/benjamin-berthet-323888136',
};

export const about: string[] = [
  "Ingénieur en développement full-stack depuis 2018, j'ai évolué dans des environnements exigeants, notamment à la Banque de France et chez Docaposte.",
  "Spécialisé en **Java, Spring, React et Angular**, j'interviens sur l'ensemble du cycle de développement logiciel, de la conception technique à la livraison, avec une attention particulière portée à la qualité, à la sécurité et à la maintenabilité du code.",
  "En tant que **référent IA**, j'accompagne également mon équipe dans l'intégration de l'IA générative et agentique aux pratiques de développement, en privilégiant des usages responsables et la maîtrise humaine du code.",
];

export const experiences: Experience[] = [
  {
    period: '2024 - Aujourd’hui',
    title: 'Ingénieur Java Full-Stack · Référent IA',
    company: 'Docaposte',
    description:
      "Développement d'une solution d'archivage électronique permettant la gestion sécurisée et la conservation de documents numériques.",
    tracks: [
      {
        label: 'Ingénierie logicielle',
        description:
          "Conception et développement de fonctionnalités, d'API REST et d'interfaces web. Participation aux choix d'architecture, aux migrations techniques et à l'amélioration de la sécurité et de la qualité logicielle.",
        tech: ['Java 17', 'Spring', 'Hibernate', 'React 18', 'TypeScript', 'Material UI', 'MySQL', 'Elasticsearch', 'Docker', 'Jenkins'],
      },
      {
        label: 'Référent IA',
        description:
          "Intégration de GitHub Copilot, conception d'agents spécialisés et de skills, mise en place de workflows agentiques de l'analyse technique à la revue de code. Accompagnement de l'équipe et diffusion des bonnes pratiques, avec une validation humaine à chaque étape.",
        tech: ['GitHub Copilot', 'Agents IA', 'Skills', 'Prompts & instructions', 'Workflows agentiques'],
      },
    ],
  },
  {
    period: '2022 - 2024',
    title: 'Ingénieur Développement Java / Angular',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      "Développement d'une application web visant à dématérialiser le traitement de demandes auparavant transmises par courrier.",
    tech: ['Java 8', 'Spring', 'Hibernate', 'Angular 13', 'TypeScript', 'PostgreSQL', 'WildFly', 'SonarQube', 'Jenkins'],
  },
  {
    period: '2019 - 2022',
    title: 'Ingénieur Développement Java / Angular',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      "Participation à la refonte complète d'une application web destinée au Fonds de Garantie des Dépôts et de Résolution (FGDR).",
    tech: ['Java 8', 'Spring', 'Hibernate', 'Angular 7', 'TypeScript', 'PostgreSQL', 'WildFly', 'XL Deploy'],
  },
  {
    period: '2018 - 2019',
    title: 'Ingénieur Développement Java',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      'Maintenance d\'une application web dédiée à la tenue des comptes des agents de la Banque de France.',
    tech: ['Java 7', 'Spring', 'Hibernate', 'PrimeFaces', 'JSF', 'JavaScript', 'Oracle Database'],
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: 'Back-end', items: ['Java', 'Spring', 'Hibernate', 'API REST'] },
  { label: 'Front-end', items: ['React', 'Angular', 'TypeScript', 'Material UI', 'Bootstrap'] },
  { label: 'Données', items: ['MySQL', 'PostgreSQL', 'Oracle Database', 'Elasticsearch'] },
  { label: 'DevOps & outillage', items: ['Git', 'GitLab', 'Docker', 'Jenkins', 'Maven', 'Jira', 'Confluence'] },
  {
    label: 'Ingénierie logicielle assistée par IA',
    items: ['GitHub Copilot', 'Agents IA', 'Skills', 'Prompts & instructions', 'Workflows agentiques'],
  },
  {
    label: 'Qualité & architecture',
    items: ['Conception technique', 'Revue de code', 'Tests unitaires', 'Tests d\'intégration', 'SonarQube', 'Documentation technique'],
  },
];

export const certifications: Certification[] = [
  { name: 'Professional Scrum Master I (PSM\u00a0I)', issuer: 'Scrum.org', url: 'https://www.scrum.org/user/552086' },
  { name: "Réalisation d'applications n-tiers avec Java EE et JavaScript" },
];

export const education: Education[] = [
  { period: '2012 – 2017', school: 'ESME Sudria', degree: "Diplôme d'ingénieur - Systèmes embarqués" },
  { period: '2008 – 2011', school: 'Lycée Saint-Joseph du Loquidy', degree: 'Baccalauréat scientifique' },
];
