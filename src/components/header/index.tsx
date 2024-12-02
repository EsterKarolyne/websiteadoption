import React from 'react';
import './styles.css'
export const Header: React.FC = () => {
  return (
    <header>
      <nav>
       
          <p><img className='logo' src="/image.png" alt="logo" />Adoção com um click!</p>
          <ul>
          <li><a href="#cadastro">Cadastre um animalzinho</a></li>
          <li><a href="#Depoimentos">Depoimentos</a></li>
          <li><a href="#Adoção">Animais disponíveis para adoção</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;