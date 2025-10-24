import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <div className="section-header">
                    <h6 className="pre-title">CONÓCEME MEJOR</h6>
                    <h2 className="section-title">Sobre <span className="highlight">Mí</span></h2>
                    <p className="section-description">Apasionado por la programación y el mundo digital.</p>
                </div>
                <div className="about-content">
                    <div className="about-image">
                        <div className="image-wrapper">
                            <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Desarrollo de software" />
                            <div className="experience-badge">
                                <span className="years">2+</span>
                                <span>Años de Experiencia</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-text">
                        <h3>Creando soluciones digitales con pasión y precisión</h3>
                        <p>Soy un estudiante de ingeniería de software apasionado por la programación y con visión hacia un futuro en el desarrollo de software, tengo experiencia en frontend y diseño, además de conocimientos en diseño gráfico y edición de contenido.</p>

                        <div className="about-details">
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-user"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Nombre:</strong>
                                    <span>Ramiro Antonio Barrios Robles</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-calendar-alt"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Edad:</strong>
                                    <span>19 años</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-graduation-cap"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Estado:</strong>
                                    <span>Estudiante activo</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-book"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Carrera:</strong>
                                    <span>Ingeniería de Software</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-phone"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Teléfono:</strong>
                                    <span>+57 3213699702</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Email:</strong>
                                    <span>ramiroantbr@gmail.com</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Ubicación:</strong>
                                    <span>Bolívar, San Juan Nepo</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <div className="detail-icon">
                                    <i className="fas fa-language"></i>
                                </div>
                                <div className="detail-content">
                                    <strong>Idiomas:</strong>
                                    <span>Español, Inglés</span>
                                </div>
                            </div>
                        </div>

                        <div className="about-actions">
                            <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                <span>Contáctame</span>
                                <i className="fas fa-arrow-right"></i>
                            </a>

                            <a href="/CV.pdf" download="CV" className="btn btn-secondary">
                                <span>Descargar CV</span>
                                <i className="fas fa-download"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
