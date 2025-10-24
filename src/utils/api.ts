// API utility functions for experiences
const API_BASE_URL = 'http://localhost:3001/api'; // Placeholder - replace with actual API URL

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const api = {
  // Get all experiences
  getExperiences: async (): Promise<Experience[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/experiences`);
      if (!response.ok) {
        throw new Error('Failed to fetch experiences');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching experiences:', error);
      // Return sample data for demo
      return [
        {
          id: 1,
          title: 'Desarrollador Frontend',
          company: 'Empresa XYZ',
          period: '2023 - 2023',
          location: 'Cartagena, Colombia',
          description: 'Desarrollo de aplicaciones web con React y TypeScript.',
          achievements: ['Mejoré el rendimiento de la aplicación en un 40%', 'Implementé nuevas funcionalidades'],
          technologies: ['React', 'TypeScript', 'CSS']
        }
      ];
    }
  },

  // Create new experience
  createExperience: async (experience: Omit<Experience, 'id'>): Promise<Experience> => {
    try {
      const response = await fetch(`${API_BASE_URL}/experiences`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(experience),
      });
      if (!response.ok) {
        throw new Error('Failed to create experience');
      }
      return await response.json();
    } catch (error) {
      console.error('Error creating experience:', error);
      // Return mock data for demo
      return {
        ...experience,
        id: Date.now(), // Simple ID generation for demo
      };
    }
  },

  // Update experience
  updateExperience: async (id: number, experience: Omit<Experience, 'id'>): Promise<Experience> => {
    try {
      const response = await fetch(`${API_BASE_URL}/experiences/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(experience),
      });
      if (!response.ok) {
        throw new Error('Failed to update experience');
      }
      return await response.json();
    } catch (error) {
      console.error('Error updating experience:', error);
      // Return mock data for demo
      return {
        ...experience,
        id,
      };
    }
  },

  // Delete experience
  deleteExperience: async (id: number): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/experiences/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete experience');
      }
    } catch (error) {
      console.error('Error deleting experience:', error);
      // For demo, just log the error
    }
  },
};
