export interface Experience {
  period: string;
  title: string;
  company: string;
  context?: string;
  description: string;
  highlights?: string[];
  tech: string[];
}

export interface Education {
  period: string;
  school: string;
  degree: string;
}

export const profile = {
  name: 'Benjamin Berthet',
  title: 'Ingénieur Développement Java Full-Stack',
  role: 'Référent IA',
  tagline:
    "Je conçois des applications web et j'aide les équipes à intégrer l'IA dans leur façon de développer.",
  location: 'Paris, France',
  email: 'benjaminberthet44@gmail.com',
  linkedin: 'https://www.linkedin.com/in/benjamin-berthet-323888136',
};

export const about: string[] = [
  "Ingénieur en développement Java Full-Stack, je conçois des applications web robustes et évolutives dans des environnements exigeants, notamment à la Banque de France et chez Docaposte.",
  "Spécialisé en **Java, Spring, React et Angular**, j'interviens sur l'ensemble du cycle de développement logiciel, de la conception technique à la livraison, avec une attention particulière portée à la qualité et à la maintenabilité du code.",
  "En parallèle, j'occupe le rôle de **Référent IA** au sein de mon équipe. J'accompagne l'intégration de l'IA générative et agentique dans nos pratiques de développement, en privilégiant des usages structurés, responsables et centrés sur la maîtrise humaine du code.",
];

export const experiences: Experience[] = [
  {
    period: '2024 - Présent',
    title: 'Ingénieur Développement Java / React · Référent IA',
    company: 'Docaposte',
    description:
      "Développement d'une application web d'archivage électronique sur mesure, permettant la gestion sécurisée et modulable de documents numériques.",
    highlights: [
      "Conception technique, correction d'anomalies, développement d'évolutions fonctionnelles, d'API REST et d'interfaces web.",
      "Intégration de GitHub Copilot dans les pratiques de développement de l'équipe : conception d'agents IA, prompts, instructions et skills.",
      "Mise en place de workflows agentiques (analyse, développement, tests, revue de code) avec validation humaine.",
      "Standardisation, documentation et diffusion des bonnes pratiques d'utilisation responsable de l'IA.",
    ],
    tech: ['Java 17', 'Spring', 'Hibernate', 'React 18', 'TypeScript', 'Material UI', 'MySQL', 'Elasticsearch', 'GitHub Copilot', 'Docker', 'Jenkins'],
  },
  {
    period: '2022 - 2024',
    title: 'Ingénieur Développement Java / Angular',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      "Développement d'une application web pour digitaliser des demandes jusqu'alors traitées par courrier.",
    tech: ['Java 8', 'Spring', 'Hibernate', 'Angular 13', 'TypeScript', 'PostgreSQL', 'WildFly', 'SonarQube', 'Jenkins'],
  },
  {
    period: '2019 - 2022',
    title: 'Ingénieur Développement Java / Angular',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      "Refonte complète d'une application web existante pour le Fonds de Garantie des Dépôts et de Résolution.",
    tech: ['Java 8', 'Spring', 'Hibernate', 'Angular 7', 'TypeScript', 'PostgreSQL', 'WildFly', 'XL Deploy'],
  },
  {
    period: '2018 - 2019',
    title: 'Ingénieur Développement Java',
    company: 'Infotel',
    context: 'Mission Banque de France',
    description:
      'Maintenance d’une application web de tenue de compte des agents de la Banque de France.',
    tech: ['Java 7', 'Spring', 'Hibernate', 'PrimeFaces', 'JSF', 'JavaScript', 'Oracle SQL Developer'],
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: 'Back-end', items: ['Java', 'Spring', 'Hibernate', 'API REST'] },
  { label: 'Front-end', items: ['React', 'Angular', 'TypeScript', 'Material UI', 'Bootstrap'] },
  { label: 'Données', items: ['MySQL', 'PostgreSQL', 'Oracle SQL Developer', 'Elasticsearch'] },
  { label: 'DevOps & outillage', items: ['GitLab', 'Docker', 'Jenkins', 'Jira', 'Confluence'] },
  {
    label: 'Ingénierie logicielle assistée par IA',
    items: ['GitHub Copilot', 'Agents IA', 'Skills', 'Prompts & instructions', 'Workflows agentiques'],
  },
  {
    label: 'Qualité & architecture',
    items: ['Conception technique', 'Revue de code', 'Tests', 'SonarQube', 'Documentation technique'],
  },
];

export const certifications: string[] = [
  'Professional Scrum Master I (PSM I)',
  "Réalisation d'applications n-tiers avec Java EE et JavaScript",
];

export const education: Education[] = [
  { period: '2012 - 2017', school: 'ESME Sudria', degree: "Diplôme d'ingénieur, Systèmes embarqués" },
  { period: '2008 - 2011', school: 'Lycée Saint-Joseph du Loquidy', degree: 'Baccalauréat Scientifique' },
];
