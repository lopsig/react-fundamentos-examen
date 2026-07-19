import './Footer.css';

export const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="logo-accent">⚽ Fut</span>Catalog
          </div>
          <p className="footer-tagline">
            Plataforma académica interactiva para la exploración y gestión visual de plantillas de fútbol profesional.
          </p>
        </div>
        
        <hr className="footer-divider" />
        
        <div className="footer-middle">
          <div className="footer-meta-item">
            <span className="meta-label">Materia:</span>
            <span className="meta-value">Desarrollo Web Frontend</span>
          </div>
          <div className="footer-meta-item">
            <span className="meta-label">Evaluación:</span>
            <span className="meta-value">Examen Práctico Final</span>
          </div>
          <div className="footer-meta-item">
            <span className="meta-label">Estudiante:</span>
            <span className="meta-value">Jonathan Lopez.</span>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 FutCatalog. Todos los derechos reservados. Diseñado con fines estrictamente académicos.
          </p>
        </div>
      </div>
    </footer>
  );
};