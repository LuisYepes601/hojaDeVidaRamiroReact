import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExperienceList from '../components/admin/ExperienceList.tsx';
import ExperienceForm from '../components/admin/ExperienceForm.tsx';
import { api, Experience } from '../utils/api.ts';
import './Admin.css';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const data = await api.getExperiences();
      setExperiences(data);
    } catch (error) {
      console.error('Error fetching experiences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingExperience(null);
    setShowForm(true);
  };

  const handleEdit = (experience: Experience) => {
    setEditingExperience(experience);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta experiencia?')) {
      try {
        await api.deleteExperience(id);
        setExperiences(experiences.filter(exp => exp.id !== id));
      } catch (error) {
        console.error('Error deleting experience:', error);
        // For demo, remove from local state anyway
        setExperiences(experiences.filter(exp => exp.id !== id));
      }
    }
  };

  const handleSave = async (experienceData: Omit<Experience, 'id'>) => {
    try {
      if (editingExperience) {
        // Update
        const updatedExperience = await api.updateExperience(editingExperience.id, experienceData);
        setExperiences(experiences.map(exp => exp.id === editingExperience.id ? updatedExperience : exp));
      } else {
        // Create
        const newExperience = await api.createExperience(experienceData);
        setExperiences([...experiences, newExperience]);
      }
      setShowForm(false);
      setEditingExperience(null);
    } catch (error) {
      console.error('Error saving experience:', error);
      // For demo, update local state anyway
      if (editingExperience) {
        setExperiences(experiences.map(exp => exp.id === editingExperience.id ? { ...experienceData, id: editingExperience.id } : exp));
      } else {
        const newId = Math.max(...experiences.map(exp => exp.id), 0) + 1;
        setExperiences([...experiences, { ...experienceData, id: newId }]);
      }
      setShowForm(false);
      setEditingExperience(null);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingExperience(null);
  };

  const handleExitAdmin = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Panel Administrativo - Experiencias Profesionales</h1>
        <div className="admin-header-actions">
          <button className="btn btn-primary" onClick={handleCreate}>
            <i className="fas fa-plus"></i> Nueva Experiencia
          </button>
          <button className="btn btn-secondary" onClick={showForm ? handleCancel : handleExitAdmin}>
            <i className="fas fa-sign-out-alt"></i> Salir
          </button>
        </div>
      </header>

      <main className="admin-main">
        {showForm ? (
          <ExperienceForm
            experience={editingExperience}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <ExperienceList
            experiences={experiences}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
};

export default Admin;
