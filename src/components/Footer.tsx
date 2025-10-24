import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <i className="fas fa-code"></i>
                        <span>Ramiro<span className="logo-highlight">Barrios</span></span>
                    </div>
                    <p>Transformando ideas en experiencias digitales excepcionales</p>
                    <div className="social-links">
                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <i className="fab fa-linkedin"></i>
                        </a>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <i className="fab fa-instagram"></i>
                        </a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Ramiro Barrios. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
