import React from 'react';

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

interface ExperienceListProps {
  experiences: Experience[];
  onEdit: (experience: Experience) => void;
  onDelete: (id: number) => void;
}

const ExperienceList: React.FC<ExperienceListProps> = ({ experiences, onEdit, onDelete }) => {
  return (
    <div className="experience-list">
      <h2>Experiencias Profesionales</h2>
      {experiences.length === 0 ? (
        <p className="no-experiences">No hay experiencias registradas aún.</p>
      ) : (
        <div className="experiences-grid">
          {experiences.map((experience) => (
            <div key={experience.id} className="experience-card">
              <div className="experience-header">
                <h3>{experience.title}</h3>
                <span className="company">{experience.company}</span>
              </div>
              <div className="experience-dates">
                <span>{experience.period} • {experience.location}</span>
              </div>
              <p className="experience-description">{experience.description}</p>
              {experience.achievements.length > 0 && (
                <div className="experience-achievements">
                  <strong>Logros:</strong>
                  <ul>
                    {experience.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
              {experience.technologies.length > 0 && (
                <div className="experience-technologies">
                  <strong>Tecnologías:</strong>
                  <div className="tech-tags">
                    {experience.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="experience-actions">
                <button className="btn btn-secondary" onClick={() => onEdit(experience)}>
                  <i className="fas fa-edit"></i> Editar
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(experience.id)}>
                  <i className="fas fa-trash"></i> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceList;
