import React from 'react';
import { useInView } from 'react-intersection-observer';

const Skills: React.FC = () => {
    const { ref, inView } = useInView({
        threshold: 0.1,
        triggerOnce: true
    });

    return (
        <section id="skills" className="section" ref={ref}>
            <div className="container">
                <div className="section-header">
                    <h6 className="pre-title">MIS CAPACIDADES</h6>
                    <h2 className="section-title">Habilidades <span className="highlight">Técnicas</span></h2>
                    <p className="section-description">Conjunto de tecnologías y herramientas que domino</p>
                </div>
                <div className="skills-container">
                    <div className="skill-category">
                        <div className="category-header">
                            <i className="fas fa-laptop-code"></i>
                            <h3>Desarrollo Frontend</h3>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">HTML5</span>
                                <span className="skill-percentage">90%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '90%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">CSS3</span>
                                <span className="skill-percentage">85%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '85%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">JavaScript</span>
                                <span className="skill-percentage">80%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '80%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">React</span>
                                <span className="skill-percentage">75%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '75%' : '0%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="skill-category">
                        <div className="category-header">
                            <i className="fas fa-paint-brush"></i>
                            <h3>Diseño</h3>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">Diseño Gráfico</span>
                                <span className="skill-percentage">75%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '75%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">Edición de Contenido</span>
                                <span className="skill-percentage">85%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '85%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">After Effects</span>
                                <span className="skill-percentage">70%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '70%' : '0%' }}></div>
                            </div>
                        </div>
                        <div className="skill">
                            <div className="skill-info">
                                <span className="skill-name">Figma</span>
                                <span className="skill-percentage">65%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: inView ? '65%' : '0%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
