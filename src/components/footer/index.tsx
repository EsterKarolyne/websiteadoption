import React from 'react';
import './styles.css';
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <img className='logo-footer' src="/image.png" alt="Adote com um Clique" />
        </div>
        <div className="footer-section">
          <p>
            Mande seu depoimento: <a href="https://wa.me/5521979664820">(21) 97966-4820</a>
          </p>
          <p>Copyright © Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;