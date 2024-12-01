import React from 'react';
import './styles.css';
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>SOBRE</h3>
          <ul>
            <li>Conheça o UOL EdTech</li>
            <li>Política de Privacidade</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>SOLUÇÕES</h3>
          <ul>
            <li>Plataforma LXM</li>
            <li>Sapiência 360</li>
            <li>Soluções On Demand</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;