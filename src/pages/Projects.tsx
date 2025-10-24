import React from 'react';

const Projects: React.FC = () => {
    return (
        <section id="projects" className="section">
            <div className="container">
                <div className="section-header">
                    <h6 className="pre-title">PORTAFOLIO</h6>
                    <h2 className="section-title">Proyectos <span className="highlight">Destacados</span></h2>
                    <p className="section-description">Algunos de mis trabajos y proyectos personales</p>
                </div>
                <div className="projects-grid">
                    <div className="project-card">
                        <div className="project-image">
                            <img src="https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Proyecto 1" />
                            <div className="project-overlay">
                                <div className="project-actions">
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-eye"></i>
                                    </a>
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-code"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="project-content">
                            <h3>Sitio web de venta de comida</h3>
                            <p>Página web de venta de comida tipo restaurante utilizando Html, Css y Sql server.</p>
                            <div className="project-tags">
                                <span>HTML</span>
                                <span>CSS</span>
                                <span>SQL</span>
                            </div>
                        </div>
                    </div>
                    <div className="project-card">
                        <div className="project-image">
                            <img src="https://img.freepik.com/vector-gratis/concepto-aplicacion-reserva-medica_23-2148562986.jpg?semt=ais_hybrid&w=740&q=80" alt="Proyecto 2" />
                            <div className="project-overlay">
                                <div className="project-actions">
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-eye"></i>
                                    </a>
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-code"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="project-content">
                            <h3>Aplicación de gestión de turnos hospitalarios</h3>
                            <p>Aplicación para gestión de turnos con funcionalidades para organizar los pacientes en un hospital</p>
                            <div className="project-tags">
                                <span>JAVASCRIPT</span>
                                <span>CSS3</span>
                                <span>SQL</span>
                            </div>
                        </div>
                    </div>
                    <div className="project-card">
                        <div className="project-image">
                            <img src="https://images.unsplash.com/photo-1550439062-609e1531270e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Proyecto 3" />
                            <div className="project-overlay">
                                <div className="project-actions">
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-eye"></i>
                                    </a>
                                    <a href="#" onClick={(e) => e.preventDefault()}>
                                        <i className="fas fa-code"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="project-content">
                            <h3>Sitio web estilo Amazon para la venta de celulares</h3>
                            <p>Inicialmente pensado para un TCC lo logré convertir con mi creatividad en un trabajo más detallado, interactivo y más profesional.</p>
                            <div className="project-tags">
                                <span>HTML</span>
                                <span>CSS</span>
                                <span>JAVASCRIPT</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
