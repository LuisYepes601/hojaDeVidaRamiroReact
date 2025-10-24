import React, { useState, useEffect } from 'react';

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

interface ExperienceFormProps {
  experience: Experience | null;
  onSave: (experience: Omit<Experience, 'id'>) => void;
  onCancel: () => void;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({ experience, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    period: '',
    location: '',
    description: '',
    achievements: '',
    technologies: ''
  });

  useEffect(() => {
    if (experience) {
      setFormData({
        title: experience.title,
        company: experience.company,
        period: experience.period,
        location: experience.location,
        description: experience.description,
        achievements: experience.achievements.join(', '),
        technologies: experience.technologies.join(', ')
      });
    } else {
      setFormData({
        title: '',
        company: '',
        period: '',
        location: '',
        description: '',
        achievements: '',
        technologies: ''
      });
    }
  }, [experience]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const experienceData = {
      title: formData.title,
      company: formData.company,
      period: formData.period,
      location: formData.location,
      description: formData.description,
      achievements: formData.achievements.split(',').map(item => item.trim()).filter(item => item),
      technologies: formData.technologies.split(',').map(item => item.trim()).filter(item => item)
    };
    onSave(experienceData);
  };

  return (
    <div className="experience-form">
      <h2>{experience ? 'Editar Experiencia' : 'Nueva Experiencia'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Título del Puesto</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Empresa</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="period">Período</label>
            <input
              type="text"
              id="period"
              name="period"
              value={formData.period}
              onChange={handleChange}
              placeholder="ej: 2023 - 2024"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Ubicación</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="ej: Cartagena, Colombia"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="achievements">Logros (separados por comas)</label>
          <textarea
            id="achievements"
            name="achievements"
            value={formData.achievements}
            onChange={handleChange}
            rows={3}
            placeholder="ej: Mejoré el rendimiento en un 40%, Implementé nuevas funcionalidades"
          />
        </div>

        <div className="form-group">
          <label htmlFor="technologies">Tecnologías (separadas por comas)</label>
          <textarea
            id="technologies"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            rows={3}
            placeholder="ej: React, TypeScript, CSS, Node.js"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <i className="fas fa-save"></i> {experience ? 'Actualizar' : 'Crear'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            <i className="fas fa-times"></i> Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExperienceForm;
