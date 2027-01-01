import React from 'react';
import './styles.css';
import site from '../../config/site.json';

export const Header: React.FC = () => {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Principal">
        <a className="site-brand" href="/">
          <img className="logo" src="/image.png" alt="" />
          Adote com um Clique
        </a>
        <ul>
          <li><a href="#Adoção">Animais para adoção</a></li>
          <li><a href="#Depoimentos">Depoimentos</a></li>
          <li><a href="#cadastro">Cadastre um animalzinho</a></li>
          {site.formsUrl && <li><a href="#opiniao">Sua opinião</a></li>}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
