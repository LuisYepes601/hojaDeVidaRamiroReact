import React, { useEffect, useState } from 'react';

const Home: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [typewriterText, setTypewriterText] = useState('');
    const fullText = 'Estudiante de Ingeniería de Software & Desarrollador Frontend';

    useEffect(() => {
        setIsVisible(true);
        
        // Typewriter effect
        let index = 0;
        const typeWriter = () => {
            if (index < fullText.length) {
                setTypewriterText(fullText.slice(0, index + 1));
                index++;
                setTimeout(typeWriter, 100);
            }
        };
        setTimeout(typeWriter, 1000);
    }, []);

    return (
        <section id="home" className="section hero-section">
            <div className="hero-background">
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                    <div className="shape shape-4"></div>
                </div>
            </div>
            <div className="home-container">
                <div className="home-content">
                    <div className="home-text">
                        <h6 className={`pre-title animate__animated ${isVisible ? 'animate__fadeIn' : ''}`}>BIENVENIDO A MI PORTAFOLIO</h6>
                        <h1 className={`animate__animated ${isVisible ? 'animate__fadeInUp' : ''}`}>Hola, soy <span className="highlight">Ramiro Barrios</span></h1>
                        <div className="typewriter-container">
                            <p className={`typewriter animate__animated ${isVisible ? 'animate__fadeIn' : ''}`}>{typewriterText}<span className="cursor">|</span></p>
                        </div>
                        <p className={`hero-description animate__animated ${isVisible ? 'animate__fadeIn' : ''}`}>Creo experiencias digitales excepcionales con código limpio y diseño innovador. Mi pasión es transformar ideas en soluciones tecnológicas.</p>
                        <div className="home-buttons">
                            <a href="#projects" className={`btn btn-primary animate__animated ${isVisible ? 'animate__fadeInUp' : ''}`} onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                <span>Ver Proyectos</span>
                                <i className="fas fa-arrow-right"></i>
                            </a>
                            <a href="#contact" className={`btn btn-secondary animate__animated ${isVisible ? 'animate__fadeInUp' : ''}`} onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                <span>Contactar</span>
                                <i className="fas fa-paper-plane"></i>
                            </a>
                        </div>
                        <div className={`hero-scroll animate__animated ${isVisible ? 'animate__fadeIn animate__delay-1s' : ''}`}>
                            <div className="scroll-indicator">
                                <div className="mouse">
                                    <div className="wheel"></div>
                                </div>
                                <div className="arrows">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <span>Desplázate para descubrir</span>
                        </div>
                    </div>
                    <div className="home-image">
                        <div className={`image-container animate__animated ${isVisible ? 'animate__fadeInRight' : ''}`}>
                            <div className="floating-card card-1">
                                <i className="fab fa-html5"></i>
                                <span>HTML5</span>
                            </div>
                            <div className="floating-card card-2">
                                <i className="fab fa-css3-alt"></i>
                                <span>CSS3</span>
                            </div>
                            <div className="floating-card card-3">
                                <i className="fab fa-js"></i>
                                <span>JavaScript</span>
                            </div>
                            <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Programación" className="hero-img" />
                            <div className="image-overlay"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
