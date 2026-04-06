// src/app/(portfolio)/about/page.tsx
import { store } from '@/lib/store';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'À propos · Portfolio' };

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export default async function AboutPage() {
  const info = store.getPersonalInfo();
  const experiences = store.getExperiences();
  const education = store.getEducation();
  const skills = store.getSkills();

  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <section className="portfolio-section">
      {/* ── Bio ── */}
      <p className="section-label">À propos</p>
      <h1 className="hero-title" style={{ marginBottom: 24, fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
        {info.name}
      </h1>
      <p style={{ fontSize: '0.95rem', color: 'var(--accent-color)', marginBottom: 24 }}>
        {info.title}
      </p>
      <p className="about-bio">{info.bio}</p>

      {/* ── Contact links ── */}
      <div className="contact-links" style={{ marginBottom: 64 }}>
        {info.email && (
          <a href={`mailto:${info.email}`} className="contact-link">
            ✉ {info.email}
          </a>
        )}
        {info.github && (
          <a href={info.github} target="_blank" rel="noopener noreferrer" className="contact-link">
            ⌥ GitHub
          </a>
        )}
        {info.linkedin && (
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
            in LinkedIn
          </a>
        )}
        {info.location && (
          <span className="contact-link">⌖ {info.location}</span>
        )}
      </div>

      <hr className="divider" style={{ marginBottom: 64 }} />

      {/* ── Experience ── */}
      <p className="section-label">Expérience professionnelle</p>
      <div className="timeline" style={{ marginBottom: 64 }}>
        {experiences.map((exp) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-date">
              {formatDate(exp.startDate)} — {exp.current ? 'Présent' : formatDate(exp.endDate)}
            </div>
            <div>
              <p className="timeline-role">{exp.role}</p>
              <p className="timeline-company">{exp.company}</p>
              <p className="timeline-desc">{exp.description}</p>
            </div>
          </div>
        ))}
        {experiences.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', padding: '20px 0' }}>
            Aucune expérience renseignée.
          </p>
        )}
      </div>

      {/* ── Education ── */}
      <p className="section-label">Formation</p>
      <div className="timeline" style={{ marginBottom: 64 }}>
        {education.map((edu) => (
          <div key={edu.id} className="timeline-item">
            <div className="timeline-date">
              {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
            </div>
            <div>
              <p className="timeline-role">{edu.degree}</p>
              <p className="timeline-company">{edu.school}</p>
              <p className="timeline-desc">{edu.field}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Skills ── */}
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
  );
}
