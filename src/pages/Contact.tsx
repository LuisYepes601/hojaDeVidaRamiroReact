import React, { useState } from 'react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        alert('Mensaje enviado con éxito! Te contactaré pronto.');
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    return (
        <section id="contact" className="section">
            <div className="container">
                <div className="section-header">
                    <h6 className="pre-title">PONTE EN CONTACTO</h6>
                    <h2 className="section-title">Contáct<span className="highlight">ame</span></h2>
                    <p className="section-description">¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte</p>
                </div>
                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Información de Contacto</h3>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="fas fa-envelope"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Email</h4>
                                <p>ramiroantbr@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="fas fa-phone"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Teléfono</h4>
                                <p>+57 3213699702</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Ubicación</h4>
                                <p>Bolívar, San Juan Nepo</p>
                            </div>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                                <i className="fab fa-github"></i>
                            </a>
                            <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                                <i className="fab fa-linkedin"></i>
                            </a>
                            <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                    </div>
                    <div className="contact-form">
                        <h3>Envíame un mensaje</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Nombre completo"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Correo electrónico"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Asunto"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <textarea
                                    name="message"
                                    placeholder="Tu mensaje"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">
                                <span>Enviar Mensaje</span>
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
