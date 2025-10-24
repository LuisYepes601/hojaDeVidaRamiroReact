import React from 'react';

const Education: React.FC = () => {
    return (
        <section id="education" className="section">
            <div className="container">
                <div className="section-header">
                    <h6 className="pre-title">TRAYECTORIA ACADÉMICA</h6>
                    <h2 className="section-title">Mi <span className="highlight">Educación</span></h2>
                    <p className="section-description">Formación académica y cursos especializados</p>
                </div>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-date">2025 - Presente</div>
                        <div className="timeline-content">
                            <h3>Ingeniería de Software</h3>
                            <span className="institution">Universidad de Cartagena</span>
                            <p>Actualmente estudiando la carrera de Ingeniería de Software, adquiriendo conocimientos en desarrollo de aplicaciones, bases de datos, algoritmos y estructuras de datos.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-date">2024</div>
                        <div className="timeline-content">
                            <h3>Curso de Diseño Gráfico</h3>
                            <span className="institution">Platzi</span>
                            <p>Aprendí a usar herramientas de diseño y edición de contenido visual como Adobe Photoshop, Illustrator y After Effects.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-date">2023</div>
                        <div className="timeline-content">
                            <h3>Curso de Desarrollo Frontend</h3>
                            <span className="institution">Coursera</span>
                            <p>Empecé mi camino en la programación con cursos en línea y mi carrera universitaria.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
