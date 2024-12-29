import React from 'react';
import './styles.css';
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <img className='logo-footer' src="/image.png" alt="logo" />
        </div>
        <div className="footer-section">
          <h3>Mande seu depoimento | contato: (21) 97966-4820 | Copyright © Todos os direitos reservados.</h3>
        </div>
      </div>
    </footer>
  );
};

export default Footer;