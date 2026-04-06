// src/app/(portfolio)/work/page.tsx
import { store } from '@/lib/store';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Projets · Portfolio' };

export default async function WorkPage() {
  const projects = store.getProjects().sort((a, b) => b.year - a.year);

  return (
    <section className="portfolio-section">
      <p className="section-label">Tous les projets</p>
      <h1 className="section-title">Ce que j'ai réalisé</h1>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <a
            key={project.id}
            href={project.link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card animate-fade-up"
            style={{ animationDelay: `${i * 0.07}s`, opacity: 0 }}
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

        {projects.length === 0 && (
          <p style={{ padding: '40px 32px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Aucun projet pour le moment.
          </p>
        )}
      </div>
    </section>
  );
}
