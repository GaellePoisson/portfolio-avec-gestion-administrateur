// src/app/(portfolio)/page.tsx
import { store } from '@/lib/store';
import Link from 'next/link';

export default async function HomePage() {
  const personalInfo = store.getPersonalInfo();
  const featuredProjects = store.getProjects().filter((p) => p.featured).slice(0, 3);
  const skills = store.getSkills();

  // Grouper les compétences par catégorie
  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-eyebrow animate-fade-up">
          <span className="hero-dot" />
          <span className="hero-status">Disponible pour des opportunités</span>
        </div>

        <h1 className="hero-title animate-fade-up animate-delay-1">
          Bonjour, je suis{' '}
          <em>{personalInfo.name.split(' ')[0]}</em>{' '}
          {personalInfo.name.split(' ').slice(1).join(' ')}
        </h1>

        <p className="hero-subtitle animate-fade-up animate-delay-2">
          {personalInfo.title} basé à {personalInfo.location}.{' '}
          {personalInfo.bio.split('.')[0]}.
        </p>

        <div className="hero-actions animate-fade-up animate-delay-3">
          <Link href="/work" className="btn-primary">
            Voir mes projets →
          </Link>
          <Link href="/about" className="btn-secondary">
            En savoir plus
          </Link>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Featured Projects ── */}
      <section className="portfolio-section animate-fade-up animate-delay-4">
        <p className="section-label">Projets sélectionnés</p>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <a
              key={project.id}
              href={project.link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <span className="project-year">{project.year}</span>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.technologies.split(',').map((tech) => (
                    <span key={tech.trim()} className="project-tag">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
              <span className="project-arrow">↗</span>
            </a>
          ))}
        </div>

        <div style={{ marginTop: 24, textAlign: 'right' }}>
          <Link href="/work" className="btn-secondary" style={{ display: 'inline-flex' }}>
            Tous les projets →
          </Link>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Skills ── */}
      <section className="portfolio-section">
        <p className="section-label">Compétences</p>
        <div className="skills-categories">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category}>
              <p className="skill-category-title">{category}</p>
              <div className="skills-list">
                {categorySkills.map((skill) => (
                  <span key={skill.id} className="skill-chip">
                    {skill.name}
                    <span className="skill-level">{skill.level}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
