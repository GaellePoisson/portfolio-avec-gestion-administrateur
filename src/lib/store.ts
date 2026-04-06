// src/lib/store.ts
// Store en mémoire (remplacer par une vraie BDD en production)
// Les données sont réinitialisées au redémarrage du serveur

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string;
  link: string;
  year: number;
  featured: boolean;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Expert';
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Education {
  id: number;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  github: string;
  linkedin: string;
  twitter: string;
}

// ─── Données initiales ─────────────────────────────────────────────────────────

let projects: Project[] = [
  {
    id: 1,
    title: 'Portfolio en ligne',
    description: 'Application web de gestion de portfolio développée avec Next.js et React. Interface publique élégante et backoffice CRUD complet.',
    technologies: 'Next.js, React, TypeScript, MUI Toolpad',
    link: 'https://github.com',
    year: 2025,
    featured: true,
  },
  {
    id: 2,
    title: 'Application e-commerce',
    description: 'Plateforme de vente en ligne avec panier, paiement Stripe et gestion des commandes.',
    technologies: 'React, Node.js, MongoDB, Stripe',
    link: 'https://github.com',
    year: 2024,
    featured: true,
  },
  {
    id: 3,
    title: 'API REST Spring Boot',
    description: "API RESTful complète avec authentification JWT, documentation Swagger et déploiement Docker.",
    technologies: 'Java, Spring Boot, PostgreSQL, Docker',
    link: 'https://github.com',
    year: 2024,
    featured: false,
  },
];

let skills: Skill[] = [
  { id: 1, name: 'React / Next.js', category: 'Frontend', level: 'Avancé' },
  { id: 2, name: 'TypeScript', category: 'Frontend', level: 'Avancé' },
  { id: 3, name: 'Node.js', category: 'Backend', level: 'Intermédiaire' },
  { id: 4, name: 'Java / Spring Boot', category: 'Backend', level: 'Intermédiaire' },
  { id: 5, name: 'PostgreSQL / MySQL', category: 'Base de données', level: 'Intermédiaire' },
  { id: 6, name: 'Docker', category: 'DevOps', level: 'Débutant' },
  { id: 7, name: 'Git / GitHub', category: 'Outils', level: 'Avancé' },
  { id: 8, name: 'Figma', category: 'Design', level: 'Intermédiaire' },
];

let experiences: Experience[] = [
  {
    id: 1,
    company: 'Startup TechFlow',
    role: 'Développeur Frontend Stagiaire',
    description: 'Développement de nouvelles fonctionnalités sur une application SaaS en React. Intégration des maquettes Figma, tests unitaires avec Jest.',
    startDate: '2024-04',
    endDate: '2024-08',
    current: false,
  },
  {
    id: 2,
    company: 'Agence WebCraft',
    role: 'Développeur Web Alternant',
    description: 'Création de sites web pour des clients PME. Développement front-end (HTML, CSS, JS) et intégration CMS WordPress.',
    startDate: '2023-09',
    endDate: '2024-06',
    current: false,
  },
];

let education: Education[] = [
  {
    id: 1,
    school: 'IUT de Paris',
    degree: 'BUT Informatique',
    field: 'Réalisation Applications Elaborées',
    startDate: '2022-09',
    endDate: '2025-06',
  },
  {
    id: 2,
    school: 'Lycée Henri IV',
    degree: 'Baccalauréat',
    field: 'Mathématiques & Sciences Numériques',
    startDate: '2019-09',
    endDate: '2022-06',
  },
];

let personalInfo: PersonalInfo = {
  name: 'Alex Dupont',
  title: 'Étudiant en Informatique & Développeur Web',
  email: 'alex.dupont@email.com',
  phone: '+33 6 12 34 56 78',
  location: 'Paris, France',
  bio: "Étudiant en 3ème année de BUT Informatique, passionné par le développement web et les nouvelles technologies. Je recherche des opportunités pour mettre en pratique mes compétences et continuer à progresser dans le domaine du développement full-stack.",
  github: 'https://github.com/alexdupont',
  linkedin: 'https://linkedin.com/in/alexdupont',
  twitter: 'https://twitter.com/alexdupont',
};

let nextId = { projects: 4, skills: 9, experiences: 3, education: 3 };

// ─── Helpers CRUD ──────────────────────────────────────────────────────────────

export const store = {
  // Projects
  getProjects: () => [...projects],
  getProject: (id: number) => projects.find((p) => p.id === id) ?? null,
  createProject: (data: Omit<Project, 'id'>) => {
    const item = { ...data, id: nextId.projects++ };
    projects = [...projects, item];
    return item;
  },
  updateProject: (id: number, data: Partial<Omit<Project, 'id'>>) => {
    let updated: Project | null = null;
    projects = projects.map((p) => {
      if (p.id === id) { updated = { ...p, ...data }; return updated; }
      return p;
    });
    return updated;
  },
  deleteProject: (id: number) => { projects = projects.filter((p) => p.id !== id); },

  // Skills
  getSkills: () => [...skills],
  getSkill: (id: number) => skills.find((s) => s.id === id) ?? null,
  createSkill: (data: Omit<Skill, 'id'>) => {
    const item = { ...data, id: nextId.skills++ };
    skills = [...skills, item];
    return item;
  },
  updateSkill: (id: number, data: Partial<Omit<Skill, 'id'>>) => {
    let updated: Skill | null = null;
    skills = skills.map((s) => {
      if (s.id === id) { updated = { ...s, ...data }; return updated; }
      return s;
    });
    return updated;
  },
  deleteSkill: (id: number) => { skills = skills.filter((s) => s.id !== id); },

  // Experiences
  getExperiences: () => [...experiences],
  getExperience: (id: number) => experiences.find((e) => e.id === id) ?? null,
  createExperience: (data: Omit<Experience, 'id'>) => {
    const item = { ...data, id: nextId.experiences++ };
    experiences = [...experiences, item];
    return item;
  },
  updateExperience: (id: number, data: Partial<Omit<Experience, 'id'>>) => {
    let updated: Experience | null = null;
    experiences = experiences.map((e) => {
      if (e.id === id) { updated = { ...e, ...data }; return updated; }
      return e;
    });
    return updated;
  },
  deleteExperience: (id: number) => { experiences = experiences.filter((e) => e.id !== id); },

  // Education
  getEducation: () => [...education],
  getEducationItem: (id: number) => education.find((e) => e.id === id) ?? null,
  createEducation: (data: Omit<Education, 'id'>) => {
    const item = { ...data, id: nextId.education++ };
    education = [...education, item];
    return item;
  },
  updateEducation: (id: number, data: Partial<Omit<Education, 'id'>>) => {
    let updated: Education | null = null;
    education = education.map((e) => {
      if (e.id === id) { updated = { ...e, ...data }; return updated; }
      return e;
    });
    return updated;
  },
  deleteEducation: (id: number) => { education = education.filter((e) => e.id !== id); },

  // Personal Info
  getPersonalInfo: () => ({ ...personalInfo }),
  updatePersonalInfo: (data: Partial<PersonalInfo>) => {
    personalInfo = { ...personalInfo, ...data };
    return personalInfo;
  },
};
